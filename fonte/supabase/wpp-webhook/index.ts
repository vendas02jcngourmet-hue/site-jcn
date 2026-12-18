// Função do Supabase "wpp-webhook": o endereço público que a Meta chama a cada mensagem e a cada status do WhatsApp.
// 1. GET: confirma o webhook na Meta (hub.verify_token).
// 2. POST: confere a assinatura (X-Hub-Signature-256 com o App Secret), guarda o aviso no banco (uma vez só por conteúdo)
//    e responde 200 na hora. O processamento e as respostas automáticas seguem em segundo plano (função wpp-api);
//    se algo falhar, o relógio do banco tenta de novo a cada minuto, sem duplicar mensagens.
// Segredos (Edge Functions > Secrets): WPP_APP_SECRET e WPP_VERIFY_TOKEN. Nada é escrito aqui nem vai para os logs.
// Publicar com "verify_jwt" desligado: quem chama é a Meta, sem login; a assinatura é a proteção.
const URL_SB = Deno.env.get('SUPABASE_URL')!;
const CHAVE = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
const APP_SECRET = Deno.env.get('WPP_APP_SECRET') || '';
const VERIFY = Deno.env.get('WPP_VERIFY_TOKEN') || '';
const enc = new TextEncoder();

const rpc = async (fn: string, args: unknown) => {
  const r = await fetch(URL_SB + '/rest/v1/rpc/' + fn, { method: 'POST', headers: { apikey: CHAVE, Authorization: 'Bearer ' + CHAVE, 'Content-Type': 'application/json' }, body: JSON.stringify(args) });
  if (!r.ok) throw new Error(fn + ': HTTP ' + r.status);
  return r.json();
};
const hex = (b: ArrayBuffer) => [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, '0')).join('');
function iguais(a: string, b: string) {                     // comparação em tempo constante
  if (a.length !== b.length) return false;
  let d = 0; for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return d === 0;
}
async function assinaturaOk(corpo: string, cab: string | null) {
  if (!APP_SECRET || !cab || !cab.startsWith('sha256=')) return false;
  const k = await crypto.subtle.importKey('raw', enc.encode(APP_SECRET), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return iguais(hex(await crypto.subtle.sign('HMAC', k, enc.encode(corpo))), cab.slice(7).toLowerCase());
}
async function segundoPlano() {
  try {
    const seg = await rpc('wpp_segredo_interno', {});
    await fetch(URL_SB + '/functions/v1/wpp-api', { method: 'POST', headers: { 'Content-Type': 'application/json', 'x-wpp-segredo': seg }, body: '{"acao":"trabalhar"}' });
  } catch (_e) { /* o relógio do banco tenta de novo em até 1 minuto */ }
}

Deno.serve(async (req) => {
  const u = new URL(req.url);
  if (req.method === 'GET') {
    if (u.searchParams.get('hub.mode') === 'subscribe' && VERIFY && iguais(u.searchParams.get('hub.verify_token') || '', VERIFY)) {
      return new Response(u.searchParams.get('hub.challenge') || '', { status: 200 });
    }
    return new Response('negado', { status: 403 });
  }
  if (req.method !== 'POST') return new Response('método não aceito', { status: 405 });
  const corpo = await req.text();
  if (corpo.length > 3_000_000) return new Response('grande demais', { status: 413 });
  if (!(await assinaturaOk(corpo, req.headers.get('x-hub-signature-256')))) {
    console.warn('wpp-webhook: assinatura inválida ou WPP_APP_SECRET ausente');
    return new Response('assinatura inválida', { status: 401 });
  }
  let payload: unknown;
  try { payload = JSON.parse(corpo); } catch (_e) { return new Response('json inválido', { status: 400 }); }
  try {
    const hash = hex(await crypto.subtle.digest('SHA-256', enc.encode(corpo)));
    await rpc('wpp_receber_evento', { p_payload: payload, p_hash: hash });
  } catch (e) {
    console.error('wpp-webhook: não guardou o aviso', (e as Error).message);
    return new Response('tente de novo', { status: 500 });              // a Meta reenvia
  }
  // @ts-ignore EdgeRuntime existe no Supabase
  if (typeof EdgeRuntime !== 'undefined') EdgeRuntime.waitUntil(segundoPlano()); else await segundoPlano();
  return new Response('ok', { status: 200 });
});
