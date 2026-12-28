/* ---------- Atendimento pelo WhatsApp (fase 1) ----------
   Número oficial da JCN na WhatsApp Cloud API (Meta). As conversas novas entram na fila da Recepção (David),
   que pode responder, mandar orçamento e transferir para a vendedora, sem o cliente trocar de número.
   Quem vê o quê é decidido no banco (atualização 17): administradores veem tudo; vendedoras, só as conversas
   delas ou liberadas para o departamento delas; os demais perfis não têm o menu.
   O navegador nunca tem o token da Meta: ele grava o pedido de envio no banco e a função "wpp-api" manda. */
const WZ_STATUS = { nova: ['Nova', 'warn'], em_atendimento: ['Em atendimento', 'info'], aguardando_cliente: ['Aguardando cliente', ''], resolvida: ['Resolvida', 'ok'] };
const WZ_ETAPAS = [['novo', 'Novo'], ['em_atendimento', 'Em atendimento'], ['aguardando_cliente', 'Aguardando cliente'], ['orcamento_enviado', 'Orçamento enviado'], ['negociacao', 'Negociação'], ['fechado', 'Fechado'], ['perdido', 'Perdido']];
const WZ_FILTROS = [['novas', 'Novas'], ['minhas', 'Minhas'], ['sem', 'Sem responsável'], ['em_atendimento', 'Em atendimento'], ['aguardando_cliente', 'Aguardando cliente'], ['resolvida', 'Resolvidas'], ['todas', 'Todas']];
const WZ_TICK = { enviando: ['🕓', 'Enviando'], enviada: ['✓', 'Enviada'], entregue: ['✓✓', 'Entregue'], lida: ['✓✓', 'Lida'], erro: ['⚠', 'Erro'] };
const WZ_DIAS = [['1', 'Segunda'], ['2', 'Terça'], ['3', 'Quarta'], ['4', 'Quinta'], ['5', 'Sexta'], ['6', 'Sábado'], ['7', 'Domingo']];
const WZ_SOM = 'jcn-wpp-som';
const W = { pronto: false, conversas: [], contatos: {}, cetq: {}, msgs: [], midias: {}, notas: [], painel: null, presenca: [], blobs: {}, rascunho: {}, modo: 'msg',
  filtro: { q: '', st: 'minhas', dep: '', atd: '', etq: '' }, aba: 'conversas', desde: null, naoLidas: 0, minhasNovas: 0, primeira: true, carregando: false };
try { W.som = localStorage.getItem(WZ_SOM) !== '0'; } catch (e) { W.som = true; }

const wzAdmin = u => !!u && u.papel === 'admin';
const wzMenu = u => !!u && (u.papel === 'admin' || (u.papel === 'vendedor' && !!W.ativo));      // o banco confere de novo
const wzConv = id => W.conversas.find(c => c.id === id);
const wzCont = c => (c && W.contatos[c.contato_id]) || {};
const wzNomeCont = k => k.nome || k.empresa || k.nome_perfil || wzTel(k.telefone);
const wzTel = t => { const d = soDig(t || ''); return d.startsWith('55') && d.length >= 12 ? telFmt(d.slice(2)) : d ? '+' + d : ''; };
const wzDep = id => (W.deps || []).find(d => d.id === id) || {};
const wzEtq = id => (W.etqs || []).find(e => e.id === id);
const wzHora = iso => { if (!iso) return ''; const d = new Date(iso), h = new Date(); return d.toDateString() === h.toDateString() ? d.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }) : d.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' }); };
const wzNomeP = id => id ? nomeVend(id) : '';
const wzEquipe = () => { const m = new Map(); state.usuarios.filter(x => x.ativo && (x.papel === 'admin' || x.papel === 'vendedor')).forEach(x => m.set(x.id, { id: x.id, nome: x.nome, papel: x.papel }));
  ((state.crm || {}).equipe || []).forEach(x => { if (!m.has(x.id)) m.set(x.id, x); }); return [...m.values()].sort((a, b) => a.nome.localeCompare(b.nome)); };
// janela de 24 horas: conta da última mensagem do cliente
const wzJanela = c => { if (!c || !c.ultima_entrada_em) return 0; return Math.max(0, new Date(c.ultima_entrada_em).getTime() + 864e5 - Date.now()); };
const wzJanelaTxt = ms => { const h = Math.floor(ms / 36e5), m = Math.floor(ms % 36e5 / 6e4); return h ? `${h}h ${String(m).padStart(2, '0')}min` : `${m} min`; };
const wzPodeAgir = (c, u) => wzAdmin(u) || c.responsavel_id === u.id;
const wzPodeResponder = (c, u) => wzAdmin(u) || !c.responsavel_id || c.responsavel_id === u.id;

/* ---------- leitura ---------- */
async function wzCarregarBase() {
  const u = eu(); if (!u || !['admin', 'vendedor'].includes(u.papel)) { W.pronto = false; return; }
  try {
    const [cfg, contas, deps, memb, etqs, resp, mods] = await Promise.all([SB.sel('wpp_config', 'select=*'), SB.sel('wpp_contas', 'select=*&order=criado_em.asc'), SB.sel('wpp_departamentos', 'select=*&order=ordem.asc'),
      SB.sel('wpp_departamento_membros', 'select=*'), SB.sel('wpp_etiquetas', 'select=*&order=nome.asc'), SB.sel('wpp_respostas_rapidas', 'select=*&ativo=eq.true&order=titulo.asc'),
      SB.sel('wpp_modelos', 'select=*&order=nome.asc')]);
    W.cfg = cfg[0] || null; W.ativo = !!(W.cfg && W.cfg.ativo); W.contas = contas; W.deps = deps; W.membros = memb; W.etqs = etqs; W.respostas = resp; W.modelos = mods; W.indisponivel = false;
    W.conta = contas.find(c => W.cfg && c.id === W.cfg.conta_id) || contas[0] || null;
    if (!W.cfg) { W.pronto = false; return; }           // vendedora com o módulo desligado: a tabela não devolve nada
    await wzCarregarConversas(); W.pronto = true;
  } catch (e) {
    if (e.rede) throw e;
    W.pronto = false; W.indisponivel = /PGRST205|42P01|does not exist|schema cache/i.test((e.code || '') + ' ' + e.message);
  }
}
async function wzCarregarConversas() {
  const [cv, ct, ce] = await Promise.all([selTudo('wpp_conversas', 'select=*&order=ultima_msg_em.desc,id.asc'), selTudo('wpp_contatos', 'select=*&order=id.asc'), selTudo('wpp_conversa_etiquetas', 'select=*&order=conversa_id.asc')]);
  W.conversas = cv; W.contatos = Object.fromEntries(ct.map(k => [k.id, k])); W.cetq = {};
  ce.forEach(x => (W.cetq[x.conversa_id] = W.cetq[x.conversa_id] || []).push(x.etiqueta_id));
  if (W.aberta && !wzConv(W.aberta)) { W.aberta = null; W.msgs = []; W.notas = []; W.painel = null; }
}
async function wzCarregarAberta() {
  const id = W.aberta; if (!id) return;
  const q = 'conversa_id=eq.' + id;
  const [m, md, n, p] = await Promise.all([selTudo('wpp_mensagens', 'select=*&' + q + '&order=criado_em.asc,id.asc'), SB.sel('wpp_midias', 'select=*&' + q), SB.sel('wpp_notas', 'select=*&' + q + '&order=criado_em.asc'), SB.rpc('wpp_painel', { p_conversa: id })]);
  if (W.aberta !== id) return;
  W.msgs = m; W.midias = Object.fromEntries(md.map(x => [x.id, x])); W.notas = n; W.painel = p;
}
// a pessoa abriu o WhatsApp: tudo de novo
async function wzEntrar() {
  if (W.carregando) return; W.carregando = true;
  try { await wzCarregarBase(); if (W.aberta) await wzCarregarAberta(); } catch (e) { toast(msgErro(e)); } finally { W.carregando = false; }
  if (ui.view === 'whatsapp') renderApp();
}

/* ---------- novidades: a cada poucos segundos (e na hora, pelo tempo real do Supabase) ---------- */
let wzT = null, wzVolta = 0, wzPres = 0;
function wzLigar() {
  clearInterval(wzT); W.primeira = true; W.desde = null;
  wzT = setInterval(() => { wzVolta++; if (document.hidden && wzVolta % 6) return; if (ui.view === 'whatsapp' || wzVolta % 4 === 0) wzOlhar(); }, 4000);
  wzTempoReal(); wzOlhar();
}
async function wzOlhar() {
  const u = eu(); if (!u || !['admin', 'vendedor'].includes(u.papel) || wzOlhar.rodando) return;
  wzOlhar.rodando = true;
  try {
    const r = await SB.rpc('wpp_novidades', { p_desde: W.desde || new Date(Date.now() - 60000).toISOString() });
    const eraAtivo = W.ativo; W.ativo = !!r.ativo;
    if (eraAtivo !== W.ativo && $('#app') && !$('#app').hidden) { if (W.ativo && !W.pronto) await wzCarregarBase(); renderApp(); }
    if (!r.agora) return;
    const novas = r.minhas_novas || 0, nl = r.nao_lidas || 0;
    if (!W.primeira && (novas > W.minhasNovas || nl > W.naoLidas)) wzAvisar(novas > W.minhasNovas ? 'Conversa nova no WhatsApp' : 'Mensagem nova no WhatsApp');
    const mudouSelo = novas !== W.minhasNovas || nl !== W.naoLidas, eram = W.minhasNovas;
    W.minhasNovas = novas; W.naoLidas = nl; W.desde = r.agora;
    const mudou = r.mudou || [];
    if (W.primeira) { W.primeira = false; if (!W.pronto && ui.view === 'whatsapp') await wzEntrar(); }
    else if (mudou.length && W.pronto) {
      const antes = new Map(W.conversas.map(c => [c.id, c.responsavel_id]));
      await wzCarregarConversas();
      const chegou = W.conversas.find(c => c.responsavel_id === u.id && antes.get(c.id) !== u.id && c.status !== 'resolvida');
      if (chegou && !(novas > eram)) wzAvisar('Conversa de WhatsApp passada para você: ' + wzNomeCont(wzCont(chegou)));
      if (W.aberta && mudou.includes(W.aberta)) await wzCarregarAberta();
      if (ui.view === 'whatsapp') wzAtualizar();
    }
    if (mudouSelo) wzSelo();
    if (ui.view === 'whatsapp' && W.aberta && ++wzPres % 4 === 0) wzPresenca();
  } catch (e) { /* sem conexão: tenta na próxima */ } finally { wzOlhar.rodando = false; }
}
function wzSelo() {
  const b = $('.side [data-view=whatsapp]'); if (!b) return;
  const n = W.minhasNovas + W.naoLidas; let s = $('.badge', b);
  if (!n) { if (s) s.remove(); return; }
  if (!s) { s = document.createElement('span'); s.className = 'badge'; b.appendChild(s); }
  s.textContent = n; s.setAttribute('aria-label', n + ' no WhatsApp');
}
// som curto (sem arquivo) e aviso na tela; o som pode ser desligado no topo da tela do WhatsApp
let wzAudio = null;
function wzAvisar(t) {
  toast('💬 ' + t);
  if (document.hidden) { const tt = document.title; document.title = '(●) ' + tt.replace(/^\(●\) /, ''); addEventListener('focus', () => { document.title = tt.replace(/^\(●\) /, ''); }, { once: true }); }
  if (!W.som) return;
  try {
    wzAudio = wzAudio || new (window.AudioContext || window.webkitAudioContext)();
    [[880, 0], [1320, .16]].forEach(([f, t0]) => { const o = wzAudio.createOscillator(), g = wzAudio.createGain(); o.frequency.value = f; o.type = 'sine';
      g.gain.setValueAtTime(.0001, wzAudio.currentTime + t0); g.gain.exponentialRampToValueAtTime(.25, wzAudio.currentTime + t0 + .02); g.gain.exponentialRampToValueAtTime(.0001, wzAudio.currentTime + t0 + .22);
      o.connect(g); g.connect(wzAudio.destination); o.start(wzAudio.currentTime + t0); o.stop(wzAudio.currentTime + t0 + .25); });
  } catch (e) { }
}
// tempo real do Supabase (Realtime): avisa na hora quando uma conversa que a pessoa pode ver muda. Se não ligar, a pergunta periódica cobre.
let wzWS = null, wzWSbat = null;
async function wzTempoReal() {
  try {
    if (wzWS) { wzWS.onclose = null; wzWS.close(); }
    clearInterval(wzWSbat);
    const host = String(CONFIG.url || '').replace(/^http/, 'ws').replace(/\/+$/, ''), tk = await SB.token();
    if (!tk || !/^wss:\/\//.test(host)) return;
    const ws = new WebSocket(host + '/realtime/v1/websocket?apikey=' + encodeURIComponent(CONFIG.chave) + '&vsn=1.0.0'); wzWS = ws; let ref = 1;
    const mandar = (topic, event, payload) => { if (ws.readyState === 1) ws.send(JSON.stringify({ topic, event, payload, ref: String(ref++), join_ref: '1' })); };
    ws.onopen = () => {
      mandar('realtime:wpp', 'phx_join', { config: { broadcast: { self: false }, presence: { key: '' }, postgres_changes: [{ event: '*', schema: 'public', table: 'wpp_conversas' }], private: false }, access_token: tk });
      wzWSbat = setInterval(async () => { mandar('phoenix', 'heartbeat', {}); const t = await SB.token(); if (t) mandar('realtime:wpp', 'access_token', { access_token: t }); }, 25000);
    };
    ws.onmessage = ev => { try { const m = JSON.parse(ev.data); if (m.event === 'postgres_changes') { clearTimeout(wzTempoReal.t); wzTempoReal.t = setTimeout(wzOlhar, 300); } } catch (e) { } };
    ws.onclose = () => { clearInterval(wzWSbat); if (sessao) setTimeout(wzTempoReal, 15000); };
  } catch (e) { }
}
function wzPresenca() {
  if (!W.aberta) return;
  SB.rpc('wpp_estou_vendo', { p_conversa: W.aberta }).then(r => { W.presenca = r || []; const x = $('#wzPres'); if (x) x.innerHTML = wzPresHtml(); }).catch(() => { });
}
const wzPresHtml = () => W.presenca.length ? `<p class="wz-pres" role="status">👀 <b>${W.presenca.map(esc).join(', ')}</b> também ${W.presenca.length > 1 ? 'estão' : 'está'} com esta conversa aberta agora.</p>` : '';
async function wzTrabalhar() {                    // pede à função do Supabase para mandar a fila agora (o relógio do banco também manda, a cada minuto)
  try { await SB.funcao('wpp-api', { acao: 'trabalhar' }); } catch (e) { }
  try { await wzCarregarConversas(); await wzCarregarAberta(); wzAtualizar(); } catch (e) { }
}

/* ---------- tela ---------- */
function vWhatsapp(u) {
  if (W.indisponivel) return `<h1>WhatsApp</h1><div class="panel"><p style="margin:0"><b>Falta um passo no banco.</b> Rode o arquivo <b>atualizacao-17.sql</b> no Supabase (SQL Editor, colar tudo, Run) para ligar o atendimento pelo WhatsApp.</p></div>`;
  if (!W.pronto) { if (!W.carregando) setTimeout(wzEntrar, 0); return `<h1>WhatsApp</h1><p class="sub">Carregando as conversas…</p>`; }
  const adm = wzAdmin(u), abas = [['conversas', 'Conversas'], ['kanban', 'Kanban'], ...(adm ? [['config', 'Configurações'], ['relatorio', 'Relatório']] : [])];
  if (!abas.find(a => a[0] === W.aba)) W.aba = 'conversas';
  setTimeout(wzDepois, 0);
  return `<div class="wz-topo"><h1>WhatsApp</h1>
    <span class="note">${W.conta ? esc(W.conta.numero_exibicao || W.conta.nome) + (W.conta.teste ? ' · número de teste' : '') : 'Nenhum número ligado ainda'}</span>
    ${W.ativo ? '' : chip(['Módulo desligado', 'warn'])}<span class="grow"></span>
    <button class="btn ghost sm" data-act="wz-som" aria-pressed="${W.som}">${W.som ? '🔔 Som ligado' : '🔕 Som desligado'}</button></div>
  ${!W.ativo ? `<div class="panel wz-aviso"><p style="margin:0"><b>O atendimento pelo WhatsApp está desligado.</b> As vendedoras não veem este menu e nada é enviado. ${adm ? 'Ligue em <button class="linkbtn" data-act="wz-aba" data-v="config">Configurações</button> quando o número estiver pronto.' : ''}</p></div>` : ''}
  <div class="ff-cats wz-abas" role="tablist">${abas.map(([k, t]) => `<button class="chip${W.aba === k ? ' on' : ''}" role="tab" aria-selected="${W.aba === k}" data-act="wz-aba" data-v="${k}">${t}</button>`).join('')}</div>
  ${W.aba === 'conversas' ? wzTelaConversas(u) : W.aba === 'kanban' ? wzKanban(u) : W.aba === 'config' ? wzConfig(u) : wzRelatorio(u)}`;
}
function wzFiltrar(u) {
  const f = W.filtro, q = f.q.trim().toLowerCase(), qd = soDig(f.q);
  return W.conversas.filter(c => {
    if (f.st === 'novas' && c.status !== 'nova') return false;
    if (f.st === 'minhas' && (c.responsavel_id !== u.id || c.status === 'resolvida')) return false;
    if (f.st === 'sem' && (c.responsavel_id || c.status === 'resolvida')) return false;
    if (['em_atendimento', 'aguardando_cliente', 'resolvida'].includes(f.st) && c.status !== f.st) return false;
    if (f.dep && c.departamento_id !== f.dep) return false;
    if (f.atd && c.responsavel_id !== f.atd) return false;
    if (f.etq && !(W.cetq[c.id] || []).includes(f.etq)) return false;
    if (q) { const k = wzCont(c); if (!([k.nome, k.nome_perfil, k.empresa, k.cidade, c.ultima_msg_texto].join(' ').toLowerCase().includes(q) || (qd.length >= 3 && soDig(k.telefone).includes(qd)))) return false; }
    return true;
  });
}
const wzConta = (u, st) => { const f = W.filtro.st; W.filtro.st = st; const n = wzFiltrar(u).length; W.filtro.st = f; return n; };
function wzTelaConversas(u) {
  const f = W.filtro, adm = wzAdmin(u);
  return `<div class="wz${W.aberta ? ' com-conversa' : ''}">
    <aside class="wz-col wz-lista-col" aria-label="Conversas">
      ${adm && W.ativo ? '<button class="btn sm wz-iniciar" data-act="wz-iniciar">＋ Iniciar conversa com modelo</button>' : ''}
      <input class="inp" type="search" id="wzBusca" placeholder="Buscar nome, telefone ou mensagem" value="${esc(f.q)}" aria-label="Buscar conversa">
      <div class="wz-filtros" role="group" aria-label="Filtrar">${WZ_FILTROS.map(([k, t]) => `<button class="chip${f.st === k ? ' on' : ''}" data-act="wz-filtro" data-v="${k}">${t} <span class="wz-n">${wzConta(u, k)}</span></button>`).join('')}</div>
      <div class="wz-sel">
        <select data-chg="wz-f" data-k="dep" aria-label="Departamento"><option value="">Todos os departamentos</option>${(W.deps || []).filter(d => d.ativo).map(d => `<option value="${esc(d.id)}" ${f.dep === d.id ? 'selected' : ''}>${esc(d.nome)}</option>`).join('')}</select>
        ${adm ? `<select data-chg="wz-f" data-k="atd" aria-label="Atendente"><option value="">Todos os atendentes</option>${wzEquipe().map(p => `<option value="${esc(p.id)}" ${f.atd === p.id ? 'selected' : ''}>${esc(p.nome)}</option>`).join('')}</select>` : ''}
        <select data-chg="wz-f" data-k="etq" aria-label="Etiqueta"><option value="">Todas as etiquetas</option>${(W.etqs || []).filter(e => e.ativo).map(e => `<option value="${esc(e.id)}" ${f.etq === e.id ? 'selected' : ''}>${esc(e.nome)}</option>`).join('')}</select></div>
      <div id="wzLista" class="wz-lista">${wzListaHtml(u)}</div>
    </aside>
    <section class="wz-col wz-chat-col" id="wzChat" aria-label="Conversa">${wzChatHtml(u)}</section>
    <aside class="wz-col wz-painel-col" id="wzPainel" aria-label="Cliente">${wzPainelHtml(u)}</aside>
  </div>`;
}
function wzListaHtml(u) {
  const l = wzFiltrar(u);
  if (!l.length) return `<p class="note wz-vazio">${W.conversas.length ? 'Nenhuma conversa neste filtro.' : 'Nenhuma conversa ainda. Quando um cliente mandar mensagem para o número da JCN, ela aparece aqui.'}</p>`;
  return l.slice(0, 300).map(c => { const k = wzCont(c), st = WZ_STATUS[c.status], atr = c.status === 'nova' && c.alerta_enviado_em;
    return `<button class="wz-item${c.id === W.aberta ? ' on' : ''}${c.nao_lidas ? ' nl' : ''}" data-act="wz-abrir" data-id="${esc(c.id)}">
      <span class="wz-l1"><b>${esc(wzNomeCont(k))}</b><time>${wzHora(c.ultima_msg_em)}</time></span>
      <span class="wz-l2"><span class="wz-ult">${c.ultima_msg_direcao === 'saida' ? '↪ ' : ''}${esc(c.ultima_msg_texto || '')}</span>${c.nao_lidas ? `<span class="badge" aria-label="${c.nao_lidas} não lidas">${c.nao_lidas}</span>` : ''}</span>
      <span class="wz-l3">${esc(wzTel(k.telefone))} · ${chip(st)}${atr ? ' ' + chip(['Esperando', 'bad']) : ''}</span>
      <span class="wz-l3">${esc(c.responsavel_id ? wzNomeP(c.responsavel_id) : 'Sem responsável')} · ${esc(wzDep(c.departamento_id).nome || '—')}${(W.cetq[c.id] || []).map(i => wzEtq(i)).filter(Boolean).map(e => ` <span class="wz-etq" style="--c:${esc(e.cor)}">${esc(e.nome)}</span>`).join('')}</span></button>`; }).join('');
}
function wzChatHtml(u) {
  const c = wzConv(W.aberta);
  if (!c) return `<div class="wz-sem"><p>Escolha uma conversa na lista.</p></div>`;
  const k = wzCont(c), jan = wzJanela(c), adm = wzAdmin(u), meu = c.responsavel_id === u.id, pode = wzPodeAgir(c, u), sug = W.painel && W.painel.sugestao_id;
  const sugere = sug && sug !== c.responsavel_id && (meu || adm) && c.status !== 'resolvida';
  return `<header class="wz-cab">
      <button class="linkbtn wz-voltar" data-act="wz-fechar">← Conversas</button>
      <div class="wz-quem"><b>${esc(wzNomeCont(k))}</b><span class="note">${esc(wzTel(k.telefone))}${k.nome_perfil && k.nome_perfil !== wzNomeCont(k) ? ' · no WhatsApp: ' + esc(k.nome_perfil) : ''}</span></div>
      <div class="wz-estado">${chip(WZ_STATUS[c.status])} <span class="note">${esc(c.responsavel_id ? wzNomeP(c.responsavel_id) : 'Sem responsável')} · ${esc(wzDep(c.departamento_id).nome || '—')}${c.assunto ? ' · ' + esc(c.assunto) : ''}</span></div>
      <div class="wz-acoes">
        ${!meu && (adm || !c.responsavel_id) ? '<button class="btn sm" data-act="wz-assumir">Assumir</button>' : ''}
        ${pode ? '<button class="btn ghost sm" data-act="wz-transferir">Transferir</button>' : ''}
        ${pode && c.status !== 'resolvida' && c.status !== 'aguardando_cliente' ? '<button class="btn ghost sm" data-act="wz-status" data-v="aguardando_cliente">Aguardando cliente</button>' : ''}
        ${pode && c.status !== 'resolvida' ? '<button class="btn ghost sm" data-act="wz-status" data-v="resolvida">Resolver</button>' : ''}
        ${pode && c.status === 'resolvida' ? '<button class="btn ghost sm" data-act="wz-status" data-v="em_atendimento">Reabrir</button>' : ''}
        ${pode ? `<select class="wz-etapa" data-chg="wz-etapa" aria-label="Etapa do kanban">${WZ_ETAPAS.map(([v, t]) => `<option value="${v}" ${c.etapa === v ? 'selected' : ''}>${t}</option>`).join('')}</select>` : ''}
      </div></header>
    <div id="wzPres">${wzPresHtml()}</div>
    ${sugere ? `<p class="wz-sug">💡 Este cliente já foi atendido por <b>${esc(W.painel.sugestao)}</b>. <button class="btn sm" data-act="wz-transferir" data-para="${esc(sug)}">Transferir para ${esc(W.painel.sugestao)}</button></p>` : ''}
    <p class="wz-janela ${jan ? 'ok' : 'bad'}">${jan ? `⏱ Janela de atendimento aberta: faltam <b>${wzJanelaTxt(jan)}</b>` : '⛔ Janela de 24 horas fechada: o cliente não manda mensagem há mais de 24 horas. Só é possível enviar um modelo aprovado pela Meta.'}</p>
    <div class="wz-corpo" id="wzCorpo" aria-live="polite">${wzLinhaTempo(u)}</div>
    <div id="wzCompor">${wzComporHtml(c, u)}</div>`;
}
function wzLinhaTempo(u) {
  const itens = [...W.msgs.map(m => ({ t: m.criado_em, m })), ...W.notas.map(n => ({ t: n.criado_em, n })), ...((W.painel || {}).transferencias || []).map(x => ({ t: x.em, x }))]
    .sort((a, b) => a.t < b.t ? -1 : a.t > b.t ? 1 : 0);
  if (!itens.length) return '<p class="note">Sem mensagens.</p>';
  let dia = '';
  return itens.map(it => {
    const d = new Date(it.t).toLocaleDateString('pt-BR'), sep = d !== dia ? `<div class="wz-dia"><span>${d}</span></div>` : ''; dia = d;
    if (it.n) return sep + `<div class="wz-nota"><b>📝 Nota interna · ${esc(wzNomeP(it.n.autor_id))}</b> <time>${wzHora(it.t)}</time><p>${esc(it.n.texto)}</p></div>`;
    if (it.x) return sep + `<div class="wz-sis">↪ ${esc(it.x.por || '')} transferiu ${it.x.para ? 'para <b>' + esc(it.x.para) + '</b>' : ''}${it.x.departamento ? ' (' + esc(it.x.departamento) + ')' : ''}${it.x.motivo ? ': ' + esc(it.x.motivo) : ''} · ${wzHora(it.t)}</div>`;
    const m = it.m, sai = m.direcao === 'saida', tk = WZ_TICK[m.status];
    return sep + `<div class="wz-msg ${sai ? 'sai' : 'entra'}${m.automatica ? ' auto' : ''}" data-id="${esc(m.id)}">
      ${sai ? `<span class="wz-autor">${m.automatica ? 'Resposta automática' : esc(wzNomeP(m.enviado_por))}</span>` : ''}
      ${m.midia_id ? wzMidiaHtml(m) : ''}${m.tipo === 'modelo' ? `<span class="wz-modelo">Modelo: ${esc(m.modelo_nome)}${(m.conteudo && m.conteudo.variaveis || []).length ? ' (' + m.conteudo.variaveis.map(esc).join(', ') + ')' : ''}</span>` : ''}
      ${m.tipo === 'interativo' && sai ? `<span class="wz-modelo">Opções: ${((m.conteudo || {}).lista || []).map(x => esc(x.title)).join(' · ')}</span>` : ''}
      ${m.tipo === 'reacao' ? `<span class="wz-reac">reagiu ${esc(m.texto || '')}</span>` : m.texto ? `<p>${esc(m.texto)}</p>` : ''}
      ${m.orcamento_id ? '<span class="wz-modelo">📄 PDF de orçamento</span>' : ''}
      <span class="wz-meta"><time>${wzHora(m.criado_em)}</time>${sai && tk ? ` <span class="wz-tick ${m.status}" title="${tk[1]}" aria-label="${tk[1]}">${tk[0]}</span>` : ''}</span>
      ${m.status === 'erro' ? `<span class="wz-erro">Não enviada: ${esc(m.erro_texto || 'erro')}${m.erro_codigo ? ' [' + esc(m.erro_codigo) + ']' : ''} ${wzPodeResponder(wzConv(m.conversa_id) || {}, u) ? `<button class="linkbtn" data-act="wz-reenviar" data-id="${esc(m.id)}">Tentar de novo</button>` : ''}</span>` : ''}
      ${m.status === 'enviando' && m.erro_texto ? `<span class="wz-erro leve">Nova tentativa em seguida: ${esc(m.erro_texto)}</span>` : ''}</div>`;
  }).join('');
}
function wzMidiaHtml(m) {
  const md = W.midias[m.midia_id];
  if (!md) return '';
  if (md.status === 'pendente') return '<span class="wz-arq">⏳ Baixando o arquivo…</span>';
  if (md.status === 'erro') return `<span class="wz-arq bad-t">Não foi possível baixar o arquivo${md.erro ? ': ' + esc(md.erro) : ''}.</span>`;
  return `<div class="wz-arq" data-midia="${esc(md.id)}" data-tipo="${esc(m.tipo)}"><button class="linkbtn" data-act="wz-arquivo" data-id="${esc(md.id)}">${m.tipo === 'documento' ? '📄 ' : m.tipo === 'audio' ? '🎤 ' : m.tipo === 'video' ? '🎬 ' : '📷 '}${esc(md.nome_arquivo || (m.tipo === 'documento' ? 'Documento' : m.tipo === 'audio' ? 'Áudio' : m.tipo === 'video' ? 'Vídeo' : 'Foto'))}</button></div>`;
}
function wzComporHtml(c, u) {
  if (!wzPodeResponder(c, u)) return `<p class="note wz-ro">Esta conversa está com ${esc(wzNomeP(c.responsavel_id))}.</p>`;
  const jan = wzJanela(c), r = W.rascunho[c.id] || '', nota = W.modo === 'nota';
  if (!W.ativo) return '<p class="note wz-ro">Módulo desligado: não é possível enviar.</p>';
  const apr = (W.modelos || []).filter(m => m.status === 'APPROVED');
  const mod = W.modeloSel && apr.find(m => m.id === W.modeloSel);
  const blocoModelo = `<div class="wz-modelos"><label class="field"><span>Modelo aprovado pela Meta</span><select data-chg="wz-modelo"><option value="">${apr.length ? 'Escolha o modelo' : 'Nenhum modelo aprovado: sincronize em Configurações'}</option>${apr.map(m => `<option value="${esc(m.id)}" ${mod && mod.id === m.id ? 'selected' : ''}>${esc(m.nome)} (${esc(m.idioma)})</option>`).join('')}</select></label>
      ${mod ? `<p class="note">${esc(((mod.componentes || []).find(x => x.type === 'BODY') || {}).text || '')}</p>${Array.from({ length: mod.variaveis }, (_, i) => `<label class="field"><span>Variável {{${i + 1}}}</span><input class="wz-var" data-i="${i}" value="${esc(i === 0 ? wzNomeCont(wzCont(c)) : i === 1 ? (eu() || {}).nome || '' : '')}"></label>`).join('')}
        <button class="btn" data-act="wz-enviar-modelo">Enviar modelo</button>` : ''}</div>`;
  if (!jan && !nota) return blocoModelo + `<div class="bar" style="margin:6px 0 0"><button class="linkbtn" data-act="wz-modo" data-v="nota">Escrever nota interna</button></div>`;
  return `<div class="wz-compor${nota ? ' nota' : ''}">
    <div class="wz-modo" role="group" aria-label="Tipo"><button class="chip${!nota ? ' on' : ''}" data-act="wz-modo" data-v="msg">Mensagem ao cliente</button><button class="chip${nota ? ' on' : ''}" data-act="wz-modo" data-v="nota">📝 Nota interna (só a equipe vê)</button></div>
    <textarea id="wzTexto" rows="3" maxlength="4000" placeholder="${nota ? 'Anotação para a equipe (o cliente não vê)' : 'Escreva a mensagem. Enter envia; Shift+Enter pula linha.'}" aria-label="${nota ? 'Nota interna' : 'Mensagem'}">${esc(r)}</textarea>
    <div class="bar wz-bar">${nota ? '' : `<button class="btn ghost sm" data-act="wz-respostas" aria-expanded="${!!W.verRespostas}">⚡ Respostas rápidas</button>
      <label class="btn ghost sm">📎 Anexar<input type="file" data-file="wz-anexo" accept="image/jpeg,image/png,audio/*,video/mp4,video/3gpp,application/pdf,.doc,.docx,.xls,.xlsx,.txt" hidden></label>
      <button class="btn ghost sm" data-act="wz-orc">📄 Orçamento</button>`}
      <span class="grow"></span><button class="btn" data-act="wz-enviar">${nota ? 'Salvar nota' : 'Enviar'}</button></div>
    ${W.verRespostas && !nota ? `<div class="wz-rr">${(W.respostas || []).length ? W.respostas.map(x => `<button class="wz-rr-i" data-act="wz-usar-resposta" data-id="${esc(x.id)}"><b>/${esc(x.atalho)}</b> ${esc(x.titulo)}<span class="note">${esc(wzVariaveis(x.texto, c))}</span></button>`).join('') : '<p class="note">Nenhuma resposta rápida. A administração cadastra em Configurações.</p>'}</div>` : ''}
    ${!nota ? `<details class="wz-mais"><summary>Enviar um modelo aprovado</summary>${blocoModelo}</details>` : ''}
  </div>`;
}
const wzSaud = () => { const h = new Date().getHours(); return h < 12 ? 'Bom dia' : h < 18 ? 'Boa tarde' : 'Boa noite'; };
function wzVariaveis(t, c) {
  const k = wzCont(c), nome = String(k.nome || k.nome_perfil || '').split(' ')[0], cap = s => s ? s.charAt(0).toUpperCase() + s.slice(1).toLowerCase() : '';
  return String(t || '').replace(/\{cliente\}/g, cap(nome) || 'cliente').replace(/\{atendente\}/g, cap(String((eu() || {}).nome || '').replace(/^ADMIN\s+/i, '').split(' ')[0])).replace(/\{empresa\}/g, 'JCN Gourmet').replace(/\{saudacao\}/g, wzSaud());
}
function wzPainelHtml(u) {
  const c = wzConv(W.aberta); if (!c) return '';
  const k = wzCont(c), p = W.painel || {}, pr = p.prospect, adm = wzAdmin(u), cand = p.candidatos || [];
  const minhasEtq = W.cetq[c.id] || [];
  const campo = (f, t, extra = '') => `<label class="field"><span>${t}</span><input data-wzc="${f}" value="${esc(k[f] || '')}" ${extra}></label>`;
  return `<h2>Cliente</h2>
    <div class="wz-cad">${campo('nome', 'Nome')}${campo('empresa', 'Empresa')}<div class="grid-uf">${campo('cidade', 'Cidade')}<label class="field"><span>UF</span><select data-wzc="uf"><option value=""></option>${UFS.map(x => `<option ${x === k.uf ? 'selected' : ''}>${x}</option>`).join('')}</select></label></div>${campo('email', 'E-mail', 'type="email"')}
      <button class="btn ghost sm" data-act="wz-salvar-contato">Salvar cadastro</button></div>
    <h3>Possível cliente</h3>
    ${pr ? `<div class="wz-pr"><b>${esc(pr.loja)}</b><span class="note">${esc(pr.cidade)}/${esc(pr.uf)} · ${esc(telFmt(pr.telefone))}${pr.comprador ? ' · ' + esc(pr.comprador) : ''}</span>${chipRes(pr.situacao)}
        <div class="bar">${prospectDe(pr.id) ? `<button class="linkbtn" data-act="abrir-prospect" data-id="${esc(pr.id)}">Ver ficha</button>` : ''}<button class="linkbtn" data-act="wz-desvincular">Desvincular</button></div></div>`
      : `${cand.length ? cand.map(x => `<p class="note">Telefone já cadastrado: <b>${esc(x.loja)}</b> (${esc(x.cidade)}/${esc(x.uf)}) <button class="linkbtn" data-act="wz-vincular" data-id="${esc(x.id)}">Vincular</button></p>`).join('')
        : '<p class="note">Este telefone não está nos Possíveis clientes.</p>'}
        <div class="bar"><button class="btn ghost sm" data-act="wz-cadastrar">Cadastrar como possível cliente</button><button class="btn ghost sm" data-act="wz-buscar-pr">Vincular a um cadastro</button></div>`}
    ${p.anterior ? `<p class="note">Responsável anterior: <b>${esc(p.anterior)}</b></p>` : ''}
    <h3>Etiquetas</h3><div class="wz-etqs">${(W.etqs || []).filter(e => e.ativo).map(e => `<label class="wz-etq-ck" style="--c:${esc(e.cor)}"><input type="checkbox" data-chg="wz-etiqueta" data-id="${esc(e.id)}" ${minhasEtq.includes(e.id) ? 'checked' : ''} ${wzPodeAgir(c, u) ? '' : 'disabled'}> ${esc(e.nome)}</label>`).join('') || '<span class="note">Nenhuma etiqueta.</span>'}</div>
    <h3>Orçamentos (${(p.orcamentos || []).length})</h3>
    ${(p.orcamentos || []).length ? `<ul class="wz-hist">${p.orcamentos.map(o => `<li><b>Nº ${esc(o.numero)}</b> · ${dataBR(diaDe(o.criado_em))} · ${o.total != null ? brl(o.total) : ''} ${chip((SIT_ORC[o.situacao] || [o.situacao, '']))}<span class="note">${esc(o.vendedor || '')}${o.wpp_enviado_em ? ` · enviado pelo WhatsApp em ${dtHora(o.wpp_enviado_em)} por ${esc(o.wpp_enviado_por || '')}` : ''}</span>
        ${orcDe(o.id) ? `<button class="linkbtn" data-act="wz-orc-enviar" data-id="${esc(o.id)}">Enviar PDF</button> <button class="linkbtn" data-act="oe-abrir" data-id="${esc(o.id)}">Abrir</button>` : ''}</li>`).join('')}</ul>` : '<p class="note">Nenhum orçamento.</p>'}
    <button class="btn ghost sm" data-act="wz-orc-novo">+ Novo orçamento com os dados do cliente</button>
    <h3>Ligações (${(p.ligacoes || []).length})</h3>
    ${(p.ligacoes || []).length ? `<ul class="wz-hist">${p.ligacoes.map(l => `<li>${dataBR(diaDe(l.feita_em))} · ${esc(l.vendedor || '')} ${chipRes(l.resultado)}<span class="note">${esc(l.tratativa)}</span></li>`).join('')}</ul>` : '<p class="note">Nenhuma ligação registrada.</p>'}`;
}
// depois de desenhar: rola a conversa para o fim e carrega as mídias (pela pasta privada, com o login)
function wzDepois() {
  const b = $('#wzCorpo'); if (b && !wzDepois.manter) b.scrollTop = b.scrollHeight;
  wzDepois.manter = false;
  $$('.wz-arq[data-midia]').forEach(el => wzMostrarMidia(el));
}
async function wzBlob(id) {
  if (W.blobs[id]) return W.blobs[id];
  const md = W.midias[id]; if (!md || !md.caminho) return null;
  const b = await SB.baixar('whatsapp', md.caminho); W.blobs[id] = { url: URL.createObjectURL(b), tipo: b.type || md.mime }; return W.blobs[id];
}
async function wzMostrarMidia(el) {
  const id = el.dataset.midia, t = el.dataset.tipo; if (el.dataset.ok || !['imagem', 'audio', 'video', 'figurinha'].includes(t)) return;
  el.dataset.ok = '1';
  try { const b = await wzBlob(id); if (!b) return;
    el.innerHTML = t === 'audio' ? `<audio controls preload="metadata" src="${b.url}"></audio>` : t === 'video' ? `<video controls preload="metadata" src="${b.url}"></video>`
      : `<button class="wz-img" data-act="wz-arquivo" data-id="${esc(id)}" aria-label="Abrir imagem"><img src="${b.url}" alt="Imagem recebida"></button>`;
  } catch (e) { el.dataset.ok = ''; }
}
// atualiza só as partes que mudaram (não apaga o que a pessoa está digitando)
function wzAtualizar() {
  if (ui.view !== 'whatsapp' || !W.pronto || !$('#app') || $('#app').hidden) return;
  const u = eu(); if (!u) return;
  if (W.aba === 'kanban') { const k = $('#wzKanban'); if (k) k.outerHTML = wzKanban(u); return; }
  if (W.aba !== 'conversas') return;
  const l = $('#wzLista'); if (l) l.innerHTML = wzListaHtml(u);
  $$('.wz-filtros .chip').forEach(b => { const n = $('.wz-n', b); if (n) n.textContent = wzConta(u, b.dataset.v); });
  const ch = $('#wzChat'), corpo = $('#wzCorpo');
  if (ch) {
    const perto = corpo ? corpo.scrollHeight - corpo.scrollTop - corpo.clientHeight < 80 : true, pos = corpo ? corpo.scrollTop : 0;
    const comp = $('#wzCompor'), foco = document.activeElement && comp && comp.contains(document.activeElement);
    const c = wzConv(W.aberta);
    if (foco && c) {            // a pessoa está escrevendo: troca só a conversa e o cabeçalho, deixa a caixa de texto
      const tmp = document.createElement('div'); tmp.innerHTML = wzChatHtml(u);
      ['.wz-cab', '#wzPres', '.wz-janela'].forEach(s => { const a = $(s, ch), b = $(s, tmp); if (a && b) a.replaceWith(b); });
      if (corpo) corpo.innerHTML = wzLinhaTempo(u);
    } else ch.innerHTML = wzChatHtml(u);
    const nc = $('#wzCorpo'); if (nc) nc.scrollTop = perto ? nc.scrollHeight : pos;
    $$('.wz-arq[data-midia]').forEach(el => wzMostrarMidia(el));
  }
  const p = $('#wzPainel'); if (p && !(document.activeElement && p.contains(document.activeElement) && document.activeElement.matches('input,select,textarea'))) p.innerHTML = wzPainelHtml(u);
}

/* ---------- kanban ---------- */
function wzKanban(u) {
  const vis = W.conversas.filter(c => !(c.status === 'resolvida' && ['novo', 'em_atendimento', 'aguardando_cliente'].includes(c.etapa)));
  return `<div class="wz-kanban" id="wzKanban">${WZ_ETAPAS.map(([e, t]) => { const l = vis.filter(c => c.etapa === e);
    return `<section class="wz-kcol" data-etapa="${e}" aria-label="${t}"><h3>${t} <span class="wz-n">${l.length}</span></h3>
      ${l.map(c => { const k = wzCont(c); return `<article class="wz-card" draggable="${wzPodeAgir(c, u)}" data-id="${esc(c.id)}" data-act="wz-abrir" tabindex="0">
        <b>${esc(wzNomeCont(k))}</b><span class="note">${esc(wzTel(k.telefone))}${k.cidade ? ' · ' + esc(k.cidade) + (k.uf ? '/' + esc(k.uf) : '') : ''}</span>
        <span class="note">${esc(c.responsavel_id ? wzNomeP(c.responsavel_id) : 'Sem responsável')} · ${wzHora(c.ultima_msg_em)}</span>
        ${c.nao_lidas ? `<span class="badge">${c.nao_lidas}</span>` : ''}${(W.cetq[c.id] || []).map(i => wzEtq(i)).filter(Boolean).map(x => `<span class="wz-etq" style="--c:${esc(x.cor)}">${esc(x.nome)}</span>`).join('')}</article>`; }).join('') || '<p class="note">—</p>'}</section>`; }).join('')}</div>
  <p class="note">Arraste o cartão para mudar a etapa; clique para abrir a conversa. "Fechado" marca o possível cliente como "Virou cliente" e "Perdido", como "Sem interesse".</p>`;
}

/* ---------- configurações (administração) ---------- */
function wzConfig(u) {
  if (!wzAdmin(u)) return '';
  const c = W.cfg, h = c.horario || {}, eq = wzEquipe(), tec = W.tec, url = String(CONFIG.url || '').replace(/\/+$/, '') + '/functions/v1/wpp-webhook';
  if (!tec && !W.tecPedido) { W.tecPedido = true; SB.rpc('wpp_status_tecnico').then(r => { W.tec = r; W.tecPedido = false; if (W.aba === 'config') renderApp(); }).catch(() => { W.tecPedido = false; }); }
  const sel = (k, t) => `<label class="field"><span>${t}</span><select id="wzc-${k}"><option value="">Ninguém</option>${eq.filter(p => p.papel === 'admin' || k === 'recepcao_perfil_id').map(p => `<option value="${esc(p.id)}" ${c[k] === p.id ? 'selected' : ''}>${esc(p.nome)}</option>`).join('')}</select></label>`;
  return `<div class="panel"><h2>Módulo ${c.ativo ? chip(['Ligado', 'ok']) : chip(['Desligado', 'warn'])}</h2>
    <p class="note">Desligado: as vendedoras não veem o menu, nada é enviado e as respostas automáticas param. O webhook continua guardando as mensagens que chegarem; o resto do sistema não é afetado.</p>
    <div class="bar"><button class="btn ${c.ativo ? 'danger' : 'ok'}" data-act="wz-ligar" data-v="${c.ativo ? '0' : '1'}" ${c.ativo ? 'data-confirm="Confirmar: desligar o WhatsApp"' : ''}>${c.ativo ? 'Desligar o módulo' : 'Ligar o módulo'}</button>
      <label class="check"><input type="checkbox" id="wzc-auto" ${c.auto_resposta ? 'checked' : ''}> Respostas automáticas (boas-vindas, opções e horário)</label></div></div>
  <div class="panel"><h2>Número e conexão com a Meta</h2>
    <p class="note">Número ligado: <b>${W.conta ? esc(W.conta.numero_exibicao || '—') : 'nenhum ainda'}</b>${W.conta ? ` · ${W.conta.teste ? 'número de teste' : 'número oficial'} · ID ${esc(W.conta.phone_number_id || '')}` : ''}</p>
    ${W.conta ? `<label class="check"><input type="checkbox" id="wzc-teste" ${W.conta.teste ? 'checked' : ''}> É o número de teste da Meta</label>` : ''}
    <p class="note">Endereço do webhook (copie para a Meta): <code>${esc(url)}</code> <button class="btn ghost sm" data-act="tg-copiar" data-t="${esc(url)}">Copiar</button></p>
    <div class="bar"><button class="btn ghost sm" data-act="wz-testar">Testar conexão com a Meta</button><button class="btn ghost sm" data-act="wz-sinc">Sincronizar modelos</button><button class="btn ghost sm" data-act="wz-reprocessar">Reprocessar avisos com erro</button><button class="btn ghost sm" data-act="wz-assinar">Ligar os avisos da conta ao webhook</button></div>
    <div class="bar"><input class="inp" style="width:9rem" id="wzPin" inputmode="numeric" maxlength="6" placeholder="PIN (6 números)" aria-label="PIN de 6 números"><button class="btn ghost sm" data-act="wz-registrar">Registrar o número na Cloud API</button>
      <span class="note">Só na ativação de um número novo (o fixo). O PIN vira a verificação em duas etapas do número.</span></div>
    ${tec ? `<ul class="wz-tec"><li>Relógio do banco (novas tentativas e alertas): ${tec.cron ? 'ligado' : '<b class="bad-t">desligado</b>'}</li><li>Último aviso recebido da Meta: ${tec.ultimo_evento ? dtHora(tec.ultimo_evento) : 'nenhum ainda'}</li>
      <li>Avisos pendentes: ${tec.eventos_pendentes}${tec.ultimo_erro_evento ? ` · último erro: ${esc(tec.ultimo_erro_evento)}` : ''}</li><li>Na fila de envio: ${tec.fila_envio} · mídias para baixar: ${tec.midias_pendentes}</li>
      ${tec.ultimo_erro_envio ? `<li>Último erro de envio: ${esc(tec.ultimo_erro_envio)}</li>` : ''}<li>Modelos aprovados: ${tec.modelos}${tec.modelos_em ? ' (sincronizados em ' + dtHora(tec.modelos_em) + ')' : ''}</li></ul>` : ''}
  </div>
  <div class="panel"><h2>Recepção e alerta</h2>
    <div class="grid3">${sel('recepcao_perfil_id', 'Quem recebe as conversas novas')}${sel('alerta_perfil_id', 'Quem é avisada se ninguém assumir')}
      <label class="field"><span>Avisar depois de (minutos)</span><input id="wzc-min" type="number" min="1" max="1440" value="${esc(c.alerta_minutos)}"></label></div>
    <h3>Horário comercial</h3><div class="wz-horas">${WZ_DIAS.map(([d, t]) => { const f = h[d]; return `<label class="check"><input type="checkbox" class="wzh-on" data-d="${d}" ${f ? 'checked' : ''}> ${t}</label>
      <input type="time" class="wzh-ini" data-d="${d}" value="${esc(f ? f[0] : '08:00')}" aria-label="${t}: abre"><input type="time" class="wzh-fim" data-d="${d}" value="${esc(f ? f[1] : '18:00')}" aria-label="${t}: fecha">`; }).join('')}</div>
    <h3>Mensagens automáticas</h3>
    <label class="field"><span>Boas-vindas (primeira mensagem)</span><textarea id="wzc-boas" rows="6">${esc(c.msg_boas_vindas)}</textarea></label>
    <label class="field"><span>Fora do horário (vai logo depois das boas-vindas, antes das opções)</span><textarea id="wzc-fora" rows="3">${esc(c.msg_fora_horario)}</textarea></label>
    <label class="field"><span>Texto acima das opções rápidas</span><input id="wzc-menu" maxlength="1000" value="${esc(c.msg_menu)}"></label>
    <h3>Opções rápidas</h3><p class="note">O cliente recebe as opções numa lista do WhatsApp. Ao escolher, recebe a resposta da opção (ou uma segunda lista, se a opção tiver segundo nível), e a conversa ganha a etiqueta e passa para o departamento indicados. No segundo nível, a conversa vai para a pessoa da sub-opção escolhida. Saudação e opções não se repetem se a pessoa já escolheu ou se alguém já assumiu a conversa.</p>
    <div id="wzOps">${wzOpsHtml(W.opsEd || c.opcoes || [])}</div>
    <div class="bar"><button class="btn" data-act="wz-salvar-config">Salvar</button></div></div>
  <div class="panel"><h2>Departamentos</h2><p class="note">A vendedora vê as conversas atribuídas a ela e as liberadas para o departamento dela (sem responsável). Administradores veem tudo.</p>
    <div class="tbl-wrap"><table class="tbl"><thead><tr><th>Pessoa</th>${W.deps.map(d => `<th>${esc(d.nome)}</th>`).join('')}</tr></thead><tbody>
      ${eq.map(p => `<tr><td><b>${esc(p.nome)}</b><div class="note">${esc(PAPEIS[p.papel] || '')}</div></td>${W.deps.map(d => `<td><input type="checkbox" class="wz-memb" data-dep="${esc(d.id)}" data-p="${esc(p.id)}" ${W.membros.some(m => m.departamento_id === d.id && m.perfil_id === p.id) ? 'checked' : ''} aria-label="${esc(p.nome)} em ${esc(d.nome)}"></td>`).join('')}</tr>`).join('')}</tbody></table></div>
    <div class="bar"><button class="btn sm" data-act="wz-salvar-membros">Salvar departamentos</button></div></div>
  <div class="panel"><h2>Respostas rápidas</h2><p class="note">Variáveis: <code>{cliente}</code> primeiro nome do cliente, <code>{atendente}</code> seu nome, <code>{empresa}</code> JCN Gourmet, <code>{saudacao}</code> bom dia/boa tarde/boa noite.</p>
    ${W.respostas.map(r => `<div class="wz-rr-ed" data-id="${esc(r.id)}"><input class="inp" data-rr="atalho" value="${esc(r.atalho)}" aria-label="Atalho"><input class="inp" data-rr="titulo" value="${esc(r.titulo)}" aria-label="Título"><textarea class="inp" data-rr="texto" rows="2" aria-label="Texto">${esc(r.texto)}</textarea>
      <button class="btn ghost sm" data-act="wz-rr-salvar" data-id="${esc(r.id)}">Salvar</button><button class="btn danger sm" data-act="wz-rr-apagar" data-id="${esc(r.id)}" data-confirm="Confirmar">Remover</button></div>`).join('')}
    <div class="wz-rr-ed" data-id=""><input class="inp" data-rr="atalho" placeholder="atalho (ex.: frete)" aria-label="Atalho novo"><input class="inp" data-rr="titulo" placeholder="Título" aria-label="Título novo"><textarea class="inp" data-rr="texto" rows="2" placeholder="Texto" aria-label="Texto novo"></textarea><button class="btn sm" data-act="wz-rr-salvar" data-id="">Adicionar</button></div></div>
  <div class="panel"><h2>Etiquetas</h2>
    ${W.etqs.map(e => `<div class="wz-etq-ed" data-id="${esc(e.id)}"><input class="inp" data-et="nome" value="${esc(e.nome)}" aria-label="Nome"><input type="color" data-et="cor" value="${esc(e.cor)}" aria-label="Cor"><label class="check"><input type="checkbox" data-et="ativo" ${e.ativo ? 'checked' : ''}> Ativa</label><button class="btn ghost sm" data-act="wz-et-salvar" data-id="${esc(e.id)}">Salvar</button></div>`).join('')}
    <div class="wz-etq-ed" data-id=""><input class="inp" data-et="nome" placeholder="Nova etiqueta" aria-label="Nova etiqueta"><input type="color" data-et="cor" value="#233B72" aria-label="Cor"><button class="btn sm" data-act="wz-et-salvar" data-id="">Adicionar</button></div></div>
  <div class="panel"><h2>Modelos aprovados (${W.modelos.filter(m => m.status === 'APPROVED').length})</h2><p class="note">Os modelos são criados e aprovados no Gerenciador do WhatsApp da Meta. Aqui só aparecem depois de "Sincronizar modelos".</p>
    ${W.modelos.length ? `<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Nome</th><th>Idioma</th><th>Categoria</th><th>Situação</th><th>Texto</th></tr></thead><tbody>${W.modelos.map(m => `<tr><td><b>${esc(m.nome)}</b></td><td>${esc(m.idioma)}</td><td>${esc(m.categoria || '')}</td><td>${chip([m.status === 'APPROVED' ? 'Aprovado' : m.status, m.status === 'APPROVED' ? 'ok' : m.status === 'REJECTED' ? 'bad' : 'warn'])}</td><td class="note">${esc(((m.componentes || []).find(x => x.type === 'BODY') || {}).text || '')}</td></tr>`).join('')}</tbody></table></div>` : '<p class="note">Nenhum modelo sincronizado.</p>'}</div>`;
}
function wzRelatorio(u) {
  if (!wzAdmin(u)) return '';
  const f = W.relF || (W.relF = { de: somaDias(hojeISO(), -6), ate: hojeISO() }), r = W.rel;
  if (!r && !W.relPedido) { W.relPedido = true; SB.rpc('wpp_relatorio', { p_de: f.de, p_ate: f.ate }).then(x => { W.rel = x; W.relPedido = false; if (W.aba === 'relatorio') renderApp(); }).catch(e => { W.relPedido = false; toast(msgErro(e)); }); }
  const n = (t, v) => `<div class="wz-num"><b>${v == null ? '—' : esc(v)}</b><span>${t}</span></div>`;
  return `<div class="panel"><div class="bar"><label class="field"><span>De</span><input type="date" id="wzrDe" value="${esc(f.de)}"></label><label class="field"><span>Até</span><input type="date" id="wzrAte" value="${esc(f.ate)}"></label><button class="btn sm" data-act="wz-rel">Atualizar</button></div></div>
  ${r ? `<div class="wz-nums">${n('Conversas abertas', r.conversas_abertas)}${n('Mensagens recebidas', r.recebidas)}${n('Mensagens enviadas', r.enviadas)}${n('Erros de envio', r.erros)}${n('Orçamentos pelo WhatsApp', r.orcamentos)}${n('Minutos até assumir (média)', r.minutos_para_assumir)}${n('Alertas sem assumir', r.alertas)}</div>
    <div class="panel"><h2>Por atendente</h2>${r.por_atendente.length ? `<table class="tbl"><thead><tr><th>Atendente</th><th class="num">Mensagens</th><th class="num">Conversas</th></tr></thead><tbody>${r.por_atendente.map(x => `<tr><td>${esc(x.nome || '—')}</td><td class="num">${x.enviadas}</td><td class="num">${x.conversas}</td></tr>`).join('')}</tbody></table>` : '<p class="note">Nada no período.</p>'}</div>
    <div class="panel"><h2>Kanban hoje</h2><p>${WZ_ETAPAS.map(([k, t]) => `${t}: <b>${(r.por_etapa || {})[k] || 0}</b>`).join(' · ')}</p>
      <p class="note">Avisos do webhook pendentes: ${r.eventos_pendentes}${r.eventos_com_erro ? ` (${r.eventos_com_erro} com erro)` : ''}</p></div>` : '<p class="note">Carregando…</p>'}`;
}

/* ---------- opções rápidas da primeira mensagem (Configurações) ---------- */
function wzOpsHtml(ops) {
  const deps = (W.deps || []).filter(d => d.ativo);
  return `<datalist id="wzEtqLista">${(W.etqs || []).filter(e => e.ativo).map(e => `<option value="${esc(e.nome)}">`).join('')}</datalist>
    ${ops.map((o, i) => `<fieldset class="wz-op" data-id="${esc(o.id || '')}"><legend>Opção ${i + 1}</legend>
      <div class="wz-op-g"><label class="field"><span>Título na lista (até 24 letras)</span><input class="wzo-titulo" maxlength="24" value="${esc(o.titulo || '')}"></label>
        <label class="field"><span>Descrição (até 72 letras)</span><input class="wzo-desc" maxlength="72" value="${esc(o.descricao || '')}"></label></div>
      <label class="field"><span>Resposta automática ao escolher${(o.subopcoes || []).length ? ' (não usada: esta opção tem segundo nível)' : ''}</span><textarea class="wzo-resp" rows="4" maxlength="2000">${esc(o.resposta || '')}</textarea></label>
      <div class="wz-op-g"><label class="field"><span>Departamento</span><select class="wzo-dep"><option value="">Não muda</option>${deps.map(d => `<option value="${esc(d.chave)}" ${o.departamento === d.chave ? 'selected' : ''}>${esc(d.nome)}</option>`).join('')}</select></label>
        <label class="field"><span>Etiqueta</span><input class="wzo-etq" maxlength="40" list="wzEtqLista" value="${esc(o.etiqueta || '')}" placeholder="Sem etiqueta"></label></div>
      ${wzSubsHtml(o.subopcoes || [], o.sub_texto || '', i)}
      <div class="bar"><button class="btn ghost sm" data-act="wz-op-mover" data-i="${i}" ${i ? '' : 'disabled'}>↑ Subir</button><button class="btn danger sm" data-act="wz-op-tirar" data-i="${i}">Remover opção</button></div></fieldset>`).join('')}
    ${ops.length < 10 ? '<button class="btn ghost sm" data-act="wz-op-add">＋ Adicionar opção</button>' : ''}`;
}
// segundo nível: com sub-opções, o cliente recebe uma segunda lista e a conversa vai para a pessoa da sub-opção escolhida
function wzSubsHtml(subs, texto, i) {
  const eq = wzEquipe();
  return `<div class="wz-subs"><h4>Segundo nível${subs.length ? ` (${subs.length})` : ''}</h4>
    <p class="note">Com sub-opções, em vez da resposta acima o cliente recebe uma segunda lista. Ao escolher, recebe a resposta da sub-opção e a conversa é atribuída à pessoa indicada. Sem sub-opções, vale a resposta acima.</p>
    ${subs.length ? `<label class="field"><span>Texto da segunda lista</span><input class="wzs-texto" maxlength="1000" value="${esc(texto)}"></label>` : ''}
    ${subs.map((x, j) => `<fieldset class="wz-sub" data-id="${esc(x.id || '')}"><legend>Sub-opção ${j + 1}</legend>
      <div class="wz-op-g"><label class="field"><span>Título na lista (até 24 letras)</span><input class="wzs-titulo" maxlength="24" value="${esc(x.titulo || '')}"></label>
        <label class="field"><span>Descrição (até 72 letras)</span><input class="wzs-desc" maxlength="72" value="${esc(x.descricao || '')}"></label></div>
      <label class="field"><span>Resposta automática ao escolher</span><textarea class="wzs-resp" rows="3" maxlength="2000">${esc(x.resposta || '')}</textarea></label>
      <label class="field"><span>Quem recebe a conversa</span><select class="wzs-quem"><option value="">Continua com quem recebe as conversas novas</option>${eq.map(p => `<option value="${esc(p.id)}" ${x.responsavel === p.id ? 'selected' : ''}>${esc(p.nome)}</option>`).join('')}</select></label>
      <div class="bar"><button class="btn ghost sm" data-act="wz-sub-mover" data-i="${i}" data-j="${j}" ${j ? '' : 'disabled'}>↑ Subir</button><button class="btn danger sm" data-act="wz-sub-tirar" data-i="${i}" data-j="${j}">Remover sub-opção</button></div></fieldset>`).join('')}
    ${subs.length < 10 ? `<button class="btn ghost sm" data-act="wz-sub-add" data-i="${i}">＋ Adicionar sub-opção</button>` : ''}</div>`;
}
const wzLerOps = () => $$('#wzOps > .wz-op').map(f => ({ id: f.dataset.id, titulo: f.querySelector('.wzo-titulo').value.trim(), descricao: f.querySelector('.wzo-desc').value.trim(),
  resposta: f.querySelector('.wzo-resp').value, departamento: f.querySelector('.wzo-dep').value, etiqueta: f.querySelector('.wzo-etq').value.trim(),
  sub_texto: (f.querySelector('.wzs-texto') || {}).value || '',
  subopcoes: [...f.querySelectorAll('.wz-sub')].map(g => ({ id: g.dataset.id, titulo: g.querySelector('.wzs-titulo').value.trim(), descricao: g.querySelector('.wzs-desc').value.trim(),
    resposta: g.querySelector('.wzs-resp').value, responsavel: g.querySelector('.wzs-quem').value })) }));
const wzOpsRedesenhar = ops => { W.opsEd = ops; $('#wzOps').innerHTML = wzOpsHtml(ops); };

/* ---------- gavetas: transferir, orçamento, vincular cadastro ---------- */
function wzDrawer(dr, u) {
  if (dr.tipo === 'wz-iniciar') {
    const apr = (W.modelos || []).filter(m => m.status === 'APPROVED'), mod = apr.find(m => m.id === dr.modelo);
    return `<h2 class="dt">Iniciar conversa com modelo</h2><p>Manda um modelo aprovado pela Meta para o número informado e abre a conversa com você. Use para o primeiro contato ou quando o cliente não escreve há mais de 24 horas. Com o número de teste da Meta, o celular precisa estar na lista de destinatários de teste.</p>
    <div class="rows"><label class="field"><span>WhatsApp do cliente (com DDD) *</span><input id="wzInTel" inputmode="tel" placeholder="17 99999-9999" value="${esc(dr.tel || '')}"></label>
      <label class="field"><span>Modelo aprovado *</span><select id="wzInMod" data-chg="wz-in-modelo"><option value="">${apr.length ? 'Escolha o modelo' : 'Nenhum modelo aprovado: sincronize em Configurações'}</option>${apr.map(m => `<option value="${esc(m.id)}" ${mod && mod.id === m.id ? 'selected' : ''}>${esc(m.nome)} (${esc(m.idioma)})</option>`).join('')}</select></label>
      ${mod ? `<p class="note">${esc(((mod.componentes || []).find(x => x.type === 'BODY') || {}).text || '')}</p>${Array.from({ length: mod.variaveis }, (_, i) => `<label class="field"><span>Variável {{${i + 1}}} *</span><input class="wz-in-var" data-i="${i}" value="${esc((dr.vars || [])[i] || '')}"></label>`).join('')}` : ''}</div>
    <p class="err" role="alert" id="wzInErro" hidden></p>
    <div class="foot"><button class="btn" data-act="wz-iniciar-ok">Enviar modelo e abrir conversa</button><button class="btn ghost" data-act="fechar">Cancelar</button></div>`;
  }
  const c = wzConv(W.aberta); if (!c) return '';
  const k = wzCont(c);
  if (dr.tipo === 'wz-transferir') {
    const eq = wzEquipe().filter(p => p.id !== c.responsavel_id);
    return `<h2 class="dt">Transferir conversa</h2><p>${esc(wzNomeCont(k))} · ${esc(wzTel(k.telefone))}. A pessoa passa a ver e responder pelo login dela, com todo o histórico. O cliente continua no mesmo número.</p>
    <div class="rows"><label class="field"><span>Para quem</span><select id="wzTrPara"><option value="">Só para o departamento (sem responsável)</option>${eq.map(p => `<option value="${esc(p.id)}" ${dr.para === p.id ? 'selected' : ''}>${esc(p.nome)}${p.papel === 'admin' ? ' (administração)' : ''}</option>`).join('')}</select></label>
      <label class="field"><span>Departamento</span><select id="wzTrDep"><option value="">Automático (o da pessoa)</option>${W.deps.filter(d => d.ativo).map(d => `<option value="${esc(d.id)}">${esc(d.nome)}</option>`).join('')}</select></label>
      <label class="field"><span>Motivo / recado para quem recebe (opcional)</span><textarea id="wzTrMot" rows="3" maxlength="500"></textarea></label>
      ${wzJanela(c) && W.ativo ? `<label class="check"><input type="checkbox" id="wzTrAvisar" checked> Avisar o cliente pelo WhatsApp que outra pessoa vai continuar o atendimento</label>` : ''}</div>
    <p class="err" role="alert" id="wzTrErro" hidden></p>
    <div class="foot"><button class="btn" data-act="wz-transferir-ok">Transferir</button><button class="btn ghost" data-act="fechar">Cancelar</button></div>`;
  }
  if (dr.tipo === 'wz-orc') {
    const pid = k.prospect_id, forms = [soDig(k.telefone).slice(2), soDig(k.telefone).slice(2).replace(/^(\d\d)9/, '$1')];
    const l = orcs().filter(o => (pid && o.prospect_id === pid) || o.wpp_conversa_id === c.id || forms.includes(soDig(o.cliente_telefone || ''))).filter(o => podeOrc(o, u) || wzAdmin(u));
    return `<h2 class="dt">Orçamento pelo WhatsApp</h2><p>Envie o PDF de um orçamento deste cliente, ou monte um novo com os dados dele já preenchidos.</p>
    ${l.length ? `<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Nº</th><th>Data</th><th class="num">Total</th><th>Situação</th><th></th></tr></thead><tbody>${l.map(o => `<tr><td><b>${esc(o.numero)}</b></td><td>${dataBR(diaDe(o.criado_em))}</td><td class="num">${brl(totalOrc(o))}</td><td>${chipOrc(o.situacao)}${o.wpp_enviado_em ? `<div class="note">enviado ${dtHora(o.wpp_enviado_em)}</div>` : ''}</td>
      <td><button class="btn sm" data-act="wz-orc-enviar" data-id="${esc(o.id)}">Enviar PDF</button></td></tr>`).join('')}</tbody></table></div>` : '<p class="note">Nenhum orçamento seu para este cliente ainda.</p>'}
    <div class="foot"><button class="btn" data-act="wz-orc-novo">Novo orçamento</button><button class="btn ghost" data-act="fechar">Fechar</button></div>`;
  }
  if (dr.tipo === 'wz-cadastrar') {
    return `<h2 class="dt">Cadastrar como possível cliente</h2><p>Telefone: <b>${esc(wzTel(k.telefone))}</b>. Se o telefone já estiver cadastrado, a conversa é ligada ao cadastro existente (sem duplicar).</p>
    <div class="rows"><label class="field"><span>Loja / cliente *</span><input id="wzPrLoja" value="${esc(k.empresa || k.nome || k.nome_perfil || '')}"></label><label class="field"><span>Comprador</span><input id="wzPrComp" value="${esc(k.nome || k.nome_perfil || '')}"></label>
      <div class="grid-uf"><label class="field"><span>Cidade *</span><input id="wzPrCid" value="${esc(k.cidade || '')}"></label><label class="field"><span>UF *</span><select id="wzPrUf">${UFS.map(x => `<option ${x === (k.uf || 'SP') ? 'selected' : ''}>${x}</option>`).join('')}</select></label></div>
      <label class="field"><span>E-mail</span><input id="wzPrEmail" type="email" value="${esc(k.email || '')}"></label></div>
    <div class="foot"><button class="btn" data-act="wz-cadastrar-ok">Cadastrar</button><button class="btn ghost" data-act="fechar">Cancelar</button></div>`;
  }
  if (dr.tipo === 'wz-buscar-pr') {
    const q = (dr.q || '').trim().toLowerCase(), l = q.length >= 2 ? crm().prospects.filter(p => [p.loja, p.cidade, p.comprador, p.telefone].join(' ').toLowerCase().includes(q)).slice(0, 30) : [];
    return `<h2 class="dt">Vincular a um possível cliente</h2><input class="inp" id="wzPrBusca" type="search" placeholder="Nome da loja, cidade ou telefone" value="${esc(dr.q || '')}" aria-label="Buscar possível cliente">
    <ul class="wz-hist" id="wzPrRes">${l.map(p => `<li><b>${esc(p.loja)}</b> · ${esc(p.cidade)}/${esc(p.uf)} · ${esc(telFmt(p.telefone))} <button class="linkbtn" data-act="wz-vincular" data-id="${esc(p.id)}">Vincular</button></li>`).join('') || (q.length >= 2 ? '<li class="note">Nada encontrado.</li>' : '')}</ul>
    <div class="foot"><button class="btn ghost" data-act="fechar">Fechar</button></div>`;
  }
  return '';
}

/* ---------- ações ---------- */
async function wzRpc(fn, args, ok) {
  try { const r = await SB.rpc(fn, args); if (ok) toast(ok); await wzCarregarConversas(); await wzCarregarAberta(); wzAtualizar(); return r; }
  catch (e) { toast(msgErro(e)); return undefined; }
}
async function wzEnviar(p) {
  const c = wzConv(W.aberta); if (!c) return false;
  try { await SB.rpc('wpp_preparar_envio', { p_conversa: c.id, p }); }
  catch (e) { toast(msgErro(e)); return false; }
  await wzCarregarAberta(); await wzCarregarConversas(); wzAtualizar(); wzTrabalhar();
  return true;
}
async function wzSubirEEnviar(blob, nome, mime, extra = {}) {
  const c = wzConv(W.aberta); if (!c) return false;
  if (blob.size > 50 * 1048576) { toast('O arquivo passa de 50 MB.'); return false; }
  const cam = `${c.id}/saida/${Date.now().toString(36)}-${nomeSeguro(nome)}`;
  try { await SB.enviar('whatsapp', cam, blob, mime); } catch (e) { toast(msgErro(e)); return false; }
  const tipo = /^image\/(jpeg|png)$/.test(mime) ? 'imagem' : /^audio\//.test(mime) ? 'audio' : /^video\/(mp4|3gpp)$/.test(mime) ? 'video' : 'documento';
  return wzEnviar({ tipo, caminho: cam, nome_arquivo: nome, mime, tamanho: blob.size, ...extra });
}
Object.assign(acts, {
  'wz-aba': e => { W.aba = e.dataset.v; if (W.aba === 'relatorio') W.rel = null; if (W.aba === 'config') W.tec = null; renderApp(); },
  'wz-som': () => { W.som = !W.som; try { localStorage.setItem(WZ_SOM, W.som ? '1' : '0'); } catch (e) { } if (W.som) wzAvisar('Som ligado'); renderApp(); },
  'wz-filtro': e => { W.filtro.st = e.dataset.v; wzAtualizar(); $$('.wz-filtros .chip').forEach(b => b.classList.toggle('on', b.dataset.v === W.filtro.st)); },
  'wz-abrir': async e => {
    const id = e.dataset.id; if (W.aberta && W.aberta !== id) SB.rpc('wpp_sai_da_conversa', { p_conversa: W.aberta }).catch(() => { });
    W.aberta = id; W.msgs = []; W.notas = []; W.painel = null; W.presenca = []; W.verRespostas = false; W.modeloSel = null; W.modo = 'msg';
    if (W.aba !== 'conversas') W.aba = 'conversas';
    renderApp();
    try { await wzCarregarAberta(); } catch (err) { toast(msgErro(err)); }
    renderApp(); wzPresenca();
    const c = wzConv(id), u = eu(); if (c && c.nao_lidas && (c.responsavel_id === u.id || !c.responsavel_id)) { SB.rpc('wpp_marcar_lida', { p_conversa: id }).then(() => { c.nao_lidas = 0; wzAtualizar(); wzOlhar(); }).catch(() => { }); }
  },
  'wz-fechar': () => { if (W.aberta) SB.rpc('wpp_sai_da_conversa', { p_conversa: W.aberta }).catch(() => { }); W.aberta = null; renderApp(); },
  'wz-assumir': () => wzRpc('wpp_assumir', { p_conversa: W.aberta }, 'Conversa assumida.'),
  'wz-status': e => wzRpc('wpp_mudar_status', { p_conversa: W.aberta, p_status: e.dataset.v }, { resolvida: 'Conversa resolvida.', em_atendimento: 'Conversa reaberta.', aguardando_cliente: 'Aguardando o cliente.' }[e.dataset.v]),
  'wz-transferir': e => { ui.drawer = { tipo: 'wz-transferir', para: e.dataset.para || '' }; renderDrawer(); },
  'wz-iniciar': () => { ui.drawer = { tipo: 'wz-iniciar', tel: '', modelo: '', vars: [] }; renderDrawer(); const i = $('#wzInTel'); if (i) i.focus(); },
  'wz-iniciar-ok': async e => {
    const erro = t => { const x = $('#wzInErro'); x.textContent = t; x.hidden = false; };
    const tel = $('#wzInTel').value.trim(), m = (W.modelos || []).find(x => x.id === $('#wzInMod').value), vars = $$('.wz-in-var').map(i => i.value.trim());
    if (soDig(tel).length < 10) return erro('Informe o WhatsApp com DDD.');
    if (!m) return erro('Escolha o modelo aprovado.');
    if (vars.some(v => !v)) return erro('Preencha todas as variáveis do modelo.');
    e.disabled = true;
    try {
      const id = await SB.rpc('wpp_iniciar_conversa', { p_telefone: tel, p_modelo: m.nome, p_idioma: m.idioma, p_variaveis: vars });
      fecharDrawer(); toast('Modelo na fila de envio. Acompanhe o status na conversa.');
      W.aberta = id; W.msgs = []; W.notas = []; W.painel = null; W.modeloSel = null; W.modo = 'msg'; W.aba = 'conversas'; W.filtro.st = 'todas';
      await wzCarregarConversas(); await wzCarregarAberta(); renderApp(); wzPresenca(); wzTrabalhar();
    } catch (err) { e.disabled = false; erro(msgErro(err)); }
  },
  'wz-transferir-ok': async () => {
    const para = $('#wzTrPara').value || null, dep = $('#wzTrDep').value || null, mot = $('#wzTrMot').value, avisar = $('#wzTrAvisar') && $('#wzTrAvisar').checked, c = wzConv(W.aberta);
    if (!para && !dep) { const x = $('#wzTrErro'); x.textContent = 'Escolha a pessoa ou o departamento.'; x.hidden = false; return; }
    if (avisar && para) { const nome = String(wzNomeP(para)).replace(/^ADMIN\s+/i, '').split(' ')[0]; await wzEnviar({ tipo: 'texto', texto: wzVariaveis(`{cliente}, vou passar seu atendimento para ${nome.charAt(0) + nome.slice(1).toLowerCase()}, que continua com você por aqui mesmo, neste número. Um instante! 😊`, c) }); }
    const r = await wzRpc('wpp_transferir', { p_conversa: W.aberta, p_perfil: para, p_departamento: dep, p_motivo: mot }, 'Conversa transferida.');
    if (r !== undefined) { fecharDrawer(); if (!wzAdmin(eu())) { W.aberta = null; renderApp(); } }
  },
  'wz-modo': e => { W.modo = e.dataset.v; const c = wzConv(W.aberta); $('#wzCompor').innerHTML = wzComporHtml(c, eu()); const t = $('#wzTexto'); if (t) t.focus(); },
  'wz-respostas': () => { W.verRespostas = !W.verRespostas; $('#wzCompor').innerHTML = wzComporHtml(wzConv(W.aberta), eu()); },
  'wz-usar-resposta': e => { const r = W.respostas.find(x => x.id === e.dataset.id), c = wzConv(W.aberta); if (!r || !c) return; W.rascunho[c.id] = wzVariaveis(r.texto, c); W.verRespostas = false; $('#wzCompor').innerHTML = wzComporHtml(c, eu()); const t = $('#wzTexto'); if (t) { t.focus(); t.setSelectionRange(t.value.length, t.value.length); } },
  'wz-enviar': async () => {
    const c = wzConv(W.aberta), t = $('#wzTexto'); if (!c || !t || ui.ocupado) return;
    const txt = t.value.trim(); if (!txt) return toast(W.modo === 'nota' ? 'Escreva a nota.' : 'Escreva a mensagem.');
    ui.ocupado = true;
    try {
      if (W.modo === 'nota') { const r = await wzRpc('wpp_anotar', { p_conversa: c.id, p_texto: txt }, 'Nota salva (só a equipe vê).'); if (r !== undefined) { W.rascunho[c.id] = ''; W.modo = 'msg'; $('#wzCompor').innerHTML = wzComporHtml(c, eu()); } }
      else if (await wzEnviar({ tipo: 'texto', texto: txt })) { W.rascunho[c.id] = ''; const x = $('#wzTexto'); if (x) { x.value = ''; x.focus(); } }
    } finally { ui.ocupado = false; }
  },
  'wz-enviar-modelo': async () => {
    const m = (W.modelos || []).find(x => x.id === W.modeloSel); if (!m) return toast('Escolha o modelo.');
    const vars = $$('.wz-var').map(i => i.value.trim()); if (vars.some(v => !v)) return toast('Preencha todas as variáveis do modelo.');
    if (await wzEnviar({ tipo: 'modelo', modelo: m.nome, idioma: m.idioma, variaveis: vars })) { W.modeloSel = null; toast('Modelo enviado.'); }
  },
  'wz-reenviar': e => wzRpc('wpp_reenviar', { p_mensagem: e.dataset.id }, 'Mensagem de novo na fila.').then(wzTrabalhar),
  'wz-arquivo': async e => {
    try { const b = await wzBlob(e.dataset.id), md = W.midias[e.dataset.id]; if (!b) return;
      if (/^image\//.test(b.tipo)) { const v = document.createElement('div'); v.className = 'viewer'; v.innerHTML = `<img src="${b.url}" alt=""><button class="x" aria-label="Fechar">×</button>`; v.onclick = () => v.remove(); document.body.appendChild(v); }
      else { const a = document.createElement('a'); a.href = b.url; a.download = md.nome_arquivo || 'arquivo'; document.body.appendChild(a); a.click(); a.remove(); } }
    catch (err) { toast(msgErro(err)); }
  },
  'wz-salvar-contato': () => { const p = {}; $$('[data-wzc]').forEach(i => { p[i.dataset.wzc] = i.value; }); return wzRpc('wpp_salvar_contato', { p_conversa: W.aberta, p }, 'Cadastro salvo.'); },
  'wz-vincular': async e => { const r = await wzRpc('wpp_vincular_prospect', { p_conversa: W.aberta, p_prospect: e.dataset.id }, 'Conversa ligada ao possível cliente.'); if (r !== undefined) fecharDrawer(); },
  'wz-desvincular': () => wzRpc('wpp_vincular_prospect', { p_conversa: W.aberta, p_prospect: null }, 'Vínculo removido.'),
  'wz-cadastrar': () => { ui.drawer = { tipo: 'wz-cadastrar' }; renderDrawer(); },
  'wz-cadastrar-ok': async () => {
    const p = { loja: $('#wzPrLoja').value, comprador: $('#wzPrComp').value, cidade: $('#wzPrCid').value, uf: $('#wzPrUf').value, email: $('#wzPrEmail').value };
    const r = await wzRpc('wpp_cadastrar_prospect', { p_conversa: W.aberta, p }, 'Possível cliente cadastrado e ligado à conversa.');
    if (r !== undefined) { fecharDrawer(); try { await carregarCRM(); } catch (e) { } }
  },
  'wz-buscar-pr': () => { ui.drawer = { tipo: 'wz-buscar-pr', q: '' }; renderDrawer(); const i = $('#wzPrBusca'); if (i) i.focus(); },
  'wz-orc': () => { ui.drawer = { tipo: 'wz-orc' }; renderDrawer(); },
  'wz-orc-novo': () => {
    const c = wzConv(W.aberta), k = wzCont(c); if (!c) return;
    const d = novoOrcEd(k.prospect_id && prospectDe(k.prospect_id) ? k.prospect_id : '');
    if (!d.prospect_id) d.cliente = { ...d.cliente, nome: k.empresa || k.nome || k.nome_perfil || '', contato: k.nome || k.nome_perfil || '', telefone: wzTel(k.telefone), email: k.email || '', cidade: k.cidade ? k.cidade + (k.uf ? '/' + k.uf : '') : '' };
    d.wpp = c.id; ui.orcEd = d; ui.view = 'orcamentos'; fecharDrawer(); renderApp(); scrollTo(0, 0);
  },
  'wz-orc-enviar': async e => {
    const o = orcDe(e.dataset.id); if (!o || ui.ocupado) return; ui.ocupado = true;
    try { toast('Gerando o PDF…'); const b = await pdfOrcamento(o);
      if (await wzSubirEEnviar(b, nomePdfOrc(o), 'application/pdf', { orcamento_id: o.id, texto: `Orçamento nº ${o.numero} da JCN Gourmet` })) { fecharDrawer(); toast('PDF do orçamento enviado.'); } }
    catch (err) { toast(msgErro(err)); } finally { ui.ocupado = false; }
  },
  // dentro do editor de orçamento aberto pelo WhatsApp
  'wz-orc-voltar': () => { const id = ui.orcEd && ui.orcEd.wpp; ui.orcEd = null; ui.view = 'whatsapp'; W.aba = 'conversas'; if (id) W.aberta = id; renderApp(); wzCarregarAberta().then(wzAtualizar).catch(() => { }); },
  'wz-orc-enviar-ed': async () => {
    if (ui.ocupado) return; const d = ui.orcEd, conv = d && d.wpp; if (!conv) return;
    ui.ocupado = true; let o;
    try { o = await salvarOrcEd(true); } finally { ui.ocupado = false; }
    if (!o) return;
    W.aberta = conv; ui.view = 'whatsapp'; ui.orcEd = null; W.aba = 'conversas'; renderApp();
    await acts['wz-orc-enviar']({ dataset: { id: o.id } });
  },
  // configurações
  'wz-ligar': e => wzSalvarCfg({ ativo: e.dataset.v === '1' }, e.dataset.v === '1' ? 'Módulo ligado.' : 'Módulo desligado.'),
  'wz-salvar-config': () => {
    const horario = {}; $$('.wzh-on').forEach(x => { if (x.checked) horario[x.dataset.d] = [$(`.wzh-ini[data-d="${x.dataset.d}"]`).value || '08:00', $(`.wzh-fim[data-d="${x.dataset.d}"]`).value || '18:00']; });
    const p = { auto_resposta: $('#wzc-auto').checked, recepcao_perfil_id: $('#wzc-recepcao_perfil_id').value, alerta_perfil_id: $('#wzc-alerta_perfil_id').value, alerta_minutos: +$('#wzc-min').value || 10,
      horario, msg_boas_vindas: $('#wzc-boas').value, msg_menu: $('#wzc-menu').value, msg_fora_horario: $('#wzc-fora').value, opcoes: wzLerOps() };
    if (p.opcoes.some(o => !o.titulo)) return toast('Cada opção precisa de um título.');
    if (p.opcoes.some(o => o.subopcoes.some(x => !x.titulo))) return toast('Cada sub-opção precisa de um título.');
    if ($('#wzc-teste')) p.conta = { teste: $('#wzc-teste').checked };
    return wzSalvarCfg(p, 'Configurações salvas.');
  },
  'wz-op-add': () => wzOpsRedesenhar([...wzLerOps(), { id: '', titulo: '', descricao: '', resposta: '', departamento: '', etiqueta: '', sub_texto: '', subopcoes: [] }]),
  'wz-sub-add': e => { const l = wzLerOps(), o = l[+e.dataset.i]; if (!o.subopcoes.length && !o.sub_texto) o.sub_texto = 'Escolha uma opção:'; o.subopcoes.push({ id: '', titulo: '', descricao: '', resposta: '', responsavel: '' }); wzOpsRedesenhar(l); },
  'wz-sub-tirar': e => { const l = wzLerOps(); l[+e.dataset.i].subopcoes.splice(+e.dataset.j, 1); wzOpsRedesenhar(l); },
  'wz-sub-mover': e => { const l = wzLerOps(), a = l[+e.dataset.i].subopcoes, j = +e.dataset.j; if (j > 0) { [a[j - 1], a[j]] = [a[j], a[j - 1]]; wzOpsRedesenhar(l); } },
  'wz-op-tirar': e => { const l = wzLerOps(); l.splice(+e.dataset.i, 1); wzOpsRedesenhar(l); },
  'wz-op-mover': e => { const l = wzLerOps(), i = +e.dataset.i; if (i > 0) { [l[i - 1], l[i]] = [l[i], l[i - 1]]; wzOpsRedesenhar(l); } },
  'wz-salvar-membros': async () => {
    try { for (const d of W.deps) await SB.rpc('wpp_salvar_membros', { p_departamento: d.id, p_perfis: $$(`.wz-memb[data-dep="${d.id}"]:checked`).map(x => x.dataset.p) }); toast('Departamentos salvos.'); await wzCarregarBase(); renderApp(); }
    catch (e) { toast(msgErro(e)); }
  },
  'wz-rr-salvar': async e => { const b = e.closest('.wz-rr-ed'), p = {}; $$('[data-rr]', b).forEach(i => { p[i.dataset.rr] = i.value; });
    if (!/^[a-z0-9_-]{2,30}$/.test(String(p.atalho).trim().toLowerCase())) return toast('Atalho: só letras minúsculas, números, - ou _ (2 a 30).');
    if (!String(p.titulo).trim() || !String(p.texto).trim()) return toast('Preencha o título e o texto.');
    try { await SB.rpc('wpp_salvar_resposta', { p_id: e.dataset.id || null, p, p_apagar: false }); toast('Resposta rápida salva.'); await wzCarregarBase(); renderApp(); } catch (err) { toast(msgErro(err)); } },
  'wz-rr-apagar': async e => { try { await SB.rpc('wpp_salvar_resposta', { p_id: e.dataset.id, p: {}, p_apagar: true }); await wzCarregarBase(); renderApp(); } catch (err) { toast(msgErro(err)); } },
  'wz-et-salvar': async e => { const b = e.closest('.wz-etq-ed'), g = k => $(`[data-et=${k}]`, b);
    if (!g('nome').value.trim()) return toast('Dê um nome para a etiqueta.');
    try { await SB.rpc('wpp_salvar_etiqueta', { p_id: e.dataset.id || null, p_nome: g('nome').value, p_cor: g('cor').value, p_ativo: g('ativo') ? g('ativo').checked : true }); toast('Etiqueta salva.'); await wzCarregarBase(); renderApp(); } catch (err) { toast(msgErro(err)); } },
  'wz-testar': async () => { try { toast('Conferindo com a Meta…'); const r = await SB.funcao('wpp-api', { acao: 'testar' }); toast(`Conexão ok: ${r.numero} (${r.nome}), qualidade ${r.qualidade || '—'}.`); W.tec = null; await wzCarregarBase(); renderApp(); } catch (e) { toast(msgErro(e)); } },
  'wz-sinc': async () => { try { toast('Buscando os modelos na Meta…'); const r = await SB.funcao('wpp-api', { acao: 'sincronizar_modelos' }); toast(`${r.modelos} modelos sincronizados.`); W.tec = null; await wzCarregarBase(); renderApp(); } catch (e) { toast(msgErro(e)); } },
  'wz-registrar': async () => { const pin = ($('#wzPin') || {}).value || ''; if (!/^\d{6}$/.test(pin)) return toast('O PIN precisa ter 6 números.');
    try { await SB.funcao('wpp-api', { acao: 'registrar', pin }); toast('Número registrado na Cloud API.'); } catch (e) { toast(msgErro(e)); } },
  'wz-assinar': async () => { try { await SB.funcao('wpp-api', { acao: 'assinar' }); toast('Avisos da conta ligados ao webhook.'); } catch (e) { toast(msgErro(e)); } },
  'wz-reprocessar': async () => { try { const n = await SB.rpc('wpp_reprocessar_eventos'); toast(`${n} avisos processados de novo.`); W.tec = null; renderApp(); } catch (e) { toast(msgErro(e)); } },
  'wz-rel': () => { W.relF = { de: $('#wzrDe').value, ate: $('#wzrAte').value }; W.rel = null; renderApp(); }
});
async function wzSalvarCfg(p, msg) {
  try { await SB.rpc('wpp_salvar_config', { p }); if (p.opcoes) W.opsEd = null; toast(msg); await wzCarregarBase(); W.tec = null; renderApp(); wzOlhar(); } catch (e) { toast(msgErro(e)); }
}
Object.assign(chgs, {
  'wz-f': e => { W.filtro[e.dataset.k] = e.value; wzAtualizar(); },
  'wz-etapa': e => wzRpc('wpp_mover_etapa', { p_conversa: W.aberta, p_etapa: e.value }, 'Etapa alterada.'),
  'wz-etiqueta': e => wzRpc('wpp_etiquetar', { p_conversa: W.aberta, p_etiqueta: e.dataset.id, p_marcar: e.checked }),
  'wz-in-modelo': e => { const dr = ui.drawer; if (!dr || dr.tipo !== 'wz-iniciar') return; dr.tel = $('#wzInTel').value; dr.vars = $$('.wz-in-var').map(i => i.value); dr.modelo = e.value; renderDrawer(); },
  'wz-modelo': e => { W.modeloSel = e.value || null; const c = wzConv(W.aberta), d = $('.wz-mais'); const aberto = d && d.open; $('#wzCompor').innerHTML = wzComporHtml(c, eu()); const d2 = $('.wz-mais'); if (d2 && aberto) d2.open = true; }
});
uploads['wz-anexo'] = async f => {
  const mime = f.type || 'application/octet-stream', t = $('#wzTexto'), leg = t && t.value.trim();
  toast('Enviando o arquivo…');
  if (await wzSubirEEnviar(f, f.name, mime, leg && !/^audio\//.test(mime) ? { texto: leg } : {})) { const c = wzConv(W.aberta); if (leg && c) { W.rascunho[c.id] = ''; if (t) t.value = ''; } toast('Arquivo enviado.'); }
};
document.addEventListener('input', ev => {
  const t = ev.target;
  if (t.id === 'wzTexto' && W.aberta) W.rascunho[W.aberta] = t.value;
  if (t.id === 'wzBusca') { W.filtro.q = t.value; clearTimeout(wzAtualizar.t); wzAtualizar.t = setTimeout(() => { const l = $('#wzLista'); if (l) l.innerHTML = wzListaHtml(eu()); }, 200); }
  if (t.id === 'wzPrBusca' && ui.drawer) { ui.drawer.q = t.value; const r = $('#wzPrRes'); if (r) { const tmp = document.createElement('div'); tmp.innerHTML = wzDrawer(ui.drawer, eu()); r.innerHTML = $('#wzPrRes', tmp).innerHTML; } }
});
document.addEventListener('keydown', ev => {
  if (ev.target.id === 'wzTexto' && ev.key === 'Enter' && !ev.shiftKey && !ev.isComposing && W.modo !== 'nota') { ev.preventDefault(); acts['wz-enviar'](); }
  if (ev.key === 'Enter' && ev.target.classList && ev.target.classList.contains('wz-card')) acts['wz-abrir'](ev.target);
});
// kanban: arrastar o cartão para outra etapa
document.addEventListener('dragstart', ev => { const c = ev.target.closest && ev.target.closest('.wz-card'); if (!c) return; ev.dataTransfer.setData('text/plain', c.dataset.id); ev.dataTransfer.effectAllowed = 'move'; c.classList.add('arrastando'); });
document.addEventListener('dragend', ev => { const c = ev.target.closest && ev.target.closest('.wz-card'); if (c) c.classList.remove('arrastando'); $$('.wz-kcol.alvo').forEach(x => x.classList.remove('alvo')); });
document.addEventListener('dragover', ev => { const k = ev.target.closest && ev.target.closest('.wz-kcol'); if (!k) return; ev.preventDefault(); $$('.wz-kcol.alvo').forEach(x => x !== k && x.classList.remove('alvo')); k.classList.add('alvo'); });
document.addEventListener('drop', async ev => {
  const k = ev.target.closest && ev.target.closest('.wz-kcol'); if (!k) return; ev.preventDefault(); k.classList.remove('alvo');
  const id = ev.dataTransfer.getData('text/plain'), c = wzConv(id); if (!c || c.etapa === k.dataset.etapa) return;
  const antes = c.etapa; c.etapa = k.dataset.etapa; wzAtualizar();
  try { await SB.rpc('wpp_mover_etapa', { p_conversa: id, p_etapa: k.dataset.etapa }); toast('Etapa: ' + (WZ_ETAPAS.find(x => x[0] === c.etapa) || [])[1]); await wzCarregarConversas(); wzAtualizar(); }
  catch (e) { c.etapa = antes; wzAtualizar(); toast(msgErro(e)); }
});
addEventListener('pagehide', () => { if (W.aberta) SB.rpc('wpp_sai_da_conversa', { p_conversa: W.aberta }).catch(() => { }); });
