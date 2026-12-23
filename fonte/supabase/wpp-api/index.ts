// Função do Supabase "wpp-api": a única parte do sistema que tem o token da Meta e fala com a WhatsApp Cloud API (oficial).
// Ações (POST JSON {acao}):
//  * trabalhar            – processa os avisos guardados, envia a fila de mensagens e baixa as mídias recebidas.
//                           Chamada pela tela (logo depois de a pessoa enviar), pelo webhook e pelo relógio do banco.
//  * sincronizar_modelos  – lista os modelos da conta na Meta e guarda no banco (só administração).
//  * testar               – confere o token e o número na Meta (só administração).
//  * registrar            – registra o número na Cloud API com o PIN de 6 dígitos da verificação em duas etapas (só administração).
//  * assinar              – liga o aplicativo à conta do WhatsApp Business para os avisos chegarem no webhook (só administração).
// Quem pode chamar: o relógio/webhook (cabeçalho x-wpp-segredo, segredo interno do Vault) ou uma pessoa logada
// com acesso ao WhatsApp (o banco confere com o login dela).
// Segredos (Edge Functions > Secrets): WPP_TOKEN, e opcionais WPP_PHONE_NUMBER_ID, WPP_WABA_ID, WPP_GRAPH_VERSION.
// Publicar com "verify_jwt" desligado (a função confere o login sozinha, para aceitar também o relógio do banco).
const URL_SB = Deno.env.get('SUPABASE_URL')!;
const CHAVE = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
const ANON = Deno.env.get('SUPABASE_ANON_KEY') || '';
const TOKEN = Deno.env.get('WPP_TOKEN') || '';
const PHONE_ID = Deno.env.get('WPP_PHONE_NUMBER_ID') || '';
const WABA_ID = Deno.env.get('WPP_WABA_ID') || '';
const GRAPH = (Deno.env.get('WPP_GRAPH_URL') || 'https://graph.facebook.com').replace(/\/+$/, '') + '/' + (Deno.env.get('WPP_GRAPH_VERSION') || 'v26.0');
const BUCKET = 'whatsapp';
const CORS = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'authorization, apikey, content-type, x-client-info', 'Access-Control-Allow-Methods': 'POST, OPTIONS' };
const resp = (o: unknown, status = 200) => new Response(JSON.stringify(o), { status, headers: { ...CORS, 'Content-Type': 'application/json' } });

type Json = Record<string, any>;
const sb = (caminho: string, init: RequestInit = {}) => fetch(URL_SB + caminho, { ...init, headers: { apikey: CHAVE, Authorization: 'Bearer ' + CHAVE, ...(init.headers || {}) } });
async function rpc(fn: string, args: unknown = {}) {
  const r = await sb('/rest/v1/rpc/' + fn, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(args) });
  const t = await r.text();
  if (!r.ok) throw new Error(fn + ': ' + t.slice(0, 300));
  return t ? JSON.parse(t) : null;
}
// pergunta ao banco, com o login de quem chamou, se a pessoa pode (as regras do banco decidem)
async function comoUsuario(jwt: string, apikey: string, fn: string) {
  const r = await fetch(URL_SB + '/rest/v1/rpc/' + fn, { method: 'POST', headers: { apikey: apikey || ANON, Authorization: 'Bearer ' + jwt, 'Content-Type': 'application/json' }, body: '{}' });
  return r.ok ? (await r.json()) === true : false;
}

// ---------- erros da Meta em português (o código e o texto original também ficam guardados)
const ERROS: Record<string, string> = {
  '131047': 'Mais de 24 horas desde a última mensagem do cliente: envie um modelo aprovado.',
  '131026': 'Mensagem não entregue: o número pode não ter WhatsApp ou não aceitar a mensagem.',
  '131030': 'Este número não está na lista de destinatários do número de teste da Meta.',
  '131051': 'Tipo de mensagem não aceito pelo WhatsApp.',
  '131053': 'A Meta não aceitou o arquivo (tipo ou tamanho).',
  '132000': 'O número de variáveis não bate com o modelo aprovado.',
  '132001': 'O modelo não existe ou não está aprovado neste idioma.',
  '133010': 'O número da JCN ainda não está registrado na Cloud API.',
  '190': 'Token da Meta vencido ou inválido: gere outro e troque o WPP_TOKEN.',
  '10': 'O token não tem permissão para esta conta do WhatsApp.',
  '131031': 'A conta do WhatsApp Business está bloqueada pela Meta.',
  '131042': 'Problema na forma de pagamento da conta na Meta.',
  '131056': 'Muitas mensagens para o mesmo número em pouco tempo: tente daqui a pouco.',
};
const REPETIR = new Set(['1', '2', '4', '80007', '130429', '131000', '131016', '131048', '131056', '133004']);
class ErroMeta extends Error { constructor(public codigo: string, msg: string, public repetir: boolean) { super(msg); } }
async function graph(caminho: string, init: RequestInit = {}) {
  if (!TOKEN) throw new ErroMeta('sem_token', 'O token da Meta (WPP_TOKEN) ainda não foi configurado no Supabase.', false);
  let r: Response;
  try { r = await fetch(GRAPH + caminho, { ...init, headers: { Authorization: 'Bearer ' + TOKEN, ...(init.headers || {}) } }); }
  catch (_e) { throw new ErroMeta('rede', 'Sem conexão com a Meta.', true); }
  const t = await r.text(); let j: Json = {};
  try { j = t ? JSON.parse(t) : {}; } catch (_e) { j = {}; }
  if (!r.ok || j.error) {
    const e = j.error || {}, cod = String(e.code ?? r.status);
    const det = [...new Set([e.message, e.error_data?.details].filter(Boolean))].join(' · ');
    throw new ErroMeta(cod, (ERROS[cod] ? ERROS[cod] + ' ' : '') + '(' + (det || 'HTTP ' + r.status) + ')', r.status >= 500 || r.status === 429 || REPETIR.has(cod));
  }
  return j;
}

// ---------- envio
const TIPO_META: Record<string, string> = { imagem: 'image', audio: 'audio', video: 'video', documento: 'document' };
async function idDaMidia(m: Json, phone: string): Promise<string> {
  if (m.midia?.meta_id) return m.midia.meta_id;
  const r = await sb('/storage/v1/object/' + BUCKET + '/' + m.midia.caminho.split('/').map(encodeURIComponent).join('/'));
  if (!r.ok) throw new ErroMeta('arquivo', 'O arquivo não foi encontrado na pasta privada.', false);
  const fd = new FormData();
  fd.append('messaging_product', 'whatsapp');
  fd.append('type', m.midia.mime || 'application/octet-stream');
  fd.append('file', new Blob([await r.arrayBuffer()], { type: m.midia.mime || 'application/octet-stream' }), m.midia.nome_arquivo || 'arquivo');
  const j = await graph('/' + phone + '/media', { method: 'POST', body: fd });
  return j.id;
}
async function corpoDaMensagem(m: Json, phone: string): Promise<[Json, string | null]> {
  const b: Json = { messaging_product: 'whatsapp', recipient_type: 'individual', to: m.para };
  if (m.responde_wamid) b.context = { message_id: m.responde_wamid };
  let midia: string | null = null;
  if (m.tipo === 'texto') { b.type = 'text'; b.text = { body: m.texto, preview_url: false }; }
  else if (m.tipo === 'interativo') {
    b.type = 'interactive';
    b.interactive = { type: 'list', body: { text: m.texto || 'Escolha uma opção:' },
      action: { button: 'Ver opções', sections: [{ title: 'Atendimento', rows: (m.conteudo?.lista || []).slice(0, 10).map((x: Json) => ({ id: String(x.id).slice(0, 200), title: String(x.title).slice(0, 24), ...(x.description ? { description: String(x.description).slice(0, 72) } : {}) })) }] } };
  } else if (TIPO_META[m.tipo]) {
    midia = await idDaMidia(m, phone);
    const t = TIPO_META[m.tipo], o: Json = { id: midia };
    if (m.texto && t !== 'audio') o.caption = m.texto;
    if (t === 'document') o.filename = m.midia.nome_arquivo || 'documento.pdf';
    b.type = t; b[t] = o;
  } else if (m.tipo === 'modelo') {
    const vars: string[] = m.conteudo?.variaveis || [];
    b.type = 'template';
    b.template = { name: m.modelo_nome, language: { code: m.modelo_idioma || 'pt_BR' } };
    if (vars.length) b.template.components = [{ type: 'body', parameters: vars.map((v) => ({ type: 'text', text: String(v) })) }];
  } else throw new ErroMeta('tipo', 'Tipo de mensagem não suportado: ' + m.tipo, false);
  return [b, midia];
}
async function enviarFila() {
  let enviadas = 0, erros = 0;
  for (let volta = 0; volta < 5; volta++) {
    const lista: Json[] = await rpc('wpp_reservar_envios', { p_limite: 20 });
    if (!lista.length) break;
    for (const m of lista) {
      const phone = m.phone_number_id || PHONE_ID;
      let midia: string | null = null;
      try {
        const [corpo, md] = await corpoDaMensagem(m, phone); midia = md;
        const j = await graph('/' + phone + '/messages', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(corpo) });
        await rpc('wpp_resultado_envio', { p_id: m.id, p_wamid: j.messages?.[0]?.id, p_meta_midia: midia });
        enviadas++;
      } catch (e) {
        const x = e instanceof ErroMeta ? e : new ErroMeta('interno', (e as Error).message, true);
        await rpc('wpp_resultado_envio', { p_id: m.id, p_wamid: null, p_erro_codigo: x.codigo, p_erro_texto: x.message, p_repetir: x.repetir, p_meta_midia: midia }).catch(() => {});
        erros++;
      }
    }
  }
  return { enviadas, erros };
}

// ---------- mídias recebidas: baixa da Meta e guarda na pasta privada
const EXT: Record<string, string> = { 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp', 'audio/ogg': 'ogg', 'audio/mpeg': 'mp3', 'audio/mp4': 'm4a', 'audio/aac': 'aac', 'audio/amr': 'amr',
  'video/mp4': 'mp4', 'video/3gpp': '3gp', 'application/pdf': 'pdf', 'text/plain': 'txt' };
async function baixarMidias() {
  let n = 0;
  const lista: Json[] = await rpc('wpp_reservar_midias', { p_limite: 10 });
  for (const md of lista) {
    try {
      const info = await graph('/' + md.meta_id);
      const r = await fetch(info.url, { headers: { Authorization: 'Bearer ' + TOKEN } });
      if (!r.ok) throw new Error('download HTTP ' + r.status);
      const bin = await r.arrayBuffer();
      const mime = String(info.mime_type || md.mime || 'application/octet-stream').split(';')[0].trim();
      const ext = (md.nome_arquivo && /\.([a-z0-9]{1,5})$/i.exec(md.nome_arquivo)?.[1]) || EXT[mime] || 'bin';
      const caminho = md.conversa_id + '/entrada/' + md.id + '.' + ext.toLowerCase();
      const up = await sb('/storage/v1/object/' + BUCKET + '/' + caminho, { method: 'POST', headers: { 'Content-Type': mime, 'x-upsert': 'true' }, body: bin });
      if (!up.ok) throw new Error('pasta privada HTTP ' + up.status);
      await rpc('wpp_midia_baixada', { p_id: md.id, p_caminho: caminho, p_mime: mime, p_tamanho: bin.byteLength });
      n++;
    } catch (e) {
      await rpc('wpp_midia_baixada', { p_id: md.id, p_caminho: null, p_mime: null, p_tamanho: null, p_erro: (e as Error).message }).catch(() => {});
    }
  }
  return n;
}

async function trabalhar() {
  const eventos = await rpc('wpp_processar_eventos', { p_limite: 100 });
  const envio = await enviarFila();
  const midias = await baixarMidias();
  if (envio.enviadas || midias) { const mais = await enviarFila(); envio.enviadas += mais.enviadas; envio.erros += mais.erros; }
  return { eventos, ...envio, midias };
}
async function sincronizarModelos() {
  const waba = WABA_ID || (await (await sb('/rest/v1/wpp_contas?select=waba_id&waba_id=not.is.null&limit=1')).json())?.[0]?.waba_id;
  if (!waba) throw new ErroMeta('sem_waba', 'Configure o WPP_WABA_ID (identificação da conta do WhatsApp Business).', false);
  const todos: Json[] = [];
  let prox: string | null = '/' + waba + '/message_templates?fields=id,name,language,status,category,components&limit=100';
  for (let i = 0; prox && i < 20; i++) {
    const j = await graph(prox);
    todos.push(...(j.data || []));
    prox = j.paging?.next ? j.paging.next.replace(/^https?:\/\/[^/]+\/v[0-9.]+/, '') : null;
  }
  return { modelos: await rpc('wpp_salvar_modelos', { p: todos }) };
}
async function testar() {
  const phone = PHONE_ID || (await (await sb('/rest/v1/wpp_contas?select=phone_number_id&ativo=eq.true&order=teste.asc,criado_em.desc&limit=1')).json())?.[0]?.phone_number_id;
  if (!phone) throw new ErroMeta('sem_numero', 'Configure o WPP_PHONE_NUMBER_ID (identificação do número na Meta).', false);
  const j = await graph('/' + phone + '?fields=display_phone_number,verified_name,quality_rating,code_verification_status,platform_type');
  // os números de teste da Meta são +1 555...; o número testado passa a ser o número do módulo (o dos segredos WPP_*)
  const teste = /^\+?1[\s-]*555/.test(String(j.display_phone_number || ''));
  await sb('/rest/v1/wpp_contas?on_conflict=phone_number_id', { method: 'POST', headers: { 'Content-Type': 'application/json', Prefer: 'resolution=merge-duplicates' },
    body: JSON.stringify([{ phone_number_id: phone, numero_exibicao: j.display_phone_number, nome: String(j.verified_name || 'JCN Gourmet').slice(0, 80), teste, ativo: true, ...(WABA_ID ? { waba_id: WABA_ID } : {}) }]) });
  const conta = (await (await sb('/rest/v1/wpp_contas?select=id&phone_number_id=eq.' + phone)).json())?.[0]?.id;
  await sb('/rest/v1/wpp_config?id=eq.1', { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ conta_id: conta }) });
  if (!teste) await sb('/rest/v1/wpp_contas?teste=eq.true&id=neq.' + conta, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ativo: false }) });
  return { numero: j.display_phone_number, nome: j.verified_name, qualidade: j.quality_rating, verificacao: j.code_verification_status, teste };
}

async function registrar(pin: string) {
  if (!/^[0-9]{6}$/.test(pin || '')) throw new ErroMeta('pin', 'O PIN precisa ter 6 números.', false);
  const phone = PHONE_ID || (await (await sb('/rest/v1/wpp_contas?select=phone_number_id&limit=1')).json())?.[0]?.phone_number_id;
  if (!phone) throw new ErroMeta('sem_numero', 'Configure o WPP_PHONE_NUMBER_ID.', false);
  await graph('/' + phone + '/register', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ messaging_product: 'whatsapp', pin }) });
  return { ok: true };
}
async function assinar() {
  if (!WABA_ID) throw new ErroMeta('sem_waba', 'Configure o WPP_WABA_ID.', false);
  await graph('/' + WABA_ID + '/subscribed_apps', { method: 'POST' });
  const j = await graph('/' + WABA_ID + '/subscribed_apps');
  return { ok: true, apps: (j.data || []).length };
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: CORS });
  if (req.method !== 'POST') return resp({ erro: 'método não aceito' }, 405);
  let corpo: Json = {};
  try { corpo = await req.json(); } catch (_e) { /* vazio */ }
  const acao = String(corpo.acao || '');
  const seg = req.headers.get('x-wpp-segredo');
  let interno = false;
  if (seg) interno = seg === (await rpc('wpp_segredo_interno'));
  const jwt = (req.headers.get('authorization') || '').replace(/^Bearer\s+/i, '');
  const apikey = req.headers.get('apikey') || '';
  try {
    if (acao === 'trabalhar') {
      if (!interno && !(jwt && await comoUsuario(jwt, apikey, 'wpp_acesso'))) return resp({ erro: 'negado' }, 401);
      return resp(await trabalhar());
    }
    if (['sincronizar_modelos', 'testar', 'registrar', 'assinar'].includes(acao)) {
      if (!(jwt && await comoUsuario(jwt, apikey, 'wpp_admin'))) return resp({ erro: 'Só a administração.' }, 403);
      return resp(acao === 'testar' ? await testar() : acao === 'registrar' ? await registrar(String(corpo.pin || '')) : acao === 'assinar' ? await assinar() : await sincronizarModelos());
    }
    return resp({ erro: 'ação desconhecida' }, 400);
  } catch (e) {
    const x = e as ErroMeta;
    console.error('wpp-api', acao, x.codigo || '', x.message);
    return resp({ erro: x.message, codigo: x.codigo || null }, 502);
  }
});
