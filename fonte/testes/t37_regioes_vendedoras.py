# Ligações e possíveis clientes por região da vendedora: divisão, telas, retorno para a dona, histórico, ficha, orçamento e regras no banco
import sys, urllib.error; sys.path.insert(0, '/home/claude/real/testes')
from base import *
srv = subir()
def conta(nome, email, papel, senha):
    banco(f"insert into auth.users (email, encrypted_password, email_confirmed_at) values ('{email}', crypt('{senha}', gen_salt('bf', 4)), now())")
    banco(f"insert into perfis (id, nome, email, papel, empresa) select id, '{nome}', email, '{papel}', 'JCN Gourmet' from auth.users where email = '{email}'")
for n in ('Elaine', 'Cidinha', 'Mariana Garcia'): conta(n, n.split()[0].lower() + '@jcn.test', 'vendedor', 'Senha#2026')
conta('David Rosa', 'david@jcn.test', 'vendedor', 'Senha#2026')
ident = lambda n: banco(f"select id from perfis where email = '{n}@jcn.test'")
E_, C_, M_, D_ = (ident(n) for n in ('elaine', 'cidinha', 'mariana', 'david')); hoje = banco("select (now() at time zone 'America/Sao_Paulo')::date")
# lojas que já existiam antes da divisão, todas ligadas pela Mariana
LOJAS = [('PADARIA SP', '11988880001', 'SÃO PAULO', 'SP'), ('LOJA CURITIBA', '4133330001', 'CURITIBA', 'PR'), ('LOJA BAURU', '14988880001', 'BAURU', 'SP'), ('LOJA BH', '3133330001', 'BELO HORIZONTE', 'MG'),
         ('TAMBASA ATACADISTA', '3133330002', 'CONTAGEM', 'MG'), ('LOJA SALVADOR', '7133330001', 'SALVADOR', 'BA'), ('LOJA DDD ERRADO', '61988880001', 'SÃO PAULO', 'SP')]
for l, t, c, u in LOJAS:
    banco(f"set request.jwt.claim.sub = '{M_}'; insert into prospects (loja, telefone, cidade, uf, criado_por) values ('{l}', '{t}', '{c}', '{u}', '{M_}')")
    banco(f"set request.jwt.claim.sub = '{M_}'; insert into ligacoes (prospect_id, vendedor_id, resultado, tratativa, retornar_em, retornar_hora) select id, '{M_}', 'retornar', 'Conversa com {l}.', '{hoje}', '23:50' from prospects where telefone = '{t}'")
foto = lambda: banco("select md5(string_agg(to_jsonb(p)::text, ',' order by id)) from (select id, loja, telefone, comprador, cidade, uf, email, observacoes, situacao, proximo_contato, proximo_hora, ultima_ligacao, criado_por, criado_em, atualizado_em from prospects) p") + banco("select md5(string_agg(to_jsonb(l)::text, ',' order by id)) from ligacoes l")
antes = foto()
for a in ('23', '23', '25'): subprocess.run(PSQL + ['-1', '-f', R + f'/sql/atualizacao-{a}.sql'], check=True, capture_output=True)
ok(foto() == antes, 'a separação não muda nenhum dado das lojas nem das ligações (rodada duas vezes)')
dona = lambda t: banco(f"select coalesce(v.nome, '-') from prospects p left join perfis v on v.id = p.vendedora_id where p.telefone = '{t}'")
d = {l: dona(t) for l, t, _, _ in LOJAS}
ok(d == {'PADARIA SP': 'ELAINE', 'LOJA CURITIBA': 'ELAINE', 'LOJA BAURU': 'CIDINHA', 'LOJA BH': 'CIDINHA', 'TAMBASA ATACADISTA': 'MARIANA GARCIA', 'LOJA SALVADOR': 'MARIANA GARCIA', 'LOJA DDD ERRADO': '-'}, f'cada loja com a vendedora da região; Tambasa de MG com a Mariana; SP com DDD 61 sem região: {d}')
f = lambda uf, tel: banco(f"select split_part(nome, ' ', 1) from perfis where id = vendedora_da_loja('X', '{uf}', '{tel}')")
ok([f('SP', x + '999990000') for x in ('11', '12', '13', '14', '15', '16', '17', '18', '19')] == ['ELAINE', 'ELAINE', 'CIDINHA', 'CIDINHA', 'CIDINHA', 'ELAINE', 'ELAINE', 'CIDINHA', 'ELAINE'], 'SP: os 9 DDDs')
UFS = {'ELAINE': 'PR RJ', 'CIDINHA': 'MG ES', 'MARIANA': 'AC AM AP PA RO RR TO AL BA CE MA PB PE PI RN SE RS SC MT MS GO DF'}
ok(all(f(u, '2199990000') == n for n, l in UFS.items() for u in l.split()) and sum(len(l.split()) for l in UFS.values()) == 26, 'os outros 26 estados, com qualquer DDD')
K = 'sb_publishable_teste'
def http(caminho, token=None, corpo=None, metodo='GET'):
    h = {'apikey': K, 'Content-Type': 'application/json', 'Prefer': 'return=representation'}
    if token: h['Authorization'] = 'Bearer ' + token
    rq = urllib.request.Request(B + caminho, data=json.dumps(corpo).encode() if corpo is not None else None, method=metodo, headers=h)
    try: r = urllib.request.urlopen(rq); return r.status, json.loads(r.read() or 'null')
    except urllib.error.HTTPError as e: return e.code, json.loads(e.read() or 'null')
tok = lambda n: http('auth/v1/token?grant_type=password', corpo={'email': n + '@jcn.test', 'password': 'Senha#2026'}, metodo='POST')[1]['access_token']
T = {n: tok(n) for n in ('elaine', 'cidinha', 'mariana', 'david')}
ve = lambda n: sorted(x['loja'] for x in http('rest/v1/prospects?select=loja', T[n])[1])
ok(ve('elaine') == ['LOJA CURITIBA', 'PADARIA SP'] and ve('cidinha') == ['LOJA BAURU', 'LOJA BH'] and ve('mariana') == ['LOJA DDD ERRADO', 'LOJA SALVADOR', 'TAMBASA ATACADISTA'], 'no banco, cada uma só lê as lojas da região (a sem região fica com quem registrou)')
ok(len(ve('david')) == 7, 'vendedor sem região na lista (David) continua vendo todas')
ok(sorted(x['tratativa'] for x in http('rest/v1/ligacoes?select=tratativa', T['cidinha'])[1]) == ['Conversa com LOJA BAURU.', 'Conversa com LOJA BH.'], 'a dona da região lê o histórico das lojas dela')
pid = lambda t: banco(f"select id from prospects where telefone = '{t}'")
ok(http('rest/v1/prospects?id=eq.' + pid('3133330001'), T['elaine'], {'comprador': 'X'}, 'PATCH')[1] == [] and http('rest/v1/rpc/salvar_prospect', T['elaine'], {'p_id': pid('3133330001'), 'p': {}}, 'POST')[0] == 403, 'não altera loja de outra região')
http('rest/v1/prospects?id=eq.' + pid('4133330001'), T['elaine'], {'vendedora_id': C_}, 'PATCH'); ok(dona('4133330001') == 'ELAINE', 'ninguém troca a vendedora na mão: vale a regra')
ok(http('rest/v1/vendas_regioes', T['elaine'], [{'uf': 'BA', 'ddd': '71', 'vendedor_id': E_}], 'POST')[0] in (401, 403) and http('rest/v1/vendas_regioes?select=*')[0] in (401, 403), 'só a administração muda as regras; visitante não lê')
def registrar(pg, tel, loja, cid, uf, res, trat, hora=''):
    pg.fill('#lg-telefone', tel); pg.wait_for_timeout(600); pg.fill('#lg-loja', loja); pg.fill('#lg-cidade', cid); pg.select_option('#lg-uf', uf); pg.check(f'input[name=lgres][value={res}]'); pg.fill('#lg-tratativa', trat)
    if hora: pg.fill('#lg-retornar_em', hoje); pg.fill('#lg-retornar_hora', hora)
    pg.click('[data-act=lig-salvar]'); parado(pg, 900)
ret = lambda pg: pg.inner_text('.panel:has(h2:has-text("Retornos para hoje"))')
try:
  with sync_playwright() as p:
    br = p.chromium.launch(); pg, errs = pagina(br, accept_downloads=True, timezone_id='America/Sao_Paulo'); W = lambda ms=300: pg.wait_for_timeout(ms)
    pg.goto(B); W(1200); entrar(pg, 'vendas', 'mariana@jcn.test', 'Senha#2026'); ir(pg, 'ligacoes')
    r = ret(pg); ok('(3)' in r and 'SALVADOR' in r and 'TAMBASA' in r and 'LOJA BH' not in r, 'Mariana: só os retornos dela')
    ok('LOJA BH' in pg.inner_text('.main') and '—' not in pg.inner_text('.main .panel:last-child td:nth-child(2)'), 'as ligações que ela já fez continuam na lista dela, com o nome da loja')
    registrar(pg, '(31) 98888-0009', 'Mercado Novo BH', 'Belo Horizonte', 'MG', 'retornar', 'Quer tabela de fornos.', '23:55')
    ok('região de CIDINHA' in toast(pg), 'aviso ao salvar: ' + toast(pg)); ok('MERCADO NOVO' not in ret(pg), 'o retorno não fica na lista da Mariana')
    ok(banco("select v.nome || '|' || (select nome from perfis where id = l.vendedor_id) from ligacoes l join prospects p on p.id = l.prospect_id join perfis v on v.id = p.vendedora_id where p.telefone = '31988880009'") == 'CIDINHA|MARIANA GARCIA', 'loja da Cidinha, ligação registrada pela Mariana')
    pg.click('[data-act=abrir-prospect] >> text=MERCADO NOVO BH'); W(); t = pg.inner_text('.drawer'); ok('região de CIDINHA' in t and 'Quer tabela' in t and pg.locator('.drawer [data-act=prospect-salvar]').count() == 0, 'ela abre só o que registrou, sem a ficha'); pg.click('.drawer .x'); W()
    # loja que já existe na região da Elaine: não muda o cadastro nem apaga o retorno marcado
    registrar(pg, '(41) 3333-0001', 'Nome Trocado', 'Salvador', 'BA', 'interessado', 'Vai pensar.')
    ok(banco("select loja || '|' || uf || '|' || situacao || '|' || proximo_contato || '|' || proximo_hora from prospects where telefone = '4133330001'") == f'LOJA CURITIBA|PR|interessado|{hoje}|23:50:00', 'ligação em loja da Elaine: cadastro e retorno dela continuam')
    # orçamento junto da ligação de outra região
    st, j = http('rest/v1/rpc/registrar_ligacao', T['mariana'], {'p': {'telefone': '11988880001', 'loja': 'PADARIA SP', 'cidade': 'SÃO PAULO', 'uf': 'SP', 'resultado': 'interessado', 'tratativa': 'Pediu orçamento.'}}, 'POST')
    st2, o = http('rest/v1/rpc/salvar_orcamento', T['mariana'], {'p': {'prospect_id': j['prospect_id'], 'ligacao_id': j['ligacao_id'], 'itens': [{'descricao': 'Fogão', 'quantidade': 1, 'preco_unit': 100}]}}, 'POST')
    ok(st == 200 and st2 == 200 and banco(f"select cliente_nome from orcamentos where id = '{o['id']}'") == 'PADARIA SP', 'orçamento de loja de outra região grava com o cliente certo')
    ok(http('rest/v1/rpc/salvar_orcamento', T['cidinha'], {'p': {'prospect_id': j['prospect_id'], 'itens': [{'descricao': 'Fogão', 'quantidade': 1, 'preco_unit': 100}]}}, 'POST')[0] >= 400, 'quem nunca ligou não puxa os dados da loja de outra região pelo orçamento')
    pg.reload(); W(2000); ir(pg, 'ligacoes'); ok('PADARIA SP' in pg.inner_text('#painelOrc'), 'o orçamento aparece para a Mariana com o nome da loja')
    ir(pg, 'clientes'); t = pg.inner_text('.main'); ok(pg.locator('.tbl tbody tr').count() == 3 and 'Lojas da sua região' in t and 'TAMBASA' in t, 'Possíveis clientes da Mariana: só a região dela')
    pg.screenshot(path=R + '/testes/shots/t37_mariana.png'); sair(pg)
    entrar(pg, 'vendas', 'cidinha@jcn.test', 'Senha#2026'); ir(pg, 'ligacoes'); r = ret(pg)
    ok('(3)' in r and 'MERCADO NOVO BH' in r and 'Registrada por MARIANA GARCIA' in r and 'Quer tabela' in r and 'SALVADOR' not in r, 'Cidinha recebe o retorno, com quem registrou e o que foi dito')
    pg.screenshot(path=R + '/testes/shots/t37_cidinha.png', full_page=True)
    pg.click('[data-act=abrir-prospect] >> text=MERCADO NOVO BH'); W(); ok('MARIANA GARCIA' in pg.inner_text('.drawer .hist'), 'histórico da ficha mostra quem registrou')
    pg.select_option('.drawer [data-pd=uf]', 'BA'); pg.click('[data-act=prospect-salvar]'); parado(pg, 900); ok(dona('31988880009') == 'MARIANA GARCIA' and 'região de MARIANA' in toast(pg) and pg.locator('.drawer h2').count() == 0, 'corrigiu o estado: a loja passa para a outra vendedora: ' + toast(pg)); sair(pg)
    entrar(pg, 'vendas', 'elaine@jcn.test', 'Senha#2026'); ir(pg, 'ligacoes'); r = ret(pg); ok('(2)' in r and 'LOJA CURITIBA' in r and 'PADARIA SP' in r and 'BH' not in r, 'Elaine: só os retornos dela, inclusive os que outra pessoa atualizou')
    registrar(pg, '(16) 98888-0002', 'Loja Matão', 'Matão', 'SP', 'retornar', 'Ligar mais tarde.', '23:40'); ok(toast(pg) == 'Ligação registrada.' and 'LOJA MATÃO' in ret(pg), 'ligação na própria região: fica com ela'); sair(pg)
    entrar(pg, 'vendas', 'admin@jcn.test', 'Admin#2026'); ir(pg, 'ligacoes'); r = ret(pg); ok('(9)' in r and 'Vendedora' in r and 'Sem região' in r, 'administração vê todos os retornos, com a vendedora de cada um')
    ir(pg, 'clientes'); t = pg.inner_text('#pcRegioes'); ok(pg.locator('.tbl tbody tr').count() == 9 and 'ELAINE 3' in t and 'CIDINHA 2' in t and 'MARIANA GARCIA 3' in t and 'Sem região: 1' in t, 'administração vê todas as lojas e a conta por região: ' + t)
    pg.select_option('[data-k=vendedor]', 'sem'); W(); ok(pg.locator('.tbl tbody tr').count() == 1 and 'DDD ERRADO' in pg.inner_text('.tbl tbody'), 'filtro "Sem região"')
    pg.select_option('[data-k=vendedor]', C_); W(); ok(pg.locator('.tbl tbody tr').count() == 2, 'filtro por região'); pg.select_option('[data-k=vendedor]', ''); W(); pg.screenshot(path=R + '/testes/shots/t37_admin.png')
    with pg.expect_download() as dl: pg.click('[data-act=pc-csv]')
    ok('Vendedora da região' in open(dl.value.path(), encoding='utf-8-sig').read(), 'planilha com a vendedora da região')
    ir(pg, 'rel-lig'); pg.select_option('[data-k=per]', 'tudo'); W(); ok('MARIANA GARCIA' in pg.inner_text('#relVend') and pg.locator('#relLista tbody tr').count() == int(banco('select count(distinct prospect_id) from ligacoes')) and pg.inner_text('#relTiles .t-val') == banco('select count(*) from ligacoes'), 'relatório: cada cliente uma vez, e todas as ligações contadas')
    banco(f"update vendas_regioes set vendedor_id = '{E_}' where uf = 'BA'"); ok(dona('7133330001') == 'ELAINE', 'mudou a regra no banco: as lojas são separadas de novo')
    ok(not errs, 'sem erros: ' + ' | '.join(errs)[:300])
finally: srv.terminate()
print('FALHAS:', F if F else 'nenhuma')
