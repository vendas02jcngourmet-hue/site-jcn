# Fechar orçamento (atualização 26): só marca como fechado, com registro; trava para todos; só a administração reabre; PDF na condição do fechamento
import sys, subprocess, urllib.error; sys.path.insert(0, '/home/claude/real/testes')
from base import *
srv = subir()
def conta(nome, email, papel, senha):
    banco(f"insert into auth.users (email, encrypted_password, email_confirmed_at) values ('{email}', crypt('{senha}', gen_salt('bf', 4)), now())")
    banco(f"insert into perfis (id, nome, email, papel, empresa) select id, '{nome}', email, '{papel}', 'JCN Gourmet' from auth.users where email = '{email}'")
conta('Marina Tavares', 'marina@jcn.test', 'vendedor', 'Marina#2026'); conta('Bruno Castro', 'bruno@jcn.test', 'vendedor', 'Bruno#2026')
K = 'sb_publishable_teste'
def http(caminho, token, corpo=None, metodo='GET'):
    rq = urllib.request.Request(B + caminho, data=json.dumps(corpo).encode() if corpo is not None else None, method=metodo, headers={'apikey': K, 'Authorization': 'Bearer ' + token, 'Content-Type': 'application/json', 'Prefer': 'return=representation'})
    try: r = urllib.request.urlopen(rq); t = r.read(); return r.status, json.loads(t) if t else None
    except urllib.error.HTTPError as e: return e.code, e.read().decode()[:300]
def tok(e, s):
    rq = urllib.request.Request(B + 'auth/v1/token?grant_type=password', data=json.dumps({'email': e, 'password': s}).encode(), method='POST', headers={'apikey': K, 'Content-Type': 'application/json'})
    return json.loads(urllib.request.urlopen(rq).read())['access_token']
rpc = lambda f, t, c: http('rest/v1/rpc/' + f, t, c, 'POST')
def novo(t, forma='a_combinar', **k):
    st, r = rpc('salvar_orcamento', t, {'p': {'cliente_nome': 'Cliente ' + forma, 'forma_pagamento': forma, 'itens': [{'descricao': 'Fogão', 'quantidade': 2, 'preco_unit': 100}], **k}}); assert st == 200, r; return r['id']
grav = lambda i: banco(f"select situacao || '|' || forma_pagamento || '|' || desconto_pct || '|' || subtotal || '|' || total || '|' || (fechado_em is not null)::text || '|' || (pedido_id is null)::text from orcamentos where id = '{i}'")
hist = lambda i: banco(f"select string_agg(acao || '/' || por_nome || '/' || forma_pagamento || '/' || total || '/' || (em > now() - interval '5 minutes')::text, ' ; ' order by id) from orcamento_historico where orcamento_id = '{i}'")
nada = lambda: banco('select (select count(*) from pedidos) + (select count(*) from itens_pedido) + (select count(*) from parcelas_boleto)') == '0'
def pdf(pg):
    with pg.expect_download(timeout=30000) as d: pg.click('.oe-acoes [data-act=oe-pdf]')
    return subprocess.run(['pdftotext', '-layout', d.value.path(), '-'], capture_output=True, text=True).stdout
try:
  mar, bru, adm = tok('marina@jcn.test', 'Marina#2026'), tok('bruno@jcn.test', 'Bruno#2026'), tok('admin@jcn.test', 'Admin#2026')
  # ---------- banco: valores por condição
  a = novo(mar); st, r = rpc('fechar_orcamento', mar, {'p_id': a, 'p': {'forma_pagamento': 'pix'}}); ok(st == 200 and grav(a) == 'concluido|pix|5.00|200.00|190.00|true|true', 'a combinar fechado no PIX: 5%: ' + grav(a))
  b = novo(mar, 'pix', desconto_pct=5); rpc('fechar_orcamento', mar, {'p_id': b, 'p': {'forma_pagamento': 'boleto', 'boleto_dias': [30, 60]}}); ok(grav(b) == 'concluido|boleto|0.00|200.00|200.00|true|true', 'PIX fechado no boleto: sem desconto: ' + grav(b))
  c = novo(mar, 'pix'); rpc('fechar_orcamento', mar, {'p_id': c, 'p': {'forma_pagamento': 'pix'}}); ok(grav(c) == 'concluido|pix|0.00|200.00|200.00|true|true', 'PIX antigo sem desconto: fecha com o total que tinha: ' + grav(c))
  ok(hist(a) == 'fechado/MARINA TAVARES/pix/190.00/true', 'registro do fechamento: ' + hist(a))
  ok(nada(), 'nenhum pedido, item ou parcela criado')
  # ---------- travas
  corpo = {'p': {'id': a, 'cliente_nome': 'Mudou', 'itens': [{'descricao': 'x', 'quantidade': 1, 'preco_unit': 1}]}}
  for quem, t in (('vendedora', mar), ('administração', adm)):
    ok(rpc('salvar_orcamento', t, corpo)[0] >= 400 and http(f'rest/v1/orcamentos?id=eq.{a}', t, {'obs': 'x'}, 'PATCH')[0] >= 400 and http(f'rest/v1/orcamentos?id=eq.{a}', t, {'situacao': 'aberto'}, 'PATCH')[0] >= 400, quem + ' não muda orçamento fechado')
    ok(http(f'rest/v1/orcamento_itens?orcamento_id=eq.{a}', t, {'preco_unit': 1}, 'PATCH')[0] >= 400 and http(f'rest/v1/orcamento_itens?orcamento_id=eq.{a}', t, metodo='DELETE')[0] >= 400
       and http('rest/v1/orcamento_itens', t, [{'orcamento_id': a, 'ordem': 9, 'descricao': 'x', 'quantidade': 1, 'preco_unit': 1}], 'POST')[0] >= 400, quem + ' não muda os itens')
  ok(rpc('fechar_orcamento', mar, {'p_id': a, 'p': {'forma_pagamento': 'pix'}})[0] >= 400, 'não fecha duas vezes')
  st, r = rpc('reabrir_orcamento', mar, {'p_id': a}); ok(st >= 400 and 'administração' in r, 'vendedora não reabre'); ok(rpc('reabrir_orcamento', bru, {'p_id': a})[0] >= 400, 'outra vendedora também não')
  d = novo(mar); ok(http(f'rest/v1/orcamentos?id=eq.{d}', mar, {'situacao': 'concluido'}, 'PATCH')[0] >= 400 and rpc('salvar_orcamento', mar, {'p': {'id': d, 'situacao': 'concluido', 'itens': [{'descricao': 'x', 'quantidade': 1, 'preco_unit': 1}]}})[0] >= 400, 'marcar como fechado só pelo fechamento (com registro)')
  ok(rpc('fechar_orcamento', bru, {'p_id': d, 'p': {'forma_pagamento': 'pix'}})[0] >= 400, 'outra vendedora não fecha')
  ok(http('rest/v1/orcamento_historico?select=*', bru)[1] == [] and len(http('rest/v1/orcamento_historico?select=*', mar)[1]) == 3 and len(http('rest/v1/orcamento_historico?select=*', adm)[1]) == 3, 'registro: só a dona e a administração veem')
  for t in (mar, adm): ok(http('rest/v1/orcamento_historico', t, [{'orcamento_id': a, 'acao': 'reaberto'}], 'POST')[0] >= 400 and http(f'rest/v1/orcamento_historico?orcamento_id=eq.{a}', t, {'por_nome': 'x'}, 'PATCH')[0] >= 400 and http(f'rest/v1/orcamento_historico?orcamento_id=eq.{a}', t, metodo='DELETE')[0] >= 400, 'ninguém escreve no registro pela mão')
  banco(f"update orcamentos set wpp_enviado_em = now() where id = '{a}'"); ok(banco(f"select wpp_enviado_em is not null from orcamentos where id = '{a}'") == 't', 'fechado ainda aceita a marca de PDF enviado pelo WhatsApp')
  # ---------- vínculos desfeitos por apagar outra coisa não esbarram na trava
  st, r = rpc('registrar_ligacao', mar, {'p': {'loja': 'Loja X', 'telefone': '17999990000', 'cidade': 'Catanduva', 'uf': 'SP', 'tratativa': 'oi', 'resultado': 'interessado'}})
  if st != 200: print('     (ligação)', r)
  else:
    pr = banco("select id from produtos order by id limit 1")
    e = novo(mar, prospect_id=r['prospect_id'], ligacao_id=r['ligacao_id'], itens=[{'produto_id': pr, 'descricao': 'Fogão', 'quantidade': 1, 'preco_unit': 100}]); rpc('fechar_orcamento', mar, {'p_id': e, 'p': {'forma_pagamento': 'pix'}})
    banco(f"update orcamentos set regiao_id = null where id = '{e}'")
    ok(http(f"rest/v1/ligacoes?id=eq.{r['ligacao_id']}", adm, metodo='DELETE')[0] == 200 and banco(f"select ligacao_id is null from orcamentos where id = '{e}'") == 't', 'apagar a ligação continua funcionando')
    banco(f"delete from produtos where id = '{pr}'"); ok(banco(f"select count(*) from orcamento_itens where orcamento_id = '{e}' and produto_id is null") == '1', 'apagar um produto continua funcionando; o item fica')
    banco(f"delete from orcamentos where id = '{e}'"); ok(banco(f"select count(*) from orcamento_itens where orcamento_id = '{e}'") == '0', 'apagar um orçamento leva os itens')
  # rodar a atualização de novo não muda nada
  antes = banco("select md5(string_agg(o::text, '|' order by id)) from orcamentos o"); subprocess.run(PSQL + ['-1', '-f', R + '/sql/atualizacao-26.sql'], check=True, capture_output=True); ok(antes == banco("select md5(string_agg(o::text, '|' order by id)) from orcamentos o"), 'rodar a atualização outra vez não altera orçamentos')
  banco('delete from orcamentos')
  # ---------- tela
  with sync_playwright() as p:
    br = p.chromium.launch(); pg, errs = pagina(br, accept_downloads=True); W = lambda ms=300: pg.wait_for_timeout(ms)
    pg.goto(B); W(1200); entrar(pg, 'vendas', 'marina@jcn.test', 'Marina#2026'); ir(pg, 'orcamentos'); pg.click('[data-act=oe-novo]'); W(); pg.fill('[data-oc=nome]', 'Cantina do Vale')
    pg.click('#painelTabela [data-act=orc-reg] >> nth=0'); W(); pg.click('#mont-oe [data-act=pk-livre]'); W()
    pg.fill('[data-oi=descricao][data-i="0"]', 'Fogão sob medida'); pg.fill('[data-oi=preco_unit][data-i="0"]', '1000'); pg.press('[data-oi=preco_unit][data-i="0"]', 'Tab'); W()
    pg.check('input[name=oeforma][value=pix]'); W(); pg.click('[data-act=oe-salvar]'); parado(pg, 900)
    ok('PIX, com 5%' in pdf(pg), 'PDF antes de fechar: PIX com desconto')
    pg.click('[data-act=oe-fechar]'); W(); t = pg.inner_text('#painelFechar'); ok('R$ 950,00' in t and 'faturamento' not in t and 'financeiro' not in t and 'pedido' not in t, 'painel: total no PIX, sem falar em pedido')
    pg.check('input[name=fcforma][value=boleto]'); W(); pg.check('[data-act=fc-dia][data-d="30"]'); W(); pg.check('[data-act=fc-dia][data-d="60"]'); W(); ok('R$ 1.000,00' in pg.inner_text('#fcTotal'), 'trocou para boleto: total sem desconto')
    pg.screenshot(path=R + '/testes/shots/t39_fechar.png', full_page=True)
    pg.click('[data-act=oe-fechar-ok]'); parado(pg, 1200); m = pg.inner_text('.main')
    ok('fechado em R$ 1.000,00' in toast(pg) and nada(), 'fechou sem pedido: ' + toast(pg))
    ok('por MARINA TAVARES: boleto parcelado (30/60 dias), total de R$ 1.000,00' in m and ' às ' in pg.inner_text('#histOrc'), 'tela mostra quem, quando, forma e valor: ' + pg.inner_text('#histOrc'))
    ok(pg.locator('[data-act=oe-salvar], [data-act=oe-fechar], [data-act=oe-reabrir], [data-act=pk-modelo]').count() == 0 and pg.locator('.main .panel input:not([disabled])').count() == 0 and 'peça à administração' in m, 'vendedora: tudo travado, sem botão de reabrir')
    ok(pg.locator('#orcDesconto-oe').count() == 0 and pg.is_checked('input[name=oeforma][value=boleto]'), 'orçamento mostra boleto, sem desconto')
    pg.screenshot(path=R + '/testes/shots/t39_fechado.png', full_page=True)
    x = pdf(pg); ok('Boleto parcelado em 2x (30/60 dias)' in x and 'Desconto' not in x and 'desconto' not in x and '1.000,00' in x and '950,00' not in x, 'PDF depois de fechar: boleto, sem desconto')
    ir(pg, 'pedidos'); ok('Cantina' not in pg.inner_text('.main'), 'Pedidos: nada'); sair(pg)
    entrar(pg, 'vendas', 'admin@jcn.test', 'Admin#2026'); ir(pg, 'orcamentos'); pg.click('[data-act=ol-sit][data-v=concluido]'); W(); pg.click('#tblOrc [data-act=oe-abrir] >> nth=0'); W()
    ok(pg.locator('[data-act=oe-salvar], [data-act=oe-apagar]').count() == 0 and pg.locator('[data-act=oe-reabrir]').count() == 1, 'administração: travado, com "Reabrir orçamento"')
    pg.screenshot(path=R + '/testes/shots/t39_admin.png', full_page=True)
    pg.click('[data-act=oe-reabrir]'); W(150); pg.click('[data-act=oe-reabrir]'); parado(pg, 1000)
    ok('reaberto' in toast(pg) and 'Reaberto' in pg.inner_text('#histOrc') and pg.locator('[data-act=oe-salvar]').count() == 1, 'reabriu, com registro: ' + pg.inner_text('#histOrc'))
    pg.screenshot(path=R + '/testes/shots/t39_reaberto.png', full_page=True); sair(pg)
    entrar(pg, 'vendas', 'marina@jcn.test', 'Marina#2026'); ir(pg, 'orcamentos'); pg.click('[data-act=ol-sit][data-v=todos]'); W(); pg.click('#tblOrc [data-act=oe-abrir] >> nth=0'); W()
    ok('Reaberto' in pg.inner_text('#histOrc'), 'vendedora vê quem reabriu'); pg.click('[data-act=oe-fechar]'); W(); pg.check('input[name=fcforma][value=pix]'); W(); pg.click('[data-act=oe-fechar-ok]'); parado(pg, 1200)
    x = pdf(pg); ok('PIX, com 5% de desconto' in x and '950,00' in x and pg.locator('#histOrc > div').count() == 3 and nada(), 'fechado de novo no PIX: PDF com desconto, 3 registros')
    ok(not errs, 'sem erros: ' + ' | '.join(errs)[:300])
finally: srv.terminate()
print('FALHAS:', F if F else 'nenhuma')
