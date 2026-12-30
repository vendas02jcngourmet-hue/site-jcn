/* ---------- Buscar leads (dentro de Ligações) ----------
   Procura lojas de uma cidade na base aberta guardada no Supabase, mostra a prévia (nada é salvo) e importa só as
   marcadas para Possíveis clientes. Região, limites e loja repetida são conferidos no servidor (função buscar-leads e banco). */
const NICHOS = { agropecuaria: 'Agropecuária e ração', pet: 'Pet shop', construcao: 'Construção', ferramentas: 'Ferramentas e ferragens', utilidades: 'Utilidades domésticas', moveleiro: 'Moveleiro' };
const ESTADOS = { AC: 'Acre', AL: 'Alagoas', AP: 'Amapá', AM: 'Amazonas', BA: 'Bahia', CE: 'Ceará', DF: 'Distrito Federal', ES: 'Espírito Santo', GO: 'Goiás', MA: 'Maranhão', MT: 'Mato Grosso', MS: 'Mato Grosso do Sul', MG: 'Minas Gerais', PA: 'Pará', PB: 'Paraíba', PR: 'Paraná', PE: 'Pernambuco', PI: 'Piauí', RJ: 'Rio de Janeiro', RN: 'Rio Grande do Norte', RS: 'Rio Grande do Sul', RO: 'Rondônia', RR: 'Roraima', SC: 'Santa Catarina', SP: 'São Paulo', SE: 'Sergipe', TO: 'Tocantins' };
const regiaoExtenso = vid => regiaoDe(vid).replace(/\b[A-Z]{2}\b(?! \d)/g, x => ESTADOS[x] || x);
const nichosTxt = l => (l || []).map(n => NICHOS[n] || n).join(', ');
const ehLead = p => !!p && p.origem === 'busca_leads';
const leadsOk = () => !!(crm().leads && crm().leads.config);
const LEADS_PAG = 50;
const novaBusca = () => ({ cidade: '', uf: 'SP', nichos: {}, erro: '', r: null, sel: {}, filtro: '', ver: LEADS_PAG, ocupado: '' });
const buscaLeads = () => ui.leads || (ui.leads = novaBusca());
function abasLig() {
  return leadsOk() ? `<div class="ff-cats abas-lig" role="tablist">${[['', 'Registrar e retornos'], ['leads', 'Buscar leads']].map(([k, t]) => `<button class="chip${(ui.ligTela || '') === k ? ' on' : ''}" role="tab" aria-selected="${(ui.ligTela || '') === k}" data-act="lig-tela" data-v="${k}">${t}</button>`).join('')}</div>` : '';
}
const mapaGoogle = (l, r) => 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent([l.nome, l.endereco, r.cidade, r.uf].filter(Boolean).join(', '));
const leadsVistos = b => { const q = b.filtro.trim().toLowerCase(); return b.r.lojas.filter(l => (!b.soNovas || !l.repetida) && (!q || (l.nome + ' ' + l.endereco).toLowerCase().includes(q))); };
const leadsMarcados = b => b.r ? b.r.lojas.filter(l => b.sel[l.id] && !l.repetida) : [];
function saldoTxt(s, adm) {
  return adm ? 'Administração: sem limite por dia.' : `Hoje você ainda tem <b>${s.buscas}</b> de ${s.buscas_dia} buscas e pode importar <b>${s.importacoes}</b> de ${s.importacoes_dia} lojas.`;
}
function vLeads(u) {
  const b = buscaLeads(), adm = u.papel === 'admin', s = crm().leads.saldo, semReg = !adm && !regiaoDe(u.id);
  return `<h1>Ligações</h1><p class="sub">Busque lojas de uma cidade, marque as que interessam e puxe para Possíveis clientes. ${!adm && !semReg ? `Sua região: ${esc(regiaoExtenso(u.id))}.` : ''}</p>
  ${abasLig()}
  ${semReg ? '<div class="panel"><p style="margin:0">Seu acesso não tem uma região definida, por isso não busca leads. Fale com a administração.</p></div>' : `
  <div class="panel" id="leadsBusca"><h2>Buscar lojas</h2>
    <div class="grid-leads"><label class="field"><span>Cidade</span><input id="ld-cidade" data-ld="cidade" list="ldCidades" autocomplete="off" value="${esc(b.cidade)}" placeholder="Ex.: Catanduva"></label>
      <label class="field"><span>Estado</span><select id="ld-uf" data-ld="uf">${Object.entries(ESTADOS).map(([k, t]) => `<option value="${k}" ${k === b.uf ? 'selected' : ''}>${t}</option>`).join('')}</select></label></div>
    <datalist id="ldCidades">${opcoesCidade(b.uf)}</datalist>
    <fieldset class="res"><legend>Nichos (pode marcar mais de um)</legend>${Object.entries(NICHOS).map(([k, t]) => `<label class="opt-res"><input type="checkbox" data-ldn="${k}" ${b.nichos[k] ? 'checked' : ''}> ${t}</label>`).join('')}</fieldset>
    <p class="err" role="alert" id="ldErro" ${b.erro ? '' : 'hidden'}>${esc(b.erro)}</p>
    <div class="bar" style="margin:12px 0 0"><button class="btn" data-act="leads-buscar" ${b.ocupado ? 'disabled' : ''}>${b.ocupado === 'buscar' ? 'Buscando…' : 'Buscar lojas'}</button><span class="note" id="ldSaldo">${s ? saldoTxt(s, adm) : ''}</span></div></div>
  ${b.r ? previaLeads(b, adm) : ''}`}`;
}
function previaLeads(b, adm) {
  const r = b.r, vis = leadsVistos(b), pag = vis.slice(0, b.ver), rep = r.lojas.filter(l => l.repetida).length, n = leadsMarcados(b).length;
  if (!r.lojas.length) return `<div class="panel" id="leadsPrevia"><h2>Nenhuma loja encontrada</h2><p class="note" style="margin:0">A base não tem loja de ${esc(nichosTxt(r.nichos))} com telefone em ${esc(r.cidade)}/${esc(r.uf)}. Tente outro nicho ou uma cidade vizinha.</p></div>`;
  return `<div class="panel" id="leadsPrevia"><div class="galtop"><h2 style="margin:0">${r.lojas.length} ${r.lojas.length === 1 ? 'loja' : 'lojas'} em ${esc(r.cidade)}/${esc(r.uf)}</h2>
      <span class="note">${esc(nichosTxt(r.nichos))}${rep ? ` · ${rep} já ${rep === 1 ? 'está' : 'estão'} na lista` : ''}${adm ? ` · região de ${esc(r.dona || 'ninguém')}` : ''}</span></div>
    <p class="note" style="margin:0 0 10px">Prévia: nada foi salvo ainda. Marque as lojas e clique em "${adm ? 'Puxar para a dona da região' : 'Puxar para minhas ligações'}".</p>
    <div class="bar"><input class="inp" style="width:min(18rem,100%)" type="search" id="ldFiltro" placeholder="Filtrar por nome ou endereço" value="${esc(b.filtro)}" aria-label="Filtrar lojas">
      <label class="check"><input type="checkbox" data-chg="leads-novas" ${b.soNovas ? 'checked' : ''}> Esconder as que já estão na lista</label>
      <button class="btn ghost sm" data-act="leads-todas">Marcar as que aparecem</button><button class="btn ghost sm" data-act="leads-nenhuma" ${n ? '' : 'disabled'}>Desmarcar todas</button></div>
    ${pag.length ? `<div class="tbl-wrap"><table class="tbl tbl-leads"><thead><tr><th><span class="so-leitor">Marcar</span></th><th>Loja</th><th>Telefone</th><th>Cidade</th><th>Endereço</th><th>Nicho</th><th>Avaliação</th></tr></thead><tbody>
      ${pag.map(l => `<tr class="${l.repetida ? 'ja-tem' : ''}"><td><input type="checkbox" data-lds="${esc(l.id)}" aria-label="Marcar ${esc(l.nome)}" ${l.repetida ? 'disabled' : b.sel[l.id] ? 'checked' : ''}></td>
        <td><b>${esc(l.nome)}</b>${l.repetida ? `<div><span class="chip warn">já está na lista</span>${l.pid ? ` <button class="linkbtn" data-act="abrir-prospect" data-id="${esc(l.pid)}">Abrir o cliente</button>` : ''}</div>` : ''}</td><td style="white-space:nowrap">${esc(telFmt(l.telefone))}</td><td>${esc(r.cidade)}/${esc(r.uf)}</td><td>${esc(l.endereco || '—')}</td><td>${esc(nichosTxt(l.nichos))}</td>
        <td><a href="${esc(mapaGoogle(l, r))}" target="_blank" rel="noopener">Ver no Google Maps</a></td></tr>`).join('')}</tbody></table></div>` : '<p class="note">Nenhuma loja com este filtro.</p>'}
    ${vis.length > pag.length ? `<div class="bar" style="margin:12px 0 0"><button class="btn ghost sm" data-act="leads-mais">Mostrar mais ${Math.min(LEADS_PAG, vis.length - pag.length)}</button><span class="note">Mostrando ${pag.length} de ${vis.length}.</span></div>` : ''}
    <div class="bar leads-acao"><button class="btn" data-act="leads-importar" ${n && !b.ocupado ? '' : 'disabled'}>${b.ocupado === 'importar' ? 'Puxando…' : adm ? 'Puxar para a dona da região' : 'Puxar para minhas ligações'}</button><span class="note" id="ldMarcadas">${marcadasTxt(n)}</span></div>
    <p class="note" style="margin:10px 0 0">Dados: Overture Maps Foundation, overturemaps.org (base aberta).</p></div>`;
}
// a loja que já está na lista (telefone ou nome e cidade) vem travada, com o atalho para abrir o cliente
function marcarRepetidas(r) { r.lojas.forEach(l => { const p = lojaDoTel(l.telefone) || lojaDoNome(l.nome, r.cidade, r.uf); if (p) { l.repetida = true; l.pid = p.id; } }); }
const marcadasTxt = n => n ? `${n} ${n === 1 ? 'loja marcada' : 'lojas marcadas'}` : 'Nenhuma loja marcada';
// cidades do estado escolhido, para completar enquanto digita (município e DDD ficam no banco)
const cidadesUF = {};
const opcoesCidade = uf => (cidadesUF[uf] || []).map(c => `<option value="${esc(c)}"></option>`).join('');
async function carregarCidades(uf) {
  if (cidadesUF[uf]) return;
  try { cidadesUF[uf] = (await SB.sel('cidades_ddd', `select=nome&uf=eq.${uf}&order=nome.asc`)).map(x => x.nome); } catch (e) { return; }
  const d = $('#ldCidades'); if (d && buscaLeads().uf === uf) d.innerHTML = opcoesCidade(uf);
}

/* ---------- relatório do administrador: buscas, resultado das lojas importadas e limites ---------- */
function relLeads(de, ate, r) {
  if (!leadsOk()) return '';
  const L = crm().leads, dentro = d => d >= de && d <= ate, quemV = id => !r.vendedor || id === r.vendedor;
  const imp = crm().prospects.filter(p => ehLead(p) && dentro(diaDe(p.importado_em)) && (!r.cidade || p.cidade + '/' + p.uf === r.cidade)), leads = new Set(crm().prospects.filter(ehLead).map(p => p.id));
  const { clientes, ligs } = dadosRelatorio(), ls = ligs.filter(l => leads.has(l.prospect_id)), cl = clientes.filter(l => leads.has(l.prospect_id)), ids = [...new Set(ls.map(l => l.vendedor_id).concat(imp.map(p => p.vendedora_id)))].filter(id => id && quemV(id));
  const linha = (nome, x, y, n) => `<tr><td><b>${esc(nome)}</b></td><td class="num">${n}</td><td class="num">${new Set(x.map(l => l.prospect_id)).size}</td><td class="num"><b>${x.length}</b></td>${Object.keys(RESULTADOS).map(k => `<td class="num">${y.filter(l => l.resultado === k).length}</td>`).join('')}<td class="num">${y.length ? Math.round(y.filter(l => l.resultado === 'numero_errado').length / y.length * 100) + '%' : '—'}</td></tr>`;
  const bs = L.buscas.filter(b => dentro(b.dia) && quemV(b.usuario_id) && (!r.cidade || b.cidade.toLowerCase() + '/' + b.uf === r.cidade.slice(0, -3).toLowerCase() + r.cidade.slice(-3))), g = L.config;
  return `<div class="panel" id="relLeads"><h2>Lojas da Busca de leads: resultado das ligações</h2>
    <p class="note" style="margin:0 0 10px">Só ligações feitas para lojas com origem "Busca de leads", no período e nos filtros acima. "Ligações" conta todas; nos resultados, cada loja conta uma vez, pela ligação mais recente. "Número errado %" mostra se os telefones da base são bons.</p>
    ${ids.length ? `<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Vendedora</th><th class="num">Lojas importadas</th><th class="num">Lojas ligadas</th><th class="num">Ligações</th>${Object.values(RESULTADOS).map(([t]) => `<th class="num">${t}</th>`).join('')}<th class="num">Número errado %</th></tr></thead><tbody>
      ${ids.map(id => linha(nomeVend(id), ls.filter(l => l.vendedor_id === id), cl.filter(l => l.vendedor_id === id), imp.filter(p => p.vendedora_id === id).length)).join('')}${ids.length > 1 ? linha('Total', ls, cl, imp.filter(p => ids.includes(p.vendedora_id)).length) : ''}</tbody></table></div>` : '<p class="note" style="margin:0">Nenhuma loja importada ou ligada neste período.</p>'}
    <h3>Buscas feitas (${bs.length})</h3>
    ${bs.length ? `<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Quando</th><th>Quem</th><th>Cidade</th><th>Nichos</th><th class="num">Encontradas</th><th class="num">Importadas</th></tr></thead><tbody>${bs.slice(0, 200).map(b => `<tr><td>${dataBR(b.dia)} ${horaDe(b.em)}</td><td>${esc(nomeVend(b.usuario_id))}</td><td>${esc(b.cidade)}/${esc(b.uf)}</td><td>${esc(nichosTxt(b.nichos))}</td><td class="num">${b.encontradas}</td><td class="num">${b.importadas}</td></tr>`).join('')}</tbody></table></div>` : '<p class="note" style="margin:0">Nenhuma busca neste período.</p>'}
    <h3>Limites por vendedora</h3>
    <div class="bar" style="align-items:end;margin:0"><label class="field"><span>Buscas por dia</span><input class="inp" id="lcBuscas" type="number" min="0" max="500" value="${g.buscas_dia}"></label><label class="field"><span>Lojas importadas por dia</span><input class="inp" id="lcImp" type="number" min="0" max="1000" value="${g.importacoes_dia}"></label>
      <label class="field"><span>Confiança mínima do cadastro (%)</span><input class="inp" id="lcConf" type="number" min="60" max="99" value="${Math.round(g.confianca_min * 100)}"></label><button class="btn sm" data-act="leads-limites">Salvar limites</button></div>
    <p class="note" style="margin:8px 0 0">Subir a confiança mostra menos lojas, com cadastro mais seguro. O menor valor é 60%.</p></div>`;
}

Object.assign(acts, {
  'lig-tela': e => { ui.ligTela = e.dataset.v; renderApp(); scrollTo(0, 0); if (ui.ligTela === 'leads') carregarCidades(buscaLeads().uf); },
  'leads-buscar': async () => {
    const b = buscaLeads(), nichos = Object.keys(NICHOS).filter(k => b.nichos[k]); if (b.ocupado) return;
    if (b.cidade.trim().length < 2) { b.erro = 'Informe a cidade.'; return renderApp(); }
    if (!nichos.length) { b.erro = 'Marque pelo menos um nicho.'; return renderApp(); }
    Object.assign(b, { erro: '', r: null, sel: {}, filtro: '', ver: LEADS_PAG, ocupado: 'buscar' }); renderApp();
    try { b.r = await SB.funcao('buscar-leads', { acao: 'buscar', cidade: b.cidade.trim(), uf: b.uf, nichos }); b.cidade = b.r.cidade; marcarRepetidas(b.r); crm().leads.saldo = b.r.saldo; }
    catch (e) { b.erro = msgErro(e); }
    b.ocupado = ''; if (ui.view === 'ligacoes') renderApp(); const p = $('#leadsPrevia'); if (p) p.scrollIntoView({ block: 'start' });
  },
  'leads-todas': () => {
    const b = buscaLeads(), adm = eu().papel === 'admin', s = crm().leads.saldo; let n = leadsMarcados(b).length, faltou = false;
    leadsVistos(b).slice(0, b.ver).forEach(l => { if (l.repetida || b.sel[l.id]) return; if (!adm && s && n >= s.importacoes) { faltou = true; return; } b.sel[l.id] = true; n++; });
    renderApp(); if (faltou) toast(`Marquei até o seu limite de hoje: ${s.importacoes} lojas.`);
  },
  'leads-nenhuma': () => { buscaLeads().sel = {}; renderApp(); },
  'leads-mais': () => { buscaLeads().ver += LEADS_PAG; renderApp(); },
  'leads-importar': async () => {
    const b = buscaLeads(), ms = leadsMarcados(b); if (!ms.length || b.ocupado) return;
    b.ocupado = 'importar'; b.erro = ''; renderApp();
    try {
      const r = await SB.funcao('buscar-leads', { acao: 'importar', busca: b.r.busca, ids: ms.map(l => l.id) });
      ms.forEach(l => { l.repetida = true; }); b.sel = {}; await API.recarregarCRM(); marcarRepetidas(b.r); if (crm().leads) crm().leads.saldo = r.saldo;
      toast(`${r.importadas} ${r.importadas === 1 ? 'loja entrou' : 'lojas entraram'} em Possíveis clientes${eu().papel === 'admin' && r.dona ? ' de ' + r.dona : ''}.${r.repetidas ? ` ${r.repetidas} já ${r.repetidas === 1 ? 'estava' : 'estavam'} na lista.` : ''}`);
    } catch (e) { b.erro = msgErro(e); toast(b.erro); }
    b.ocupado = ''; if (ui.view === 'ligacoes') renderApp();
  },
  'leads-limites': async () => {
    const n = id => Number(($(id) || {}).value), v = { buscas_dia: n('#lcBuscas'), importacoes_dia: n('#lcImp'), confianca_min: n('#lcConf') / 100 };
    if (!Number.isInteger(v.buscas_dia) || v.buscas_dia < 0 || v.buscas_dia > 500 || !Number.isInteger(v.importacoes_dia) || v.importacoes_dia < 0 || v.importacoes_dia > 1000) return toast('Use números inteiros: até 500 buscas e até 1000 lojas por dia.');
    if (!(v.confianca_min >= 0.6 && v.confianca_min <= 0.99)) return toast('A confiança vai de 60% a 99%.');
    try { await SB.upd('leads_config', { id: 1 }, { ...v, atualizado_em: new Date().toISOString() }); await API.recarregarCRM(); renderApp(); toast('Limites salvos.'); } catch (e) { toast(msgErro(e)); }
  }
});
Object.assign(chgs, { 'leads-novas': e => { const b = buscaLeads(); b.soNovas = e.checked; b.ver = LEADS_PAG; renderApp(); } });
let tLd = null;
document.addEventListener('input', ev => {
  const t = ev.target; if (!t.dataset || !ui.leads) return;
  if (t.dataset.ld === 'cidade') ui.leads.cidade = t.value;
  if (t.id === 'ldFiltro') { ui.leads.filtro = t.value; ui.leads.ver = LEADS_PAG; clearTimeout(tLd); tLd = setTimeout(() => { renderApp(); const i = $('#ldFiltro'); if (i) { i.focus(); i.setSelectionRange(i.value.length, i.value.length); } }, 300); }
});
document.addEventListener('change', ev => {
  const t = ev.target; if (!t.dataset || !ui.leads) return; const b = ui.leads;
  if (t.dataset.ld === 'uf') { b.uf = t.value; const d = $('#ldCidades'); if (d) d.innerHTML = opcoesCidade(b.uf); carregarCidades(b.uf); }
  if (t.dataset.ldn) b.nichos[t.dataset.ldn] = t.checked;
  if (t.dataset.lds) { b.sel[t.dataset.lds] = t.checked; const n = leadsMarcados(b).length, x = $('#ldMarcadas'), i = $('[data-act=leads-importar]'), z = $('[data-act=leads-nenhuma]'); if (x) x.textContent = marcadasTxt(n); if (i) i.disabled = !n; if (z) z.disabled = !n; }
});
document.addEventListener('keydown', ev => { if (ev.key === 'Enter' && ev.target.id === 'ld-cidade') { ev.preventDefault(); acts['leads-buscar'](); } });
