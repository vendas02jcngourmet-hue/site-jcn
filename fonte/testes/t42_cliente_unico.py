# Cada cliente uma vez: retorno não duplica, trava por telefone e por nome + cidade, lista e relatório com o status mais recente (atualização 29)
import sys, urllib.error, threading; sys.path.insert(0, '/home/claude/real/testes')
from base import *
srv = subir(); S = R + '/testes/shots/'
def conta(nome, email):
    banco(f"insert into auth.users (email, encrypted_password, email_confirmed_at) values ('{email}', crypt('Senha#2026', gen_salt('bf', 4)), now())")
    banco(f"insert into perfis (id, nome, email, papel, empresa) select id, '{nome}', email, 'vendedor', 'JCN Gourmet' from auth.users where email = '{email}'")
for n in ('Elaine', 'Cidinha', 'Mariana'): conta(n, n.lower() + '@jcn.test')
for a in ('23', '24', '25', '26', '27', '28', '29', '29'): subprocess.run(PSQL + ['-1', '-f', R + f'/sql/atualizacao-{a}.sql'], check=True, capture_output=True)
E_, C_, M_ = (banco(f"select id from perfis where email = '{n}@jcn.test'") for n in ('elaine', 'cidinha', 'mariana'))
hoje = banco("select (now() at time zone 'America/Sao_Paulo')::date"); d5 = banco(f"select date '{hoje}' + 5"); br_ = lambda d: '/'.join(reversed(d.split('-')))
def http(caminho, token=None, corpo=None, metodo='POST'):
    h = {'apikey': 'sb_publishable_teste', 'Content-Type': 'application/json', 'Prefer': 'return=representation'}
    if token: h['Authorization'] = 'Bearer ' + token
    try: r = urllib.request.urlopen(urllib.request.Request(B + caminho, data=json.dumps(corpo).encode() if corpo is not None else None, method=metodo, headers=h)); return r.status, json.loads(r.read() or 'null')
    except urllib.error.HTTPError as e: return e.code, json.loads(e.read() or 'null')
T = {n: http('auth/v1/token?grant_type=password', corpo={'email': n + '@jcn.test', 'password': 'Senha#2026'})[1]['access_token'] for n in ('elaine', 'cidinha', 'mariana')}
def lig(q, tel, loja, cid='Catanduva', uf='SP', res='interessado', trat='x', ret=None, **k):
    return http('rest/v1/rpc/registrar_ligacao', T[q], {'p': {'telefone': tel, 'loja': loja, 'cidade': cid, 'uf': uf, 'resultado': res, 'tratativa': trat, 'retornar_em': ret, 'retornar_hora': '10:00' if ret else None, **k}})
n = lambda: banco('select count(*) from prospects')
# o caso real: ligação de ontem, com retorno para hoje
r = lig('elaine', '17991281521', 'AGROPET ITAGUAÇU', trat='PEDIU CATALOGO, ENVIEI PELO WHATSAPP', ret=hoje if banco("select (now() at time zone 'America/Sao_Paulo')::time < '10:00'") == 't' else d5); ok(r[0] == 200, 'primeira ligação da AGROPET')
P = r[1]['prospect_id']; banco(f"update ligacoes set feita_em = feita_em - interval '1 day', retornar_em = '{hoje}', retornar_hora = '08:00'; update prospects set ultima_ligacao = ultima_ligacao - interval '1 day', proximo_contato = '{hoje}', proximo_hora = '08:00'")
try:
  with sync_playwright() as p:
    br = p.chromium.launch(); pg, errs = pagina(br, accept_downloads=True, timezone_id='America/Sao_Paulo', device_scale_factor=2); W = lambda ms=300: pg.wait_for_timeout(ms)
    pg.goto(B); W(1200); entrar(pg, 'vendas', 'elaine@jcn.test', 'Senha#2026'); ir(pg, 'ligacoes')
    print('--- 1. o retorno atualiza o mesmo cliente')
    pg.locator('#retornosLig [data-act=abrir-prospect]').first.click(); W(); pg.click('[data-act=lig-desta]'); W()
    pg.check('input[name=lgres][value=nao_atendeu]'); pg.fill('#lg-tratativa', 'Enviei catálogo pelo whatsapp'); pg.fill('#lg-retornar_em', d5); pg.fill('#lg-retornar_hora', '10:00'); pg.click('[data-act=lig-salvar]'); parado(pg, 900)
    ok(n() == '1' and banco("select count(*) from ligacoes") == '2', 'retorno feito: um cliente, duas ligações no histórico')
    ok(banco("select situacao || '|' || proximo_contato || '|' || proximo_hora from prospects") == f'nao_atendeu|{d5}|10:00:00', 'status, data e hora do retorno atualizados')
    l = pg.locator('.main .panel:last-child tbody tr').all_inner_texts(); ok(len(l) == 1 and 'Não atendeu' in l[0] and '2 ligações no histórico' in l[0], 'lista da vendedora: uma linha: ' + l[0].replace('\n', ' / '))
    ok('(0)' in pg.inner_text('#retornosLig h2'), 'saiu dos retornos de hoje')
    pg.click('.main .panel:last-child [data-act=abrir-prospect]'); W(); t = pg.inner_text('.drawer'); ok('Histórico (2 ligações)' in t and 'PEDIU CATALOGO' in t and 'Enviei catálogo' in t and t.count('ELAINE') >= 2, 'as duas tratativas, com data, resultado e quem registrou'); pg.screenshot(path=S + 't42_historico.png'); pg.click('.drawer .x'); W()
    print('--- 2. trava de duplicado na tela')
    pg.fill('#lg-telefone', '17 9128-1521'); W(900); ok('já está na base' in pg.inner_text('#lgJa') and 'AGROPET' in pg.inner_text('#lgJa'), 'mesmo telefone sem o 9: avisa')
    pg.fill('#lg-telefone', '(17) 3522-9999'); W(700); pg.fill('#lg-loja', 'Agropet Itaguacu'); pg.fill('#lg-cidade', 'catanduva'); W(100); ok('já está na base' in pg.inner_text('#lgJa') and pg.evaluate("document.activeElement.id") == 'lg-cidade', 'mesmo nome e cidade, outro telefone: avisa enquanto digita'); pg.screenshot(path=S + 't42_aviso.png')
    pg.check('input[name=lgres][value=interessado]'); pg.fill('#lg-tratativa', 'Atendeu no fixo.'); pg.click('[data-act=lig-salvar]'); W(500)
    ok('Histórico (2 ligações)' in pg.inner_text('.drawer') and 'já existe na lista' in pg.inner_text('#lgErro') and n() == '1', 'ao salvar: não cria e abre o cliente existente')
    pg.click('.drawer [data-act=lig-desta]'); W(); ok(pg.input_value('#lg-tratativa') == 'Atendeu no fixo.' and 'vai para o cliente que já existe' in pg.inner_text('#lgJa'), 'o que foi digitado continua')
    pg.click('[data-act=lig-salvar]'); parado(pg, 900); ok(n() == '1' and banco("select outros_telefones::text || telefone || situacao from prospects") == '{1735229999}17991281521interessado', 'ligação no mesmo cliente; o segundo telefone fica guardado')
    pg.fill('#lg-telefone', '1735229999'); W(900); ok('AGROPET' in pg.inner_text('#lgJa'), 'o segundo telefone também acha o cliente'); pg.click('[data-act=lig-limpar]'); W()
    print('--- trava no banco')
    s = lig('elaine', '1735220000', 'AGROPET ITAGUACU'); ok(s[0] == 400 and 'já existe na lista: AGROPET' in s[1]['message'], s[1]['message'])
    s = [lig('elaine', x, 'AGROPET ITAGUAÇU')[1]['prospect_id'] for x in ('1791281521', '5517991281521', '1735229999')]; ok(set(s) == {P} and n() == '1', 'telefone sem o 9, com 55 ou o segundo: mesmo cliente')
    s = http('rest/v1/prospects', T['elaine'], {'loja': 'AGROPET ITAGUAÇU', 'telefone': '1735221111', 'cidade': 'CATANDUVA', 'uf': 'SP'}); ok(s[0] == 400 and n() == '1', 'cadastro direto na tabela: recusado')
    a = lig('elaine', '1735223333', 'LOJA B'); s = http('rest/v1/rpc/salvar_prospect', T['elaine'], {'p_id': a[1]['prospect_id'], 'p': {'loja': 'LOJA B', 'telefone': '1791281521', 'cidade': 'CATANDUVA', 'uf': 'SP'}}); ok(s[0] == 400 and 'AGROPET' in s[1]['message'], 'trocar o telefone na ficha para o de outra loja: recusado')
    s = http('rest/v1/rpc/registrar_ligacao', T['cidinha'], {'p': {'prospect_id': P, 'telefone': '1735229999', 'loja': 'X Y', 'cidade': 'Catanduva', 'uf': 'SP', 'resultado': 'interessado', 'tratativa': 'x'}}); ok(s[0] == 403, 'vendedora de outra região não usa o cadastro pelo identificador')
    s = lig('cidinha', '1735224444', 'AGROPET ITAGUAÇU', trat='Ligou por engano.'); ok(s[0] == 200 and s[1]['prospect_id'] == P and n() == '2', 'outra vendedora ligou para a mesma loja: entra no histórico da dona')
    ok(lig('elaine', '1135220000', 'AGROPET ITAGUAÇU', 'Santos')[0] == 200, 'mesmo nome em outra cidade: outra loja, entra')
    res = []; ts = [threading.Thread(target=lambda k: res.append(lig('elaine', f'173533000{k}', 'CORRIDA')[0]), args=(k,)) for k in range(4)]; [t.start() for t in ts]; [t.join() for t in ts]
    ok(sorted(res) == [200, 400, 400, 400] and banco("select count(*) from prospects where loja = 'CORRIDA'") == '1', f'quatro cadastros ao mesmo tempo: entra um {res}')
    print('--- busca de leads')
    bid = banco(f"insert into cidades_ddd values ('SP', 'catanduva', 'Catanduva', '17') on conflict do nothing; select leads_iniciar('{E_}', 'Catanduva', 'SP', '{{pet}}')->>'busca'").split('\n')[-1]
    L = lambda *x: json.dumps([{'id': i, 'nome': m, 'telefone': t, 'nichos': ['pet']} for i, m, t in x]); r = json.loads(banco(f"select leads_importar('{E_}', '{bid}', '{L(('a', 'Agropet Itaguaçu', '1735225555'), ('b', 'Pet Novo', '1735226666'), ('c', 'PET NOVO', '1735227777'), ('d', 'Outro', '1735229999'))}')"))
    ok(r['importadas'] == 1 and r['repetidas'] == 3, f'importar: repetida por nome, por telefone e dentro da própria lista não entram {r}')
    pg.route('**/functions/v1/buscar-leads', lambda rt: rt.fulfill(json={'busca': bid, 'cidade': 'Catanduva', 'uf': 'SP', 'nichos': ['pet'], 'saldo': None, 'lojas': [{'id': i, 'nome': m, 'telefone': t, 'endereco': '', 'nichos': ['pet'], 'repetida': False} for i, m, t in (('a', 'Agropet Itaguaçu', '1738880000'), ('z', 'Zzz', '1738880001'))]}))
    pg.click('[data-act=lig-tela][data-v=leads]'); W(); pg.fill('#ld-cidade', 'Catanduva'); pg.check('[data-ldn=pet]'); pg.click('[data-act=leads-buscar]'); pg.wait_for_selector('#leadsPrevia'); W()
    ok(pg.is_disabled('[data-lds=a]') and pg.is_enabled('[data-lds=z]'), 'na prévia, a loja de mesmo nome e cidade vem travada'); pg.click('#leadsPrevia [data-act=abrir-prospect]'); W(); ok('AGROPET' in pg.inner_text('.drawer'), 'e abre o cliente existente'); pg.click('.drawer .x'); W()
    print('--- 3. lista e relatório do administrador')
    banco(f"delete from prospects where id <> '{P}'"); banco("delete from ligacoes where tratativa in ('x', 'Ligou por engano.', 'Atendeu no fixo.')"); banco(f"update prospects set situacao = 'nao_atendeu', proximo_contato = '{d5}', proximo_hora = '10:00'")
    # loja com duas vendedoras: a contagem fica com quem fez a última
    b = lig('mariana', '7133330001', 'LOJA BA', 'Salvador', 'BA', trat='Primeira.')[1]['prospect_id']; banco("update ligacoes set feita_em = feita_em - interval '1 hour' where tratativa = 'Primeira.'"); lig('elaine', '7133330001', 'LOJA BA', 'Salvador', 'BA', 'cliente', 'Fechou.')
    sair(pg); entrar(pg, 'vendas', 'admin@jcn.test', 'Admin#2026'); W(600); ir(pg, 'rel-lig'); pg.select_option('[data-k=per]', '7'); W(400)
    x = pg.locator('#relLista tbody tr').all_inner_texts(); ag = [i for i in x if 'AGROPET' in i]
    ok(len(x) == 2 and len(ag) == 1 and 'Não atendeu' in ag[0] and br_(d5) in ag[0] and 'Enviei catálogo' in ag[0], 'uma linha por cliente, com o status mais recente: ' + ag[0].replace('\n', ' / '))
    ok('(2 clientes)' in pg.inner_text('#relLista h2'), pg.inner_text('#relLista h2')); tl = pg.inner_text('#relTiles').replace('\n', ' | '); ok('Ligações | 4 | 2 lojas' in tl and 'Interessados | 0' in tl and 'Viraram clientes | 1' in tl, 'ligações feitas contam todas; status conta por cliente: ' + tl[:170])
    v = {i.split('\t')[0].strip(): [c.strip() for c in i.split('\t')[1:]] for i in pg.locator('#relVend tbody tr').all_inner_texts()}; ok(v['ELAINE'] == ['3', '2', '0', '0', '1', '0', '1', '0'] and v['MARIANA'] == ['1', '1', '0', '0', '0', '0', '0', '0'], f'por vendedor {v}')
    pg.locator('#relLista').scroll_into_view_if_needed(); pg.screenshot(path=S + 't42_relatorio.png')
    pg.select_option('[data-k=resultado]', 'interessado'); W(); ok('Nenhuma ligação' in pg.inner_text('#relLista'), 'filtro Interessado não traz mais o status antigo'); pg.select_option('[data-k=resultado]', ''); W()
    for sel, q in (('[data-act=rel-csv]:not([data-todas])', 2), ('[data-act=rel-csv][data-todas]', 4)):
        with pg.expect_download() as d: pg.click(sel)
        ok(open(d.value.path(), encoding='utf-8-sig').read().count('\n') == q, f'planilha com {q} linhas')
    pg.select_option('[data-k=per]', 'ontem'); W(); t = pg.inner_text('#relLista'); ok('Interessado' in t and 'Ligação mais nova em' in t and 'Não atendeu' in t, 'período antigo mostra a ligação da época e avisa o status de agora')
    pg.click('#relLista [data-act=abrir-prospect]'); W(); ok('Histórico (2 ligações)' in pg.inner_text('.drawer'), 'histórico completo ao abrir o cliente')
    ok(not errs, f'sem erros na tela: {errs}')
finally: srv.terminate()
print('FALHAS:', F or 'nenhuma')
