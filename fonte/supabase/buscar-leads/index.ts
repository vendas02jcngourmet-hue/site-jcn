// Função do Supabase "buscar-leads": procura lojas por cidade e nicho na base aberta da Overture Maps, guardada
// na área privada "leads" (um arquivo por cidade), e importa as marcadas para Possíveis clientes.
// Ações (POST JSON {acao}):
//  * buscar   – {cidade, uf, nichos}: confere login, região e limite no banco e devolve a prévia. Não salva loja nenhuma.
//  * importar – {busca, ids}: lê a base de novo e manda ao banco só as lojas marcadas (nome e telefone nunca vêm do navegador).
//  * carregar – {versao, pacote}: guarda um pacote da base. Só o banco chama (cabeçalho x-leads-segredo, segredo interno do Vault).
// Regras de região, limite e repetidas ficam no banco (atualizacao-27.sql). Publicar com "verify_jwt" desligado: a função confere o login.
const URL_SB = Deno.env.get('SUPABASE_URL')!;
const CHAVE = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
const ANON = Deno.env.get('SUPABASE_ANON_KEY') || '';
const ORIGEM = (Deno.env.get('LEADS_ORIGEM') || 'https://raw.githubusercontent.com/vendas02jcngourmet-hue/site-jcn').replace(/\/+$/, '');
const CORS = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'authorization, apikey, content-type, x-client-info', 'Access-Control-Allow-Methods': 'POST, OPTIONS' };
const resp = (o: unknown, status = 200) => new Response(JSON.stringify(o), { status, headers: { ...CORS, 'Content-Type': 'application/json' } });

type Json = Record<string, any>;
type Loja = [string, string, string, string, string[], number];           // id, nome, telefone, endereço, nichos, confiança
class Aviso extends Error { constructor(msg: string, public status = 400) { super(msg); } }

const sb = (caminho: string, init: RequestInit = {}) => fetch(URL_SB + caminho, { ...init, headers: { apikey: CHAVE, Authorization: 'Bearer ' + CHAVE, ...(init.headers || {}) } });
async function rpc(fn: string, args: unknown = {}) {
  const r = await sb('/rest/v1/rpc/' + fn, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(args) });
  const t = await r.text(); let j: any = null; try { j = t ? JSON.parse(t) : null; } catch (_e) { /* vazio */ }
  if (r.ok) return j;
  // P0001 e 42501 são os avisos escritos no banco para a pessoa ler; o resto é falha
  if (j && (j.code === 'P0001' || j.code === '42501') && j.message) throw new Aviso(j.message, j.code === '42501' ? 403 : 400);
  throw new Error(fn + ': ' + t.slice(0, 300));
}
// quem está usando: o banco confere o login e o perfil
async function quem(req: Request): Promise<string> {
  const jwt = (req.headers.get('authorization') || '').replace(/^Bearer\s+/i, '');
  if (!jwt) throw new Aviso('Entre no site para buscar leads.', 401);
  const r = await fetch(URL_SB + '/rest/v1/rpc/leads_quem', { method: 'POST', headers: { apikey: req.headers.get('apikey') || ANON, Authorization: 'Bearer ' + jwt, 'Content-Type': 'application/json' }, body: '{}' });
  const id = r.ok ? await r.json() : null; if (!r.ok) await r.body?.cancel();
  if (typeof id !== 'string') throw new Aviso('Você não tem permissão para buscar leads.', 403);
  return id;
}
async function lojasDa(uf: string, chave: string): Promise<Loja[]> {
  const r = await sb(`/storage/v1/object/leads/${uf}/${chave}.json`);
  if (r.ok) return await r.json();
  const t = await r.text();
  if (r.status === 404 || /not.?found/i.test(t)) return [];             // cidade sem loja destes nichos na base
  throw new Error('base: ' + t.slice(0, 200));
}
const obj = (l: Loja) => ({ id: l[0], nome: l[1], telefone: l[2], endereco: l[3], nichos: l[4] });

async function buscar(uid: string, b: Json) {
  const c = await rpc('leads_iniciar', { p_uid: uid, p_cidade: String(b.cidade || '').slice(0, 80), p_uf: String(b.uf || '').slice(0, 2), p_nichos: Array.isArray(b.nichos) ? b.nichos.map(String).slice(0, 10) : [] });
  const lojas = (await lojasDa(c.uf, c.chave)).filter((l) => l[5] >= Number(c.confianca_min) && l[4].some((n) => c.nichos.includes(n))).sort((x, y) => y[5] - x[5]).map(obj);
  const rep = new Set<string>(lojas.length ? await rpc('leads_repetidas', { p_lojas: lojas.map((l) => ({ id: l.id, telefone: l.telefone })) }) : []);
  await rpc('leads_encontradas', { p_busca: c.busca, p_n: lojas.length });
  return { busca: c.busca, cidade: c.cidade, uf: c.uf, dona: c.dona, nichos: c.nichos, saldo: await rpc('leads_saldo', { p_uid: uid }), lojas: lojas.map((l) => ({ ...l, repetida: rep.has(l.id) })) };
}
async function importar(uid: string, b: Json) {
  const ids = new Set<string>((Array.isArray(b.ids) ? b.ids : []).map(String));
  if (!ids.size) throw new Aviso('Marque pelo menos uma loja.');
  if (ids.size > 1000) throw new Aviso('São muitas lojas de uma vez. Marque até 1000.');
  const r = await sb('/rest/v1/leads_buscas?select=cidade,uf&id=eq.' + encodeURIComponent(String(b.busca || '')) + '&usuario_id=eq.' + uid);
  const bs = r.ok ? await r.json() : []; if (!r.ok) await r.body?.cancel();
  if (!bs.length) throw new Aviso('Faça a busca de novo antes de importar.');
  const c = await rpc('leads_conferir', { p_uid: uid, p_cidade: bs[0].cidade, p_uf: bs[0].uf });
  const lojas = (await lojasDa(c.uf, c.chave)).filter((l) => ids.has(l[0])).map(obj);
  if (!lojas.length) throw new Aviso('Faça a busca de novo antes de importar.');
  return { ...(await rpc('leads_importar', { p_uid: uid, p_busca: b.busca, p_lojas: lojas })), saldo: await rpc('leads_saldo', { p_uid: uid }) };
}
async function carregar(b: Json) {
  if (!/^[0-9a-f]{40}$/.test(String(b.versao)) || !/^[a-z0-9-]{1,40}$/.test(String(b.pacote))) throw new Aviso('Versão ou pacote inválido.');
  const r = await fetch(`${ORIGEM}/${b.versao}/fonte/leads/base/${b.pacote}.json.gz`);
  if (!r.ok || !r.body) throw new Error('não baixou o pacote (' + r.status + ')');
  const p: Json = JSON.parse(await new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).text());
  if (p.cidades_ddd) {
    for (let i = 0; i < p.cidades_ddd.length; i += 1000) {
      const x = await sb('/rest/v1/cidades_ddd?on_conflict=uf,chave', { method: 'POST', headers: { 'Content-Type': 'application/json', Prefer: 'resolution=merge-duplicates,return=minimal' }, body: JSON.stringify(p.cidades_ddd.slice(i, i + 1000)) });
      if (!x.ok) throw new Error('cidades: ' + (await x.text()).slice(0, 200)); await x.body?.cancel();
    }
    return { cidades: p.cidades_ddd.length };
  }
  const fila = Object.entries(p.lojas as Record<string, Loja[]>); let n = 0;
  await Promise.all(Array.from({ length: 8 }, async () => {
    for (let x = fila.pop(); x; x = fila.pop()) {
      const e = await sb('/storage/v1/object/leads/' + x[0] + '.json', { method: 'POST', headers: { 'Content-Type': 'application/json', 'x-upsert': 'true' }, body: JSON.stringify(x[1]) });
      if (!e.ok) throw new Error(x[0] + ': ' + (await e.text()).slice(0, 200)); await e.body?.cancel(); n++;
    }
  }));
  return { arquivos: n };
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: CORS });
  if (req.method !== 'POST') return resp({ erro: 'use POST' }, 405);
  try {
    let b: Json = {}; try { b = await req.json(); } catch (_e) { throw new Aviso('Pedido inválido.'); }
    if (b.acao === 'carregar') {
      const seg = req.headers.get('x-leads-segredo');
      if (!seg || seg !== (await rpc('leads_segredo_interno'))) throw new Aviso('não autorizado', 401);
      return resp(await carregar(b));
    }
    const uid = await quem(req);
    if (b.acao === 'buscar') return resp(await buscar(uid, b));
    if (b.acao === 'importar') return resp(await importar(uid, b));
    throw new Aviso('Ação desconhecida.');
  } catch (e) {
    if (e instanceof Aviso) return resp({ erro: e.message }, e.status);
    console.error(String(e));
    return resp({ erro: 'A busca falhou agora. Tente de novo em alguns minutos.' }, 500);
  }
});
