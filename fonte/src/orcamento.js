/* ---------- Orçamentos das ligações (administração e vendedores) ----------
   O vendedor monta o orçamento na hora da ligação (ou depois, pela ficha da loja), com os itens e o preço
   combinado. Dentro do orçamento, a aba "Por que não foi concluído" guarda o motivo e o que aconteceu.
   O orçamento fica na base da loja e entra no relatório de ligações. */
const SIT_ORC = { aberto: ['Em aberto', 'info'], concluido: ['Fechado', 'ok'], nao_concluido: ['Não fechado', 'bad'] };
const MOTIVOS = { preco: 'Preço alto', frete: 'Frete caro', prazo: 'Prazo de entrega', pagamento: 'Forma de pagamento', concorrente: 'Comprou de outro fornecedor',
  sem_estoque: 'Faltou o produto', desistiu: 'Desistiu da compra', sem_resposta: 'Não respondeu mais', outro: 'Outro motivo' };
const orcs = () => crm().orcamentos || [];
const orcDe = id => orcs().find(o => o.id === id);
const orcsDe = pid => orcs().filter(o => o.prospect_id === pid);
// Desconto do PIX (atualização 15): 5% sobre o subtotal dos itens, avulsos inclusive (o frete não entra). O percentual fica gravado no orçamento:
// o desconto não acumula e o orçamento antigo continua com o total que tinha até a condição ser trocada e salva de novo.
const PIX_DESC = 5;
const subtotalOrc = o => dinheiro((o.itens || []).reduce((s, i) => s + (Number(i.quantidade) || 0) * (Number(i.preco_unit) || 0), 0));
const descPctOrc = o => Number(o.desconto_pct) > 0 && !ehEcom(o) ? PIX_DESC : 0;
const descontoOrc = o => dinheiro(subtotalOrc(o) * descPctOrc(o) / 100);
const totalOrc = o => dinheiro(subtotalOrc(o) - descontoOrc(o));
const totaisOrc = (d, onde) => `<div class="orc-totais" id="orcTotais-${onde}">${descPctOrc(d) ? `<p class="orc-linha">Subtotal <b id="orcSubtotal-${onde}">${brl(subtotalOrc(d))}</b></p>
    <p class="orc-linha orc-desc">Desconto PIX (${PIX_DESC}%) <b id="orcDesconto-${onde}">− ${brl(descontoOrc(d))}</b></p>` : ''}
    <p class="orc-total">Total <b id="orcTotal-${onde}">${brl(totalOrc(d))}</b></p></div>`;
// Fechado (atualização 26): não muda mais, nem para a administração; ela pode reabrir. O fechamento não gera pedido.
const fechadoOrc = o => o.situacao === 'concluido' || !!o.pedido_id;
const podeOrc = (o, u) => u && !(o.id && fechadoOrc(o)) && !(o.id && o.tabela === 'ecommerce' && !podeEcom()) && (u.papel === 'admin' || (['vendedor', 'representante'].includes(u.papel) && (!o.id || o.vendedor_id === u.id)));
const itemVazio = () => ({ produto_id: '', descricao: '', codigo: '', quantidade: 1, preco_unit: 0 });
const novoOrc = pid => ({ id: '', prospect_id: pid || '', desconto_pct: 0, situacao: 'aberto', validade: somaDias(hojeISO(), 7), obs: '', motivo: '', motivo_detalhe: '', itens: [], aba: 'itens' });
const rascunhoOrc = o => ({ id: o.id, numero: o.numero, prospect_id: o.prospect_id, ligacao_id: o.ligacao_id, vendedor_id: o.vendedor_id, criado_em: o.criado_em, situacao: o.situacao, validade: o.validade || '', obs: o.obs || '',
  regiao: tabelaDoRascunho(o), tabela: o.tabela || '', desconto_pct: Number(o.desconto_pct) || 0,
  motivo: o.motivo || '', motivo_detalhe: o.motivo_detalhe || '', itens: o.itens.length ? o.itens.map(i => ({ produto_id: i.produto_id || '', descricao: i.descricao, codigo: i.codigo || '', quantidade: i.quantidade, preco_unit: i.preco_unit, livre: !i.produto_id, meta_semanal: !!i.meta_semanal, meta_por_nome: i.meta_por_nome || '', meta_em: i.meta_em || '' })) : [], aba: o.situacao === 'nao_concluido' ? 'motivo' : 'itens' });
const chipOrc = k => chip(SIT_ORC[k] || [k, '']);
const orcDraft = onde => onde === 'oe' ? ui.orcEd : onde === 'ped' ? ui.pedido : onde === 'lig' ? ui.lig && ui.lig.orc : ui.drawer && ui.drawer.tipo === 'orcamento' ? ui.drawer.draft : null;
const redesenharOrc = onde => onde === 'lig' || onde === 'ped' || onde === 'oe' ? renderApp() : renderDrawer();
// Tabela de Preço do orçamento (as regiões da tela "Preços por região"): a vendedora escolhe uma, nenhuma vem marcada no orçamento novo.
// Orçamento já gravado: a tabela guardada nele, ou a que os preços dos itens já seguem. Sem tabela, os preços não aparecem e não dá para gravar.
// Representante com produtos escolhidos: os valores dele, sem tabela.
const ufOrc = (d, onde) => onde === 'lig' ? String((ui.lig || {}).uf || '').trim().toUpperCase() : (d.cliente && ufDeCidade(d.cliente.cidade)) || ((d.cliente ? null : prospectDe(d.prospect_id)) || {}).uf || '';
const segue = (d, r) => { const its = d.itens.filter(i => i.produto_id && prod(i.produto_id) && prod(i.produto_id).preco > 0); return its.length > 0 && its.every(i => Math.abs((+i.preco_unit || 0) - comPct(prod(i.produto_id).preco, r.pct)) < 0.005); };
// Tabela E-commerce (atualização 28): preço fechado por produto, sem a % das regiões; só os produtos dela, só PIX e sem os 5%.
// Os preços só chegam (state.ecom) para quem tem a permissão no cadastro de usuários; o banco confere tudo de novo ao gravar.
const TAB_ECOM = { id: 'ecommerce', nome: 'E-commerce', pct: 0, ufs: [] };
const ecom = () => state.ecom || {};
const podeEcom = () => Object.keys(ecom()).length > 0;
const ehEcom = o => o.regiao !== undefined ? o.regiao === TAB_ECOM.id : o.tabela === 'ecommerce';
const tabelasOrc = d => podeEcom() || (d && ehEcom(d)) ? [...regioes(), TAB_ECOM] : regioes();
const avisoForaEcom = nome => `"${nome}" não faz parte da tabela E-commerce. Este produto não pode entrar neste orçamento.`;
const precoOrc = (p, d, onde, meta) => { if (!ehEcom(d)) return comPct(p.preco, pctOrc(d, onde)); const e = ecom()[p.id]; return !e ? 0 : meta && e.metaPreco ? e.metaPreco : e.preco; };
const usaTabela = onde => onde !== 'ped' && !repCat() && regioes().length > 0;
const regOrc = d => d.regiao === TAB_ECOM.id ? TAB_ECOM : d.regiao ? regioes().find(r => r.id === d.regiao) || null : null;
const pctOrc = (d, onde) => usaTabela(onde) ? (regOrc(d) || {}).pct || 0 : 0;
const semTabela = (d, onde) => usaTabela(onde) && !regOrc(d);
const AVISO_TABELA = 'Selecione uma Tabela de Preço para visualizar os preços.';
function tabelaDoRascunho(o) {                                     // ao abrir um orçamento gravado
  if (o.tabela === 'ecommerce') return TAB_ECOM.id;
  if (o.regiao_id && regioes().some(r => r.id === o.regiao_id)) return o.regiao_id;
  const r = regioes().find(x => segue(o, x)); return r ? r.id : undefined;
}
function notaRegiao(d, onde, so) {
  if (!usaTabela(onde)) return '';
  const uf = ufOrc(d, onde), r = regOrc(d), daUF = uf ? regiaoDaUF(uf) : null;
  return `<div class="orc-reg${r ? '' : ' falta'}" data-onde="${onde}" style="margin:0 0 12px">
    ${onde === 'oe' ? '' : '<p class="leg" style="margin:0 0 6px"><b>Tabela de Preço</b></p>'}
    <div class="pk-cats tab-preco" role="radiogroup" aria-label="Tabela de Preço">${tabelasOrc(d).map(x => `<button class="chip${r && x.id === r.id ? ' on' : ''}" role="radio" data-act="orc-reg" data-id="${esc(x.id)}" data-onde="${onde}" aria-checked="${!!r && x.id === r.id}" ${so ? 'disabled' : ''}>${esc(x.nome)}</button>`).join('')}</div>
    ${d.avisoTab ? `<p class="err" role="alert" style="margin:8px 0 0">${esc(d.avisoTab)}</p>` : ''}
    <p class="note" style="margin:6px 0 0">${r === TAB_ECOM ? `Tabela <b>E-commerce</b>: preço fechado por produto, só para os produtos desta tabela. Pagamento somente no PIX, sem parcelamento, e o preço já é o final.${podeEcom() ? '' : ' <b>Você não tem permissão para usar esta tabela: o orçamento abre só para consulta.</b>'}` : r ? `Preços pela tabela <b>${esc(r.nome)}</b>. Ao trocar a tabela, os preços dos itens e o total mudam junto.` : `<b>${AVISO_TABELA}</b>`}
      ${daUF && r !== TAB_ECOM && (!r || daUF.id !== r.id) ? ` O cliente é de ${esc(uf)}: a tabela desse estado é <b>${esc(daUF.nome)}</b>.` : ''}</p></div>`;
}
// a cidade/UF do cliente mudou: refaz o quadro da tabela (a dica do estado) sem tirar o foco de quem digita. A tabela não muda sozinha.
function regiaoNaTela(d, onde) {
  const so = !podeOrc(d, eu()), x = document.createElement('div'), n = document.querySelector(`.orc-reg[data-onde="${onde}"]`);
  if (n) { x.innerHTML = notaRegiao(d, onde, so); n.replaceWith(...x.childNodes); }
}
const resumoItens = o => (o.itens || []).map(i => `${i.quantidade}× ${i.descricao}`).join(', ');
function avisoOrc() {
  return crm().orcIndisponivel ? `<p class="note" style="margin:8px 0 0"><b>Falta um passo no banco para os orçamentos:</b> rode o arquivo <b>atualizacao-3.sql</b> no Supabase (SQL Editor, colar tudo, Run).</p>` : '';
}

/* o editor do orçamento: o mesmo na tela de ligações e na gaveta. Duas abas: os itens e o motivo de não ter sido concluído */
function orcEditor(d, onde, so) {
  const ativos = state.catalogo.produtos.filter(p => p.ativo && !p.fora), dis = so ? 'disabled' : '', aba = d.aba || 'itens', id = x => `${x}-${onde}`;
  const opcoes = it => `<option value="">Escolha o produto</option>${state.catalogo.categorias.map(c => { const g = ativos.filter(a => a.cat === c.id); return g.length ? `<optgroup label="${esc(c.nome)}">${g.map(a => `<option value="${esc(a.id)}" ${a.id === it.produto_id ? 'selected' : ''}>${esc(rotulo(a))}${a.codigo ? ' · ' + esc(a.codigo) : ''}</option>`).join('')}</optgroup>` : ''; }).join('')}
    ${repCat() ? '' : `<option value="__livre" ${it.livre && !it.produto_id ? 'selected' : ''}>Outro item (escrever)</option>`}`;
  const itensV = d.itens.filter(it => it.produto_id || it.livre || (it.descricao || '').trim());
  const linhas = d.itens.map((it, i) => !(it.produto_id || it.livre || (it.descricao || '').trim()) ? '' : `<div class="orc-item">
      <div class="orc-prod">${it.produto_id || !it.livre ? `<div class="orc-desc"><b>${esc(it.descricao || 'Item')}</b>${it.codigo ? `<small>${esc(it.codigo)}</small>` : ''}</div>`
        : `<input class="inp" aria-label="Descrição do item ${i + 1}" placeholder="Descreva o item" data-oi="descricao" data-i="${i}" data-onde="${onde}" value="${esc(it.descricao)}" ${dis}>`}</div>
      <label class="orc-n"><span>Qtd.</span><input class="inp" type="number" min="1" max="9999" step="1" inputmode="numeric" data-oi="quantidade" data-i="${i}" data-onde="${onde}" value="${esc(it.quantidade)}" ${dis}></label>
      <label class="orc-n"><span>Preço un. (R$)</span><input class="inp" type="number" min="0" step="0.01" inputmode="decimal" data-oi="preco_unit" data-i="${i}" data-onde="${onde}" value="${esc(it.preco_unit)}" ${so || ehEcom(d) ? 'disabled' : ''}></label>
      <span class="orc-sub" data-sub="${i}">${brl((+it.quantidade || 0) * (+it.preco_unit || 0))}</span>
      ${so ? '' : `<button class="btn ghost sm" data-act="orc-item-rem" data-i="${i}" data-onde="${onde}" aria-label="Tirar o item ${i + 1}">×</button>`}${metaItem(d, it, i, onde, so)}</div>`).join('');
  const sit = d.situacao || 'aberto';
  return `<div class="tabs orc-abas" role="tablist">
      <button role="tab" aria-selected="${aba === 'itens'}" data-act="orc-aba" data-aba="itens" data-onde="${onde}">Itens do orçamento</button>
      <button role="tab" aria-selected="${aba === 'motivo'}" data-act="orc-aba" data-aba="motivo" data-onde="${onde}">Por que não fechou${d.situacao === 'nao_concluido' ? ' •' : ''}</button></div>
    ${aba === 'itens' ? `${onde === 'oe' ? '' : notaRegiao(d, onde, so)}${itensV.length ? `<div class="orc-itens">${linhas}</div>` : `<p class="note" style="margin:0 0 8px">Nenhum item ainda. Escolha os produtos abaixo.</p>`}
      ${so ? '' : montador(d, onde)}
      ${totaisOrc(d, onde)}
      <div class="grid2"><label class="field"><span>Válido até</span><input type="date" data-oe="validade" data-onde="${onde}" value="${esc(d.validade)}" ${dis}></label>
        <label class="field"><span>Situação</span><select data-oe="situacao" data-onde="${onde}" ${dis}>${Object.entries(SIT_ORC).filter(([k]) => k !== 'concluido' || sit === 'concluido').map(([k, [t]]) => `<option value="${k}" ${k === sit ? 'selected' : ''}>${t}</option>`).join('')}</select></label></div>
      <label class="field" style="margin-top:10px"><span>Observações do orçamento</span><textarea rows="2" data-oe="obs" data-onde="${onde}" ${dis}>${esc(d.obs)}</textarea></label>`
    : `<p class="note" style="margin:0 0 10px">Se a loja não fechou, escolha o motivo e escreva o que aconteceu. O orçamento passa a contar como <b>não concluído</b> no relatório.</p>
      <label class="field"><span>Motivo</span><select data-oe="motivo" data-onde="${onde}" ${dis}><option value="">Ainda não sei / foi concluído</option>${Object.entries(MOTIVOS).map(([k, t]) => `<option value="${k}" ${k === d.motivo ? 'selected' : ''}>${t}</option>`).join('')}</select></label>
      <label class="field" style="margin-top:10px"><span>Por que não fechou</span><textarea rows="5" data-oe="motivo_detalhe" data-onde="${onde}" placeholder="Ex.: achou o frete caro para Rio Preto; o concorrente fez R$ 200 a menos no FF011; pediu para ver de novo no mês que vem." ${dis}>${esc(d.motivo_detalhe)}</textarea></label>
      <p class="note" style="margin:8px 0 0">Situação agora: ${chipOrc(sit)}</p>`}`;
}
// Programa de Metas (tabela E-commerce): quem faz o orçamento assinala a meta no item. Não há controle de volume; fica gravado quem assinalou.
function metaItem(d, it, i, onde, so) {
  if (!ehEcom(d)) return ''; const e = ecom()[it.produto_id]; if (!it.meta_semanal && !(e && e.metaPreco)) return '';
  const quem = it.meta_semanal && it.meta_por_nome ? ` <span class="note">Preço de meta assinalado por <b>${esc(it.meta_por_nome)}</b>${it.meta_em ? ' em ' + dtHora(it.meta_em) : ''}.</span>` : '';
  return `<div class="orc-meta"><label class="check"><input type="checkbox" data-act="orc-meta" data-i="${i}" data-onde="${onde}" ${it.meta_semanal ? 'checked' : ''} ${so ? 'disabled' : ''}><span><b>Meta semanal</b>${e && e.metaPreco ? ` (${e.metaQtd} un. por semana): ${brl(e.metaPreco)} no lugar de ${brl(e.preco)}` : ''}</span></label>${quem}</div>`;
}
/* montador do orçamento: escolhe o produto com cliques, depois a grelha (obrigatória) e o forno (opcional) */
function montador(d, onde) {
  const k = d.pick || (d.pick = { cat: 'colors', busca: '', modelo: '', sel: '', forno: '', qtd: 1 });
  const ec = onde !== 'ped' && ehEcom(d), ativos = ec ? vendaveis().filter(p => ecom()[p.id]).sort((a, b) => ecom()[a.id].ordem - ecom()[b.id].ordem) : vendaveis();
  const u = eu(), pct = pctOrc(d, onde), sem = semTabela(d, onde), pv = v => sem ? 0 : comPct(v, pct), pp = p => ec ? precoOrc(p, d, onde) : pv(p.preco);
  const de = (a, x) => `data-act="${a}" data-onde="${onde}"${x || ''}`;
  if (k.modelo) {
    const g = modelos(ativos).find(m => m.some(p => p.id === k.modelo)) || [], p0 = g[0];
    if (!p0) { k.modelo = ''; return montador(d, onde); }
    if (g.length === 1) k.sel = p0.id;
    const at = g.find(p => p.id === k.sel), p = at || p0, fs = (ec ? [] : fornosDe(p, 'base', u)).map(f => ({ ...f, preco: pv(f.preco) })), fa = fs.find(f => f.p.id === k.forno);
    if (!fa) k.forno = '';
    const tot = at ? (pp(at) + (fa ? fa.preco : 0)) * (k.qtd || 1) : 0;
    return `<div class="mont" id="mont-${onde}"><div class="mont-top"><button class="linkbtn" ${de('pk-voltar')}>← Voltar aos produtos</button></div>
      <div class="mont-sel"><div class="ph">${fotoDe(p, p.nome)}</div><div><h4>${esc(p.nome)}</h4>
        ${g.length > 1 ? `<p class="leg">1. Escolha a grelha <span class="opc obr">obrigatória</span></p><div class="pk-ops">${g.map(x => `<button class="pk-op${x.id === k.sel ? ' sel' : ''}" ${de('pk-grelha', ` data-id="${esc(x.id)}"`)} aria-pressed="${x.id === k.sel}"><b>${esc(GRELHAS[x.grelha] || detalhe(x))}</b><small>${esc(x.codigo || '')}</small>${sem ? '' : `<span>${precoTxt(pp(x))}</span>`}</button>`).join('')}</div>`
          : `<p class="leg">${grelhaDe(p) ? `Grelha: <b>${esc(grelhaDe(p))}</b> (única deste modelo)` : esc(detalhe(p) || '')} · ${esc(p.codigo || '')} ${sem ? '' : ` · <b>${precoTxt(pp(p))}</b>`}</p>`}
        ${fs.length ? `<p class="leg">${g.length > 1 ? '2. ' : ''}Forno <span class="opc">opcional</span></p><div class="pk-ops">
          <button class="pk-op${fa ? '' : ' sel'}" ${de('pk-forno', ' data-id=""')} aria-pressed="${!fa}"><b>Sem forno</b></button>
          ${fs.map(f => `<button class="pk-op${f === fa ? ' sel' : ''}" ${de('pk-forno', ` data-id="${esc(f.p.id)}"`)} aria-pressed="${f === fa}"><b>${esc(nomeForno(f.p, true))}</b><small>${esc(f.p.codigo || '')}</small>${sem ? '' : `<span>+ ${brl(f.preco)}</span>`}</button>`).join('')}</div>`
          : ec ? (ecom()[p.id].metaPreco ? `<p class="note">Tem preço de meta: ${brl(ecom()[p.id].metaPreco)} para ${ecom()[p.id].metaQtd} un. por semana. Depois de adicionar, assinale "Meta semanal" no item.</p>` : '')
          : ehFogao(p) ? `<p class="note">${specDe(p, 'forno interno') || specDe(p, 'forno') ? 'Este fogão já vem com forno.' : 'Este modelo não leva forno avulso.'}</p>` : ''}
        <div class="pk-fim"><div class="qty"><button ${de('pk-qtd', ' data-d="-1"')} aria-label="Diminuir">−</button><b class="pk-q">${k.qtd || 1}</b><button ${de('pk-qtd', ' data-d="1"')} aria-label="Aumentar">+</button></div>
          <button class="btn" ${de('pk-add')} ${at && !sem && (onde !== 'ped' || at.preco > 0) ? '' : 'disabled'}>${sem ? 'Selecione a Tabela de Preço' : !at ? 'Escolha a grelha' : onde === 'ped' && !(at.preco > 0) ? 'Sem preço na tabela' : `Adicionar ${onde === 'ped' ? 'ao pedido' : 'ao orçamento'} · ${brl(tot)}`}</button></div>
      </div></div></div>`;
  }
  const q = (k.busca || '').trim().toLowerCase(), cats = state.catalogo.categorias.filter(c => c.ativa !== false && ativos.some(p => p.cat === c.id));
  const acha = p => (p.nome + ' ' + (p.codigo || '') + ' ' + (p.cor || '')).toLowerCase().includes(q) || ativos.some(x => x.grupo && x.grupo === p.grupo && (x.codigo || '').toLowerCase().includes(q));
  const base = ativos.filter(p => q ? acha(p) : ec || p.cat === k.cat), lista = modelos(ec ? base : filtrarFogao(base, k));
  const fora = ec && q ? vendaveis().filter(p => !ecom()[p.id] && acha(p)).slice(0, 24) : [];          // fora da tabela E-commerce: aparece na busca, mas não entra
  return `<div class="mont" id="mont-${onde}">${sem ? `<p class="err" style="margin:0 0 8px">${AVISO_TABELA}</p>` : ''}${k.aviso ? `<p class="err" role="alert" id="pkAviso" style="margin:0 0 8px">${esc(k.aviso)}</p>` : ''}<div class="mont-top"><b>Adicionar produto${ec ? ' da tabela E-commerce' : ''}</b>
      <input class="inp" type="search" placeholder="Buscar por nome ou código" data-pk="busca" data-onde="${onde}" value="${esc(k.busca)}" aria-label="Buscar produto">
      ${onde === 'ped' || ec ? '' : `<button class="btn ghost sm" ${de('pk-livre')}>Item avulso (escrever)</button>`}</div>
    ${q || ec ? '' : `<div class="pk-cats">${cats.map(c => `<button class="chip${c.id === k.cat ? ' on' : ''}" ${de('pk-cat', ` data-id="${esc(c.id)}"`)}>${esc(c.nome)}</button>`).join('')}</div>`}
    ${ec ? '' : chipsFogao(base, k, 'pk-ff', ` data-onde="${onde}"`)}
    <div class="pk-grid">${lista.slice(0, 60).map(g => { const p = g[0], mn = Math.min(...g.map(x => pp(x) > 0 ? pp(x) : ec || !(x.preco > 0) ? Infinity : 0)), fo = !ec && g.some(x => (x.fornos || []).length), mt = ec && ecom()[p.id].metaPreco;
      return `<button class="pk-card" ${de('pk-modelo', ` data-id="${esc(p.id)}"`)}><span class="ph">${fotoDe(p, '')}</span><b>${esc(p.cat === 'colors' ? `${p.nome} (${p.cor})` : p.nome)}</b>
        <small>${esc(g.map(x => x.codigo).filter(Boolean).join(' · '))}</small><span class="pk-pr">${sem ? '' : isFinite(mn) ? (g.length > 1 ? 'a partir de ' : '') + brl(mn) : 'Preço a definir'}${g.length > 1 ? ' · 2 grelhas' : ''}${fo ? ' · forno opcional' : ''}</span>${mt ? `<small>Meta semanal: ${brl(mt)}</small>` : ''}</button>`; }).join('') || `<p class="note">${ec ? 'Nenhum produto da tabela E-commerce nesta busca.' : 'Nenhum produto encontrado.'}</p>`}</div>
    ${fora.length ? `<p class="leg" style="margin:12px 0 6px"><b>Fora da tabela E-commerce</b> (não entram neste orçamento)</p><div class="pk-grid pk-fora">${fora.map(p => `<button class="pk-card" ${de('pk-fora', ` data-id="${esc(p.id)}"`)}><b>${esc(p.nome)}</b><small>${esc(p.codigo || '')}</small></button>`).join('')}</div>` : ''}</div>`;
}
// confere o rascunho antes de gravar; devolve a mensagem de erro ou ''
const repCat = () => !!state.repCat && !!eu() && eu().papel === 'representante';
function problemaOrc(d) {
  const itens = d.itens.filter(i => i.produto_id || (i.descricao || '').trim());
  if (semTabela(d, d.cliente ? 'oe' : 'dr') && !d.pedido_id) return 'Selecione a Tabela de Preço do orçamento antes de salvar.';
  if (!itens.length) return 'Coloque pelo menos um item no orçamento.';
  if (ehEcom(d)) { if (!podeEcom()) return 'Você não tem permissão para usar a tabela E-commerce.'; const f = itens.find(i => !ecom()[i.produto_id]); if (f) return avisoForaEcom(f.descricao || 'Item'); }
  if (itens.some(i => !(+i.quantidade >= 1))) return 'Informe a quantidade de cada item.';
  if (itens.some(i => !(+i.preco_unit >= 0))) return 'Confira o preço dos itens.';
  if (repCat() && !d.pedido_id) {                       // representante com produtos escolhidos: só os dele, nunca abaixo do valor liberado
    const fora = itens.find(i => { const p = prod(i.produto_id); return !p || p.fora; });
    if (fora) return `"${fora.descricao || 'Item sem produto'}" não está entre os seus produtos. Escolha um produto da sua lista.`;
    const baixo = itens.find(i => +i.preco_unit < prod(i.produto_id).preco - 0.001);
    if (baixo) return `O valor de ${baixo.descricao} não pode ficar abaixo de ${brl(prod(baixo.produto_id).preco)}.`;
  }
  if (d.situacao === 'nao_concluido' && !d.motivo) return 'Na aba "Por que não fechou", escolha o motivo.';
  return '';
}
const corpoOrc = d => ({ tabela: ehEcom(d) ? 'ecommerce' : '', ...(ehEcom(d) ? { forma_pagamento: 'pix' } : {}), regiao_id: repCat() || !regioes().length ? undefined : ehEcom(d) ? null : (regOrc(d) || {}).id || null, id: d.id || '', prospect_id: d.prospect_id, ligacao_id: d.ligacao_id || '', situacao: d.situacao, validade: d.validade || '', obs: d.obs, motivo: d.situacao === 'nao_concluido' ? d.motivo : '', motivo_detalhe: d.situacao === 'nao_concluido' ? d.motivo_detalhe : '',
  itens: d.itens.filter(i => i.produto_id || (i.descricao || '').trim()).map(i => ({ produto_id: i.produto_id, descricao: i.descricao.trim(), codigo: i.codigo, quantidade: Math.round(+i.quantidade), preco_unit: +i.preco_unit || 0, meta_semanal: ehEcom(d) && !!i.meta_semanal })) });

/* gaveta do orçamento */
function dOrcamento(dr, u) {
  const d = dr.draft, p = prospectDe(d.prospect_id); if (!p) return '';
  const so = !podeOrc(d, u), adm = u.papel === 'admin';
  return `<h2 class="dt">${d.id ? `Orçamento nº ${esc(d.numero)}` : 'Novo orçamento'}</h2>
  <p class="note"><button class="linkbtn" data-act="abrir-prospect" data-id="${esc(p.id)}"><b>${esc(p.loja)}</b></button> · ${esc(p.cidade)}/${esc(p.uf)}${p.comprador ? ' · ' + esc(p.comprador) : ''}
    ${d.id ? `<br>Feito em ${dataBR(diaDe(d.criado_em))} por ${esc(nomeVend(d.vendedor_id))}` : ''}</p>
  ${d.id && fechadoOrc(d) ? histOrc(d) : so ? '<p class="note">Só quem fez o orçamento ou a administração pode alterá-lo.</p>' : ''}
  ${orcEditor(d, 'dr', so)}
  <p class="err" role="alert" ${dr.erro ? '' : 'hidden'}>${esc(dr.erro || '')}</p>
  <div class="foot">${so ? '' : `<button class="btn" data-act="orc-salvar">${d.id ? 'Salvar orçamento' : 'Criar orçamento'}</button>`}
    ${d.id ? `<a class="btn ghost" href="https://wa.me/55${esc(p.telefone)}?text=${encodeURIComponent(textoOrc(d, p))}" target="_blank" rel="noopener">Enviar pelo WhatsApp</a>` : ''}
    ${d.id ? `<button class="btn ghost" data-act="oe-abrir" data-id="${esc(d.id)}">${fechadoOrc(d) ? 'Abrir completo (PDF)' : 'Abrir completo (PDF e fechar)'}</button>` : ''}
    <button class="btn ghost" data-act="fechar">Fechar</button>
    ${adm && d.id && !fechadoOrc(d) ? `<button class="btn danger" data-act="orc-apagar" data-confirm="Confirmar: apagar orçamento">Apagar</button>` : ''}</div>`;
}
// quem fechou e quem reabriu, com data, hora, forma de pagamento e valor (vem do banco: a tela só mostra)
const formaTxt = h => h.forma_pagamento === 'boleto' ? `boleto parcelado (${(h.boleto_dias || []).join('/')} dias)` : h.forma_pagamento === 'pix' ? (Number(h.desconto_pct) > 0 ? `PIX com ${PIX_DESC}% de desconto` : 'PIX') : 'forma de pagamento a combinar';
function histOrc(d) {
  const h = (orcDe(d.id) || {}).historico || []; if (!h.length) return '';
  return `<div class="note" id="histOrc" style="margin:0 0 12px">${h.map(x => `<div><b>${x.acao === 'fechado' ? 'Fechado' : 'Reaberto'}</b> em ${dtHora(x.em)} por <b>${esc(x.por_nome || '—')}</b>${x.acao === 'fechado' ? `: ${esc(formaTxt(x))}, total de <b>${brl(x.total)}</b>` : ''}</div>`).join('')}</div>`;
}
function textoOrc(d, p) {
  return [`Olá${p.comprador ? ', ' + p.comprador : ''}! Segue o orçamento nº ${d.numero} da JCN Gourmet:`, '']
    .concat(d.itens.filter(i => i.descricao).map(i => `• ${i.quantidade}× ${i.descricao}${i.codigo ? ' (' + i.codigo + ')' : ''}: ${brl(i.quantidade * i.preco_unit)}`))
    .concat([''], descPctOrc(d) ? [`Subtotal: ${brl(subtotalOrc(d))}`, `Desconto PIX (${PIX_DESC}%): − ${brl(descontoOrc(d))}`] : [], [`Total: ${brl(totalOrc(d))}`], d.validade ? [`Válido até ${dataBR(d.validade)}.`] : [], d.obs ? [d.obs] : []).join('\n');
}

/* lista de orçamentos (tela de ligações e ficha da loja) */
function tabelaOrcs(lista, mostraLoja) {
  return `<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Nº</th><th>Data</th>${mostraLoja ? '<th>Loja</th>' : ''}<th>Vendedor</th><th>Itens</th><th class="num">Total</th><th>Situação</th></tr></thead><tbody>
    ${lista.map(o => { const p = prospectDe(o.prospect_id) || {}; return `<tr><td><button class="linkbtn" data-act="abrir-orc" data-id="${esc(o.id)}"><b>${esc(o.numero)}</b></button></td><td>${dataBR(diaDe(o.criado_em))}</td>
      ${mostraLoja ? `<td><button class="linkbtn" data-act="abrir-orc" data-id="${esc(o.id)}"><b>${esc(p.loja || '—')}</b></button><div class="note">${esc(p.cidade || '')}${p.uf ? '/' + esc(p.uf) : ''}</div></td>` : ''}
      <td>${esc(nomeVend(o.vendedor_id))}</td><td class="trat">${esc(resumoItens(o))}</td><td class="num">${brl(totalOrc(o))}</td>
      <td>${chipOrc(o.situacao)}${o.motivo ? `<div class="note">${esc(MOTIVOS[o.motivo] || '')}</div>` : ''}</td></tr>`; }).join('')}</tbody></table></div>`;
}
function painelOrcs(u) {
  if (crm().indisponivel) return '';
  const f = ui.orcF || 'aberto', adm = u.papel === 'admin', base = orcs().filter(o => adm || o.vendedor_id === u.id);
  const lista = base.filter(o => f === 'todos' || o.situacao === f).slice(0, 60);
  const n = k => base.filter(o => o.situacao === k).length;
  return `<div class="panel" id="painelOrc"><div class="galtop" style="margin:0 0 10px"><h2 style="margin:0">${adm ? 'Orçamentos da equipe' : 'Meus orçamentos'}</h2>
      <button class="btn ghost sm" data-act="nav" data-view="orcamentos">Ver todos e gerar PDF</button></div>
    ${avisoOrc()}
    <div class="bar" role="group" aria-label="Situação dos orçamentos">${[['aberto', 'Em aberto'], ['nao_concluido', 'Não fechados'], ['concluido', 'Fechados'], ['todos', 'Todos']].map(([k, t]) =>
      `<button class="btn sm ${f === k ? '' : 'ghost'}" data-act="orc-f" data-f="${k}">${t} (${k === 'todos' ? base.length : n(k)})</button>`).join('')}</div>
    ${lista.length ? tabelaOrcs(lista, true) : `<p class="note" style="margin:0">${base.length ? 'Nenhum orçamento nesta situação.' : 'Nenhum orçamento ainda. Use "Adicionar orçamento" ao registrar uma ligação.'}</p>`}</div>`;
}

/* relatório: orçamentos do período (administração) */
function relOrcs(de, ate, r) {
  if (crm().orcIndisponivel) return `<div class="panel"><h2>Orçamentos</h2>${avisoOrc()}</div>`;
  const ls = orcs().filter(o => { const d = diaDe(o.criado_em), p = prospectDe(o.prospect_id) || {}; return d >= de && d <= ate && (!r.vendedor || o.vendedor_id === r.vendedor) && (!r.cidade || (p.cidade + '/' + p.uf) === r.cidade); });
  if (!ls.length) return `<div class="panel" id="relOrc"><h2>Orçamentos</h2><p class="note" style="margin:0">Nenhum orçamento neste período.</p></div>`;
  const soma = k => ls.filter(o => !k || o.situacao === k).reduce((s, o) => s + totalOrc(o), 0), conta = k => ls.filter(o => o.situacao === k).length;
  const nc = ls.filter(o => o.situacao === 'nao_concluido'), mot = Object.keys(MOTIVOS).map(k => [k, nc.filter(o => o.motivo === k)]).filter(x => x[1].length).sort((a, b) => b[1].length - a[1].length);
  const tile = (rot, v, sub) => `<div class="tile"><span class="t-rot">${rot}</span><b class="t-val">${v}</b><span class="t-sub">${sub}</span></div>`;
  return `<div class="panel" id="relOrc"><h2>Orçamentos</h2>
    <div class="tiles">${tile('Orçamentos', ls.length, brl(soma()) + ' no total')}${tile('Fechados', conta('concluido'), brl(soma('concluido')))}
      ${tile('Não fechados', conta('nao_concluido'), brl(soma('nao_concluido')))}${tile('Em aberto', conta('aberto'), brl(soma('aberto')))}</div>
    ${mot.length ? `<h3>Por que não fecharam</h3><div class="tbl-wrap"><table class="tbl" id="relMotivos"><thead><tr><th>Motivo</th><th class="num">Orçamentos</th><th class="num">Valor</th><th>O que foi escrito</th></tr></thead><tbody>
      ${mot.map(([k, os]) => `<tr><td><b>${esc(MOTIVOS[k])}</b></td><td class="num">${os.length}</td><td class="num">${brl(os.reduce((s, o) => s + totalOrc(o), 0))}</td>
        <td class="trat">${os.filter(o => o.motivo_detalhe).slice(0, 3).map(o => `<button class="linkbtn" data-act="abrir-orc" data-id="${esc(o.id)}">nº ${esc(o.numero)}</button> ${esc(o.motivo_detalhe)}`).join('<br>')}</td></tr>`).join('')}</tbody></table></div>` : ''}
    <h3>Orçamentos do período</h3>${tabelaOrcs(ls.slice(0, 200), true)}
    <div class="bar" style="margin:10px 0 0"><button class="btn ghost sm" data-act="orc-csv">Baixar orçamentos em planilha</button></div></div>`;
}
/* ---------- ações ---------- */
Object.assign(acts, {
  'lig-orc': () => { if (!ui.lig.orc) ui.lig.orc = novoOrc(); renderApp(); const s = $('#orcLig'); if (s) s.scrollIntoView({ block: 'start' }); },
  'lig-orc-tirar': () => { delete ui.lig.orc; renderApp(); },
  'orc-aba': e => { const d = orcDraft(e.dataset.onde); if (!d) return; d.aba = e.dataset.aba; redesenharOrc(e.dataset.onde); },
  'orc-item-add': e => { const d = orcDraft(e.dataset.onde); if (!d) return; d.itens.push(itemVazio()); redesenharOrc(e.dataset.onde); },
  'orc-item-rem': e => { const d = orcDraft(e.dataset.onde); if (!d) return; d.itens.splice(+e.dataset.i, 1); d.avisoTab = ''; redesenharOrc(e.dataset.onde); },
  'orc-novo': e => { ui.drawer = { tipo: 'orcamento', draft: novoOrc(e.dataset.id) }; renderDrawer(); },
  'abrir-orc': e => { const o = orcDe(e.dataset.id); if (!o) return; ui.drawer = { tipo: 'orcamento', draft: rascunhoOrc(o) }; renderDrawer(); },
  'orc-f': e => { ui.orcF = e.dataset.f; renderApp(); },
  'orc-reg-aplicar': e => { const onde = e.dataset.onde, d = orcDraft(onde); if (!d) return; if (ehEcom(d)) return; const pct = pctOrc(d, onde);
    d.itens.forEach(i => { const p = i.produto_id && prod(i.produto_id); if (p && p.preco > 0) i.preco_unit = comPct(p.preco, pct); }); redesenharOrc(onde); toast('Preços atualizados para a região do cliente.'); },
  'orc-salvar': async () => {
    const dr = ui.drawer, d = dr.draft, u = eu(); if (!podeOrc(d, u) || ui.ocupado) return;
    const m = problemaOrc(d); if (m) { dr.erro = m; if (/motivo/.test(m)) d.aba = 'motivo'; return renderDrawer(); }
    ui.ocupado = true;
    try { const r = await API.salvarOrcamento(corpoOrc(d)); const o = orcDe(r.id); dr.draft = o ? rascunhoOrc(o) : d; dr.erro = ''; refresh(); toast(d.id ? 'Orçamento salvo.' : `Orçamento nº ${r.numero} criado.`); }
    catch (err) { dr.erro = msgErro(err); renderDrawer(); } finally { ui.ocupado = false; }
  },
  'orc-apagar': async () => { if (eu().papel !== 'admin') return; try { await API.apagarOrcamento(ui.drawer.draft.id); fecharDrawer(); renderApp(); toast('Orçamento apagado.'); } catch (err) { toast(msgErro(err)); } },
  'orc-csv': () => { const r = ui.relLig || {}, [de, ate] = faixaLig(r.per || 'semana');
    baixarCSV('orcamentos.csv', [['Nº', 'Data', 'Vendedor', 'Loja', 'Cidade', 'UF', 'Telefone', 'Itens', 'Total', 'Situação', 'Motivo', 'Por que não foi concluído', 'Válido até', 'Observações']]
      .concat(orcs().filter(o => { const d = diaDe(o.criado_em), p = prospectDe(o.prospect_id) || {}; return d >= de && d <= ate && (!r.vendedor || o.vendedor_id === r.vendedor) && (!r.cidade || (p.cidade + '/' + p.uf) === r.cidade); })
        .map(o => { const p = prospectDe(o.prospect_id) || {}; return [o.numero, dataBR(diaDe(o.criado_em)), nomeVend(o.vendedor_id), p.loja, p.cidade, p.uf, telFmt(p.telefone || ''), resumoItens(o), totalOrc(o).toFixed(2).replace('.', ','), SIT_ORC[o.situacao][0], MOTIVOS[o.motivo] || '', o.motivo_detalhe, o.validade ? dataBR(o.validade) : '', o.obs]; }))); }
});
const pk = e => { const d = orcDraft(e.dataset.onde); if (d && d.pick) d.pick.aviso = ''; return d && d.pick ? [d, d.pick] : [null, null]; };
const pkVolta = onde => { redesenharOrc(onde); const m = $(`#mont-${onde}`); if (m && m.getBoundingClientRect().top < 0) m.scrollIntoView({ block: 'start' }); };
Object.assign(acts, {
  'pk-ff': e => { const [d, k] = pk(e); if (!d) return; k[e.dataset.k] = e.dataset.v; redesenharOrc(e.dataset.onde); },
  'pk-cat': e => { const [d, k] = pk(e); if (!d) return; k.cat = e.dataset.id; redesenharOrc(e.dataset.onde); },
  'pk-modelo': e => { const [d, k] = pk(e); if (!d) return; Object.assign(k, { modelo: e.dataset.id, sel: '', forno: '', qtd: 1 }); pkVolta(e.dataset.onde); },
  'pk-fora': e => { const [d, k] = pk(e), p = prod(e.dataset.id); if (!d || !p) return; k.aviso = avisoForaEcom(rotulo(p)); redesenharOrc(e.dataset.onde); toast(`${rotulo(p)} não faz parte da tabela E-commerce.`); },
  'orc-meta': e => { const onde = e.dataset.onde, d = orcDraft(onde), it = d && d.itens[+e.dataset.i], p = it && prod(it.produto_id); if (!p || !ehEcom(d) || !podeOrc(d, eu()) || !(ecom()[p.id] || {}).metaPreco) return redesenharOrc(onde);
    it.meta_semanal = e.checked; it.meta_por_nome = e.checked ? eu().nome : ''; it.meta_em = ''; it.preco_unit = precoOrc(p, d, onde, e.checked); redesenharOrc(onde);
    toast(e.checked ? `Meta semanal: ${rotulo(p)} a ${brl(it.preco_unit)}.` : `Meta retirada: ${rotulo(p)} a ${brl(it.preco_unit)}.`); },
  'pk-voltar': e => { const [d, k] = pk(e); if (!d) return; k.modelo = ''; pkVolta(e.dataset.onde); },
  'pk-grelha': e => { const [d, k] = pk(e); if (!d) return; k.sel = e.dataset.id; redesenharOrc(e.dataset.onde); },
  'pk-forno': e => { const [d, k] = pk(e); if (!d) return; k.forno = e.dataset.id; redesenharOrc(e.dataset.onde); },
  'pk-qtd': e => { const [d, k] = pk(e); if (!d) return; k.qtd = Math.min(999, Math.max(1, (k.qtd || 1) + +e.dataset.d)); redesenharOrc(e.dataset.onde); },
  'pk-livre': e => { const d = orcDraft(e.dataset.onde); if (!d) return; d.itens = d.itens.filter(i => i.produto_id || (i.descricao || '').trim() || i.livre); d.itens.push({ ...itemVazio(), livre: true }); redesenharOrc(e.dataset.onde);
    const ins = $$(`[data-oi=descricao][data-onde="${e.dataset.onde}"]`); if (ins.length) ins[ins.length - 1].focus(); },
  'pk-add': e => {
    const [d, k] = pk(e); if (!d) return; const p = prod(k.sel); if (!p) return;
    if (semTabela(d, e.dataset.onde)) return toast(AVISO_TABELA);
    const ec = e.dataset.onde !== 'ped' && ehEcom(d); if (ec && !ecom()[p.id]) { k.modelo = ''; k.aviso = avisoForaEcom(rotulo(p)); return redesenharOrc(e.dataset.onde); }
    const q = k.qtd || 1, f = !ec && k.forno && prod(k.forno);
    if (e.dataset.onde === 'ped') {                                   // pedido: itens com o código e a quantidade
      if (!(p.preco > 0)) return;
      d.itens = d.itens.filter(i => i.produto);
      const por = x => { const ja = d.itens.find(i => i.produto === x.id); if (ja) ja.qtd = (+ja.qtd || 0) + q; else d.itens.push({ produto: x.id, qtd: q }); };
      por(p); if (f) por(f); Object.assign(k, { modelo: '', sel: '', forno: '', qtd: 1 });
      renderApp(); return toast(`${q} × ${rotulo(p)}${f ? ' + forno' : ''} no pedido.`);
    }
    d.itens = d.itens.filter(i => i.produto_id || (i.descricao || '').trim());
    const por = (x) => { const ja = d.itens.find(i => i.produto_id === x.id); if (ja) ja.quantidade = (+ja.quantidade || 0) + q; else d.itens.push({ produto_id: x.id, descricao: rotulo(x), codigo: x.codigo || '', quantidade: q, preco_unit: precoOrc(x, d, e.dataset.onde) }); };
    por(p); if (f) por(f);
    Object.assign(k, { modelo: '', sel: '', forno: '', qtd: 1 });
    redesenharOrc(e.dataset.onde); toast(`${q} × ${rotulo(p)}${f ? ' + forno' : ''} no orçamento.`);
  }
});
let tPk = null;
document.addEventListener('input', ev => { const t = ev.target; if (!t.dataset || t.dataset.pk !== 'busca') return; const d = orcDraft(t.dataset.onde); if (!d || !d.pick) return;
  d.pick.busca = t.value; d.pick.aviso = ''; clearTimeout(tPk); tPk = setTimeout(() => { const onde = t.dataset.onde; redesenharOrc(onde); const i = $(`[data-pk=busca][data-onde="${onde}"]`); if (i) { i.focus(); i.setSelectionRange(i.value.length, i.value.length); } }, 300); });
Object.assign(chgs, { 'orc-todos': e => { ui.orcTodos = e.checked; renderApp(); } });
// digitação nos campos do orçamento: guarda no rascunho; o total se atualiza sem redesenhar (para não perder o cursor)
function campoOrc(t, final) {
  const onde = t.dataset.onde, d = orcDraft(onde); if (!d) return;
  if (t.dataset.oe) {
    d[t.dataset.oe] = t.value;
    if (t.dataset.oe === 'motivo' && final) { if (t.value) d.situacao = 'nao_concluido'; else if (d.situacao === 'nao_concluido') d.situacao = 'aberto'; redesenharOrc(onde); }
    if (t.dataset.oe === 'motivo_detalhe' && final && t.value.trim() && d.situacao !== 'nao_concluido' && !d.motivo) { d.motivo = 'outro'; d.situacao = 'nao_concluido'; redesenharOrc(onde); }
    if (t.dataset.oe === 'situacao' && final) redesenharOrc(onde);
    return;
  }
  const it = d.itens[+t.dataset.i], k = t.dataset.oi; if (!it) return;
  if (k === 'produto_id') {
    if (!final) return;
    if (t.value === '__livre') Object.assign(it, { produto_id: '', descricao: '', codigo: '', livre: true });
    else { const p = prod(t.value); Object.assign(it, p ? { produto_id: p.id, descricao: rotulo(p), codigo: p.codigo || '', preco_unit: precoOrc(p, d, onde), livre: false } : itemVazio()); }
    return redesenharOrc(onde);
  }
  it[k] = k === 'descricao' ? t.value : t.value === '' ? '' : Number(t.value);
  const sub = t.closest('.orc-item') && t.closest('.orc-item').querySelector('.orc-sub'); if (sub) sub.textContent = brl((+it.quantidade || 0) * (+it.preco_unit || 0));
  const tot = $(`#orcTotais-${onde}`); if (tot) tot.outerHTML = totaisOrc(d, onde);
  if (onde === 'oe') planoNaTela(d);
}
document.addEventListener('input', ev => { const t = ev.target; if (t.dataset && (t.dataset.oe || t.dataset.oi)) campoOrc(t, false); });
// região do preço escolhida no orçamento: os itens do cadastro passam para a tabela + a % dela
Object.assign(acts, { 'orc-reg': e => { const onde = e.dataset.onde, d = orcDraft(onde); if (!d || !podeOrc(d, eu())) return;
  const nova = e.dataset.id, era = ehEcom(d); if (!(nova === TAB_ECOM.id ? podeEcom() : regioes().some(r => r.id === nova))) return;
  d.avisoTab = '';
  if (nova === TAB_ECOM.id) {                                       // só entra na E-commerce com todos os itens da tabela dela
    const fora = d.itens.filter(i => (i.produto_id || i.livre || (i.descricao || '').trim()) && !ecom()[i.produto_id]);
    if (fora.length) { d.avisoTab = `Para usar a tabela E-commerce, tire antes ${fora.length > 1 ? 'os itens que não fazem' : 'o item que não faz'} parte dela: ${fora.map(i => i.descricao || 'item avulso').join(', ')}.`; redesenharOrc(onde); return toast('Há produto que não faz parte da tabela E-commerce.'); }
    if (d.pick) Object.assign(d.pick, { modelo: '', sel: '', forno: '', busca: '' });
  }
  d.regiao = nova; d.erro = ''; if (ui.drawer && ui.drawer.draft === d) ui.drawer.erro = ''; const ec = ehEcom(d);
  if (ec !== era) {                                                 // E-commerce: só PIX, sem os 5%. Saindo dela, o PIX volta a ter o desconto
    d.itens.forEach(i => { i.meta_semanal = false; i.meta_por_nome = ''; i.meta_em = ''; });
    if (ec) { if (d.cliente) { d.forma = 'pix'; d.dias = []; } d.desconto_pct = 0; } else if (d.cliente) d.desconto_pct = d.forma === 'pix' ? PIX_DESC : 0;
    d.fechando = false; d.fecha = null; if (d.pick) d.pick.aviso = '';
  }
  d.itens.forEach(i => { const p = i.produto_id && prod(i.produto_id); if (p && (ec || era || p.preco > 0)) i.preco_unit = precoOrc(p, d, onde, i.meta_semanal); });
  redesenharOrc(onde); toast(`Tabela de Preço: ${regOrc(d).nome}.`); } });
document.addEventListener('change', ev => { const t = ev.target; if (t.dataset && (t.dataset.oe || t.dataset.oi)) campoOrc(t, true); });
