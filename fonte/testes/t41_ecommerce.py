# Tabela E-commerce no orçamento (atualização 28): preço fechado, só os 10 produtos, meta semanal, só PIX sem os 5% e permissão por usuário
import sys, subprocess, urllib.error; sys.path.insert(0, '/home/claude/real/testes')
from base import *
srv = subir()
def conta(nome, email, papel, senha):
    banco(f"insert into auth.users (email, encrypted_password, email_confirmed_at) values ('{email}', crypt('{senha}', gen_salt('bf', 4)), now())")
    banco(f"insert into perfis (id, nome, email, papel, empresa) select id, '{nome}', email, '{papel}', 'JCN Gourmet' from auth.users where email = '{email}'")
conta('Marina Tavares', 'marina@jcn.test', 'vendedor', 'Marina#2026'); conta('Admin Katia', 'katia@jcn.test', 'admin', 'Katia#2026')
banco("update perfis set pode_ecommerce = true where email in ('admin@jcn.test', 'katia@jcn.test')")
K = 'sb_publishable_teste'
def http(caminho, token, corpo=None, metodo='GET'):
    rq = urllib.request.Request(B + caminho, data=json.dumps(corpo).encode() if corpo is not None else None, method=metodo, headers={'apikey': K, 'Authorization': 'Bearer ' + token, 'Content-Type': 'application/json', 'Prefer': 'return=representation'})
    try: r = urllib.request.urlopen(rq); t = r.read(); return r.status, json.loads(t) if t else None
    except urllib.error.HTTPError as e: return e.code, e.read().decode()[:400]
def tok(e, s):
    rq = urllib.request.Request(B + 'auth/v1/token?grant_type=password', data=json.dumps({'email': e, 'password': s}).encode(), method='POST', headers={'apikey': K, 'Content-Type': 'application/json'})
    return json.loads(urllib.request.urlopen(rq).read())['access_token']
rpc = lambda f, t, c: http('rest/v1/rpc/' + f, t, c, 'POST')
P = dict(x.split('|') for x in banco('select codigo, id from produtos where codigo is not null').split('\n'))
it = lambda c, q=1, preco=1, **k: {'produto_id': P[c], 'descricao': c, 'codigo': c, 'quantidade': q, 'preco_unit': preco, **k}
def salvar(t, itens, **k): return rpc('salvar_orcamento', t, {'p': {'cliente_nome': 'Loja virtual', 'tabela': 'ecommerce', 'forma_pagamento': 'pix', 'itens': itens, **k}})
grav = lambda i: banco(f"select coalesce(tabela, '-') || '|' || forma_pagamento || '|' || desconto_pct || '|' || subtotal || '|' || total from orcamentos where id = '{i}'")
itens = lambda i: banco(f"select string_agg(codigo || ':' || preco_unit || ':' || meta_semanal || ':' || coalesce(meta_por_nome, '-'), ' ' order by ordem) from orcamento_itens where orcamento_id = '{i}'")
LISTA = {'FF955': 255, 'FF953': 425, 'F01BCAN': 60, 'P-30': 180.5, 'P-60': 260, 'BQA33CE-BR': 54, 'BQA33CE-PT': 54, 'CAB-02': 60, 'PRAT-3': 54, 'FD004': 55}
foto = lambda pg, n: pg.screenshot(path=R + f'/testes/shots/t41_{n}.png', full_page=True)
try:
  dav, kat, mar = tok('admin@jcn.test', 'Admin#2026'), tok('katia@jcn.test', 'Katia#2026'), tok('marina@jcn.test', 'Marina#2026')
  # ---------- banco
  ok({l.split('|')[0]: float(l.split('|')[1]) for l in banco('select p.codigo, e.preco from ecommerce_precos e join produtos p on p.id = e.produto_id').split('\n')} == LISTA, 'os 10 códigos e preços')
  ok(banco("select string_agg(p.codigo || ':' || e.meta_qtd || ':' || e.meta_preco, ' ' order by e.ordem) from ecommerce_precos e join produtos p on p.id = e.produto_id where e.meta_preco is not null") == 'FF955:30:230.00 FF953:70:398.00 P-60:200:230.00', 'meta só nos 3 itens')
  st, r = salvar(dav, [it(c, preco=9999) for c in LISTA], desconto_pct=5); a = r['id']
  ok(grav(a) == f'ecommerce|pix|0.00|{sum(LISTA.values()):.2f}|{sum(LISTA.values()):.2f}', 'preço fechado mesmo mandando outro preço, sem os 5%: ' + grav(a))
  st, r = salvar(dav, [it('FF955'), it('FF011')]); ok(st >= 400 and 'não faz parte da tabela E-commerce' in r, 'banco bloqueia produto de fora: ' + str(r)[:120])
  st, r = salvar(dav, [{'descricao': 'Frete', 'quantidade': 1, 'preco_unit': 5}]); ok(st >= 400 and 'não faz parte' in r, 'banco bloqueia item avulso')
  for f, x in (('boleto', {'boleto_dias': [30]}), ('a_combinar', {})):
    st, r = salvar(dav, [it('FF955')], forma_pagamento=f, **x); ok(st >= 400 and 'somente PIX' in r, f'banco bloqueia {f}')
  st, r = salvar(dav, [it('FF955', meta_semanal=True), it('P-60', meta_semanal=True), it('FF953')]); m = r['id']
  ok(itens(m).lower() == 'ff955:230.00:true:administração jcn p-60:230.00:true:administração jcn ff953:425.00:false:-', 'meta com quem assinalou: ' + itens(m))
  em = banco(f"select max(meta_em) from orcamento_itens where orcamento_id = '{m}'")
  st, r = salvar(kat, [it('FF955', meta_semanal=True, meta_por_nome='Falso'), it('P-60'), it('FF953', meta_semanal=True)], id=m); x = itens(m).upper()
  ok(st == 200 and 'FF955:230.00:TRUE:ADMINISTRAÇÃO JCN' in x and 'P-60:260.00:FALSE:-' in x and 'FF953:398.00:TRUE:ADMIN KATIA' in x, 'outra pessoa salva: a meta antiga mantém o autor e a nova grava quem assinalou: ' + x)
  st, r = salvar(dav, [it('P-30', meta_semanal=True)]); ok(st >= 400 and 'não tem preço de meta' in r, 'meta em item sem campanha: recusada')
  # por fora da função
  iid = banco(f"select id from orcamento_itens where orcamento_id = '{m}' and codigo = 'P-60'")
  http(f'rest/v1/orcamento_itens?id=eq.{iid}', dav, {'preco_unit': 1}, 'PATCH'); ok(banco(f"select preco_unit from orcamento_itens where id = '{iid}'") == '260.00', 'preço do item não muda por fora')
  st, r = http(f'rest/v1/orcamentos?id=eq.{m}', dav, {'forma_pagamento': 'boleto'}, 'PATCH'); ok(st >= 400, 'boleto por fora: recusado')
  st, r = http(f'rest/v1/orcamentos?id=eq.{m}', dav, {'desconto_pct': 5}, 'PATCH'); ok(st >= 400, '5% por fora: recusado')
  st, r = rpc('fechar_orcamento', dav, {'p_id': m, 'p': {'forma_pagamento': 'boleto', 'boleto_dias': [30]}}); ok(st >= 400 and 'somente PIX' in r, 'não fecha no boleto')
  antes = grav(m); st, r = rpc('fechar_orcamento', dav, {'p_id': m, 'p': {'forma_pagamento': 'pix'}}); ok(st == 200 and grav(m) == antes and '|0.00|' in antes, 'fecha no PIX sem os 5%: ' + grav(m))
  # permissão
  ok(http('rest/v1/ecommerce_precos?select=*', mar)[1] == [] and len(http('rest/v1/ecommerce_precos?select=*', kat)[1]) == 10, 'vendedora não lê a tabela; Katia lê')
  st, r = salvar(mar, [it('FF955')]); ok(st >= 400 and 'permissão' in r, 'vendedora sem permissão: recusado')
  VID = banco("select id from perfis where email = 'marina@jcn.test'")
  http(f'rest/v1/perfis?id=eq.{VID}', mar, {'pode_ecommerce': True}, 'PATCH'); ok(banco(f"select pode_ecommerce from perfis where id = '{VID}'") == 'f', 'vendedora não libera a si mesma')
  st, r = rpc('salvar_orcamento', mar, {'p': {'cliente_nome': 'Comum', 'forma_pagamento': 'pix', 'desconto_pct': 5, 'itens': [{'descricao': 'X', 'quantidade': 2, 'preco_unit': 100, 'meta_semanal': True}]}}); c = r['id']
  ok(grav(c) == '-|pix|5.00|200.00|190.00' and itens(c) is not None and banco(f"select meta_semanal from orcamento_itens where orcamento_id = '{c}'") == 'f', 'orçamento comum continua com os 5%: ' + grav(c))
  st, r = http(f'rest/v1/orcamentos?id=eq.{c}', mar, {'tabela': 'ecommerce', 'desconto_pct': 0}, 'PATCH'); ok(st >= 400, 'vendedora não troca a tabela por fora')
  # tela antiga (sem o campo tabela) não tira o orçamento da E-commerce
  st, r = rpc('salvar_orcamento', dav, {'p': {'id': a, 'cliente_nome': 'Loja virtual', 'forma_pagamento': 'pix', 'desconto_pct': 5, 'itens': [it('FF955')]}}); ok(grav(a) == 'ecommerce|pix|0.00|255.00|255.00', 'sem o campo tabela: continua E-commerce ' + grav(a))
  # ---------- tela
  with sync_playwright() as p:
    br = p.chromium.launch(); pg, errs = pagina(br, accept_downloads=True); pg.set_default_timeout(6000); W = lambda ms=350: pg.wait_for_timeout(ms)
    pg.goto(B); W(1200); entrar(pg, 'vendas', 'marina@jcn.test', 'Marina#2026'); ir(pg, 'orcamentos'); pg.click('[data-act=oe-novo]'); W()
    ok('E-commerce' not in pg.inner_text('#painelTabela') and pg.locator('#painelTabela [data-act=orc-reg]').count() == 7, 'vendedora não vê a tabela E-commerce'); foto(pg, 'vendedora'); sair(pg)
    entrar(pg, 'vendas', 'admin@jcn.test', 'Admin#2026'); ir(pg, 'orcamentos'); pg.click('[data-act=oe-novo]'); W()
    ok(pg.locator('#painelTabela [data-act=orc-reg]').all_inner_texts()[-1] == 'E-commerce' and pg.locator('#painelTabela [data-act=orc-reg]').count() == 8, 'E-commerce junto das 7 tabelas')
    pg.fill('[data-oc=nome]', 'Loja Virtual Teste'); pg.fill('[data-oc=cidade]', 'Catanduva/SP'); pg.press('[data-oc=cidade]', 'Tab'); W()
    ec = '#painelTabela [data-act=orc-reg][data-id=ecommerce]'
    # produto comum no orçamento: não deixa trocar para E-commerce
    pg.click('#painelTabela [data-act=orc-reg]:has-text("Sudeste - SP")'); W(); pg.fill('#mont-oe [data-pk=busca]', 'FD001'); W(700); pg.click('#mont-oe .pk-card >> nth=0'); W(); pg.click('#mont-oe [data-act=pk-add]'); W()
    pg.click(ec); W(); ok('tire antes o item' in pg.inner_text('#painelTabela') and pg.locator(ec + '.on').count() == 0, 'item de fora impede a troca, com aviso'); foto(pg, 'troca')
    pg.click('[data-act=orc-item-rem]'); W(); pg.click(ec); W()
    cards = pg.locator('#mont-oe .pk-card').all_inner_texts(); br_ = lambda v: f'R$ {v:.2f}'.replace('.', ',')
    ok(len(cards) == 10 and all(any(c in x and br_(v) in x.replace('\xa0', ' ') for x in cards) for c, v in LISTA.items()), 'só os 10 produtos, com os preços fechados'); foto(pg, 'tabela')
    ok(pg.locator('#mont-oe [data-act=pk-livre]').count() == 0, 'sem item avulso')
    ok(pg.locator('input[name=oeforma]').count() == 1 and pg.is_checked('input[name=oeforma][value=pix]') and pg.locator('#pixSemDesc').count() == 0, 'pagamento só PIX')
    pg.fill('#mont-oe [data-pk=busca]', 'FF011'); W(700); pg.click('.pk-fora .pk-card >> nth=0'); W()
    ok('não faz parte da tabela E-commerce' in pg.inner_text('#pkAviso') and pg.locator('.orc-item').count() == 0, 'bloqueio: ' + pg.inner_text('#pkAviso')); foto(pg, 'bloqueio')
    for c, q in (('FF955', 30), ('FF953', 2), ('P-60', 1), ('CAB-02', 1)):
      pg.fill('#mont-oe [data-pk=busca]', c); W(700); pg.click('#mont-oe .pk-grid:not(.pk-fora) .pk-card >> nth=0'); W()
      ok(pg.locator('#mont-oe [data-act=pk-forno]').count() == 0 and pg.locator('#mont-oe [data-act=pk-grelha]').count() == 0, c + ': sem forno e sem outra grelha')
      pg.click('#mont-oe [data-act=pk-add]'); W()
      n = pg.locator('.orc-item').count() - 1; pg.fill(f'[data-oi=quantidade][data-i="{n}"]', str(q)); W(100)
    pg.fill('#mont-oe [data-pk=busca]', ''); W(700)
    ok(pg.locator('.orc-item [data-act=orc-meta]').count() == 3 and pg.locator('[data-oi=preco_unit]:not([disabled])').count() == 0, 'Meta semanal nos 3 itens e preço travado')
    pg.check('[data-act=orc-meta][data-i="0"]'); W(); pg.check('[data-act=orc-meta][data-i="2"]'); W()
    tot = 230 * 30 + 425 * 2 + 230 + 60
    ok(pg.input_value('[data-oi=preco_unit][data-i="0"]') == '230' and pg.inner_text('#orcTotal-oe') == 'R$ 8.040,00' and tot == 8040 and pg.locator('#orcDesconto-oe').count() == 0, 'total com meta, sem desconto: ' + pg.inner_text('#orcTotal-oe'))
    pg.click('[data-act=oe-salvar]'); parado(pg, 900); o = banco('select id from orcamentos order by criado_em desc limit 1')
    ok(grav(o) == 'ecommerce|pix|0.00|8040.00|8040.00', 'gravado: ' + grav(o)); ok('Preço de meta assinalado por' in pg.inner_text('.orc-item >> nth=0'), 'mostra quem assinalou: ' + pg.inner_text('.orc-item >> nth=0 >> .orc-meta')); foto(pg, 'meta')
    pg.click('[data-act=oe-voltar]'); W(); pg.reload(); W(1500); ir(pg, 'orcamentos'); pg.click('[data-act=oe-abrir] >> nth=0'); W(500)
    ok(pg.locator(ec + '.on').count() == 1 and pg.is_checked('[data-act=orc-meta][data-i="0"]') and pg.inner_text('#orcTotal-oe') == 'R$ 8.040,00', 'reaberto igual')
    # sai para outra tabela e volta
    pg.click('#painelTabela [data-act=orc-reg]:has-text("Colaborador")'); W()
    b955 = float(banco(f"select valor from precos where produto_id = '{P['FF955']}'"))
    ok(abs(float(pg.input_value('[data-oi=preco_unit][data-i="0"]')) - round(b955 * .95 + 1e-9, 2)) < .011 and pg.locator('[data-act=orc-meta]').count() == 0 and pg.locator('input[name=oeforma]').count() == 3 and pg.locator('#orcDesconto-oe').count() == 1, 'Colaborador: preço do cadastro -5%, três condições e PIX com os 5%')
    pg.click(ec); W(); ok(pg.locator('#orcDesconto-oe').count() == 0 and pg.input_value('[data-oi=preco_unit][data-i="0"]') == '255' and not pg.is_checked('[data-act=orc-meta][data-i="0"]'), 'de volta: preço fechado, meta desmarcada')
    pg.check('[data-act=orc-meta][data-i="0"]'); W(); pg.check('[data-act=orc-meta][data-i="2"]'); W()
    with pg.expect_download(timeout=30000) as dl: pg.click('.oe-acoes [data-act=oe-pdf]')
    txt = subprocess.run(['pdftotext', '-layout', dl.value.path(), '-'], capture_output=True, text=True).stdout
    ok('8.040,00' in txt and 'Desconto' not in txt and '% de desconto' not in txt and 'PIX' in txt, 'PDF: PIX, sem desconto')
    # catálogo: produto de fora
    ir(pg, 'catalogo'); pg.fill('#bv', 'FD001'); pg.press('#bv', 'Tab'); W(700); pg.click('.cards [data-act=add-ao-pedido] >> nth=0'); W(200); av = toast(pg); ir(pg, 'orcamentos'); W()
    ok('não faz parte da tabela E-commerce' in av and pg.locator('.orc-item').count() == 4, 'catálogo também bloqueia: ' + av)
    pg.click('[data-act=oe-fechar]'); W(); ok(pg.locator('input[name=fcforma]').count() == 1 and pg.inner_text('#fcTotal') == 'R$ 8.040,00', 'fechar: só PIX, mesmo total'); foto(pg, 'fechar')
    pg.click('[data-act=oe-fechar-ok]'); parado(pg, 1200); ok(banco(f"select situacao from orcamentos where id = '{o}'") == 'concluido' and grav(o) == 'ecommerce|pix|0.00|8040.00|8040.00', 'fechado: ' + grav(o))
    # usuários: a administração libera a vendedora
    ir(pg, 'usuarios'); foto(pg, 'usuarios'); ok(pg.locator('tr:has-text("usa a tabela E-commerce")').count() == 2, 'lista: só os dois administradores')
    pg.click(f'[data-act=user-editar][data-id="{VID}"]'); W(); ok(not pg.is_checked('#nuEcom'), 'vendedora começa sem a permissão'); pg.screenshot(path=R + '/testes/shots/t41_permissao.png')
    pg.check('#nuEcom'); pg.click('[data-act=user-add]'); parado(pg, 900); ok(banco(f"select pode_ecommerce from perfis where id = '{VID}'") == 't', 'permissão ligada pela tela'); sair(pg)
    entrar(pg, 'vendas', 'marina@jcn.test', 'Marina#2026'); ir(pg, 'orcamentos'); pg.click('[data-act=oe-novo]'); W(); ok(pg.locator(ec).count() == 1, 'vendedora liberada vê a tabela')
    pg.fill('[data-oc=nome]', 'Loja da Marina'); pg.click(ec); W(); pg.click('#mont-oe .pk-card >> nth=0'); W(); pg.click('#mont-oe [data-act=pk-add]'); W(); pg.click('[data-act=oe-salvar]'); parado(pg, 900)
    banco(f"update perfis set pode_ecommerce = false where id = '{VID}'"); pg.reload(); W(1500); ir(pg, 'orcamentos'); pg.click('[data-act=oe-abrir] >> nth=0'); W()
    ok(pg.locator('[data-act=oe-salvar]').count() == 0 and 'só para consulta' in pg.inner_text('#painelTabela'), 'permissão retirada: orçamento só para consulta')
    ok(not errs, 'sem erro no console: ' + ' | '.join(errs[:3])); br.close()
finally:
  srv.terminate()
print(F); print('\nFALHAS:', ', '.join(F) if F else 'nenhuma')
