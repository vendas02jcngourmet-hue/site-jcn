# Buscar leads: carga da base, busca, prévia, importação, repetidas, região, limites, relatório do piloto e prova de que os dados antigos não mudam.
# Usa a função buscar-leads de verdade (Deno) e a base de lojas de verdade (fonte/leads/base). Os contatos das lojas não são chamados.
import sys, urllib.error, threading, http.server, shutil, gzip; sys.path.insert(0, '/home/claude/real/testes')
from base import *
FN, PO = 8821, 8822; V = 'a' * 40; procs = []
S = R + '/testes/shots/'
# a "internet" do teste: serve os pacotes como o GitHub serve
DO = '/tmp/leads-origem'; shutil.rmtree(DO, ignore_errors=True); shutil.copytree(R + '/leads/base', f'{DO}/{V}/fonte/leads/base')
class H(http.server.SimpleHTTPRequestHandler):
    def __init__(s, *a, **k): super().__init__(*a, directory=DO, **k)
    def log_message(s, *a): pass
threading.Thread(target=http.server.ThreadingHTTPServer(('127.0.0.1', PO), H).serve_forever, daemon=True).start()
srv = subir({'EMU_FUNCOES': f'buscar-leads={FN}'}); procs.append(srv)
procs.append(subprocess.Popen(['deno', 'run', '--allow-net', '--allow-env', f'--allow-read={os.path.realpath(R)},{R}', R + '/emu/deno_local.ts', f'file://{R}/supabase/buscar-leads/index.ts'],
    env=dict(os.environ, PORT=str(FN), SUPABASE_URL=B.rstrip('/'), SUPABASE_SERVICE_ROLE_KEY='sb_secret_teste', SUPABASE_ANON_KEY='sb_publishable_teste', LEADS_ORIGEM=f'http://127.0.0.1:{PO}', DENO_NO_UPDATE_CHECK='1', NO_PROXY='127.0.0.1,localhost', no_proxy='127.0.0.1,localhost'), stderr=open('/tmp/deno-leads.log', 'w'), stdout=subprocess.DEVNULL))
def conta(nome, email, papel='vendedor'):
    banco(f"insert into auth.users (email, encrypted_password, email_confirmed_at) values ('{email}', crypt('Senha#2026', gen_salt('bf', 4)), now())")
    banco(f"insert into perfis (id, nome, email, papel, empresa) select id, '{nome}', email, '{papel}', 'JCN Gourmet' from auth.users where email = '{email}'")
for n in ('Elaine', 'Cidinha', 'Mariana', 'David'): conta(n, n.lower() + '@jcn.test')
# lojas antigas, com ligações, registradas ANTES da atualização 27 (o banco volta ao desenho da 26 para conferir que a 27 não muda nada)
rodar = lambda a: subprocess.run(PSQL + ['-1', '-f', R + f'/sql/atualizacao-{a}.sql'], check=True, capture_output=True)
E_, C_, M_ = (banco(f"select id from perfis where email = '{n}@jcn.test'") for n in ('elaine', 'cidinha', 'mariana'))
rodar('23'); rodar('24'); rodar('25')
base = {}
for f in os.listdir(R + '/leads/base'):
    if f.startswith('lojas'): base.update({k: v for k, v in json.loads(gzip.open(f'{R}/leads/base/{f}').read())['lojas'].items() if k in ('SP/catanduva', 'SP/bauru')})
cat = base['SP/catanduva']; pet = [l for l in cat if 'pet' in l[4]]
ANT = [('PADARIA SP', '11988880001', 'SÃO PAULO', 'SP', E_), ('LOJA CURITIBA', '4133330001', 'CURITIBA', 'PR', E_), ('LOJA BAURU', '14988880001', 'BAURU', 'SP', C_), ('LOJA SALVADOR', '7133330001', 'SALVADOR', 'BA', M_), ('PET ANTIGO', pet[1][2], 'CATANDUVA', 'SP', E_)]
for l, t, c, u, v in ANT:
    banco(f"set request.jwt.claim.sub = '{v}'; insert into prospects (loja, telefone, cidade, uf) values ('{l}', '{t}', '{c}', '{u}')")
    banco(f"set request.jwt.claim.sub = '{v}'; insert into ligacoes (prospect_id, vendedor_id, resultado, tratativa, retornar_em, retornar_hora) select id, '{v}', 'retornar', 'Conversa.', '2026-12-01', '10:00' from prospects where telefone = '{t}'")
COLS = 'id, loja, telefone, comprador, cidade, uf, email, observacoes, situacao, proximo_contato, ultima_ligacao, criado_por, criado_em, atualizado_em, proximo_hora, vendedora_id'
foto = lambda: banco(f"select md5(string_agg(x::text, '|' order by x.id)) from (select {COLS} from prospects where telefone in ({', '.join(repr(a[1]) for a in ANT)})) x") + banco("select md5(string_agg(x::text, '|' order by x.id)) from ligacoes x where tratativa = 'Conversa.'")
antes = foto(); rodar('27'); rodar('27'); ok(foto() == antes, 'a atualização 27, rodada duas vezes, não muda nenhum dado das lojas nem das ligações antigas')
def http_(caminho, corpo, tok=None, cab=None, base_=B):
    h = {'apikey': 'sb_publishable_teste', 'Content-Type': 'application/json', **(cab or {})}
    if tok: h['Authorization'] = 'Bearer ' + tok
    try: r = urllib.request.urlopen(urllib.request.Request(base_ + caminho, data=json.dumps(corpo).encode(), headers=h), timeout=60); return r.status, json.loads(r.read() or 'null')
    except urllib.error.HTTPError as e: return e.code, json.loads(e.read() or 'null')
for _ in range(60):
    try: urllib.request.urlopen(f'http://127.0.0.1:{FN}/', timeout=1)
    except urllib.error.HTTPError: break
    except Exception: time.sleep(.25)
seg = banco('select leads_segredo_interno()'); fdir = f'http://127.0.0.1:{FN}/'
ok(http_('', {'acao': 'carregar', 'versao': V, 'pacote': 'cidades'}, base_=fdir)[0] == 401, 'carga da base sem o segredo interno: recusada')
for f in sorted(os.listdir(R + '/leads/base')):
    ks = [] if f.startswith('cid') else list(json.loads(gzip.open(f'{R}/leads/base/{f}').read())['lojas'])
    if f.startswith('cid') or 'SP/catanduva' in ks or 'SP/bauru' in ks:
        r = http_('', {'acao': 'carregar', 'versao': V, 'pacote': f.split('.')[0]}, cab={'x-leads-segredo': seg}, base_=fdir); ok(r[0] == 200, f'carregou {f}: {r[1]}')
ok(banco('select count(*) from cidades_ddd') == '5571', '5571 municípios com DDD')
T = {n: http_('auth/v1/token?grant_type=password', {'email': n + '@jcn.test', 'password': 'Senha#2026'})[1]['access_token'] for n in ('elaine', 'cidinha', 'mariana', 'david')}
fn = lambda q, **c: http_('functions/v1/buscar-leads', c, T.get(q))
try:
  with sync_playwright() as p:
    br = p.chromium.launch(); pg, errs = pagina(br, accept_downloads=True, timezone_id='America/Sao_Paulo', device_scale_factor=2); W = lambda ms=300: pg.wait_for_timeout(ms)
    def buscar(cid, uf, *ns):
        if pg.locator('#ld-cidade').count() == 0: ir(pg, 'ligacoes'); pg.click('[data-act=lig-tela][data-v=leads]'); W()
        pg.fill('#ld-cidade', cid); pg.select_option('#ld-uf', uf)
        for k in ('agropecuaria', 'pet', 'construcao', 'ferramentas', 'utilidades', 'moveleiro'): pg.set_checked(f'[data-ldn={k}]', k in ns)
        pg.click('[data-act=leads-buscar]'); pg.wait_for_selector('[data-act=leads-buscar]:not([disabled])', timeout=20000); W(200)
    pg.goto(B); W(1200); entrar(pg, 'vendas', 'elaine@jcn.test', 'Senha#2026'); W(600)
    print('--- Teste 1: Elaine busca Catanduva e importa 2 lojas')
    ir(pg, 'ligacoes'); ok(pg.is_visible('[data-act=lig-tela][data-v=leads]'), 'botão "Buscar leads" dentro de Ligações')
    pg.click('[data-act=lig-tela][data-v=leads]'); W(500); ok(pg.locator('#ldCidades option').count() == 645, 'as 645 cidades de SP completam a digitação')
    pg.fill('#ld-cidade', 'catanduva'); pg.check('[data-ldn=pet]'); pg.check('[data-ldn=agropecuaria]'); pg.evaluate('scrollTo(0,0)'); pg.screenshot(path=S + 'leads-1-busca.png')
    n0 = banco('select count(*) from prospects'); buscar('catanduva', 'SP', 'pet', 'agropecuaria')
    esp = [l for l in cat if set(l[4]) & {'pet', 'agropecuaria'}]
    ok(f'{len(esp)} lojas em Catanduva/SP' in pg.inner_text('#leadsPrevia'), pg.inner_text('#leadsPrevia h2')); ok(banco('select count(*) from prospects') == n0, 'a prévia não salva nada')
    ok(pg.locator('.tbl-leads th').all_inner_texts()[1:] == ['Loja', 'Telefone', 'Cidade', 'Endereço', 'Nicho', 'Avaliação'], 'colunas da prévia')
    ok('já está na lista' in pg.inner_text(f'tr:has([data-lds="{pet[1][0]}"])') and pg.is_disabled(f'[data-lds="{pet[1][0]}"]'), 'loja que já existia, achada pelo telefone, vem travada')
    livres = pg.locator('[data-lds]:not([disabled])').evaluate_all('l => l.map(x => x.dataset.lds)')[:2]
    for i in livres: pg.check(f'[data-lds="{i}"]')
    ok('2 lojas marcadas' in pg.inner_text('#ldMarcadas'), '2 marcadas'); pg.locator('#leadsPrevia').scroll_into_view_if_needed(); pg.evaluate("document.querySelector('#leadsPrevia').scrollIntoView()"); pg.screenshot(path=S + 'leads-2-previa.png')
    pg.click('[data-act=leads-importar]'); parado(pg, 1200); ok('2 lojas entraram em Possíveis clientes' in toast(pg), toast(pg))
    d = banco("select string_agg(situacao || '|' || origem || '|' || (vendedora_id = importado_por) || '|' || (importado_em is not null) || '|' || cidade, ';') from prospects where origem is not null")
    ok(d == ';'.join(['novo|busca_leads|true|true|CATANDUVA'] * 2), 'no banco: Novo, origem, data e responsável: ' + d)
    ir(pg, 'clientes'); pg.select_option('[data-k=origem]', 'leads'); W(300); ls = pg.locator('.main table.tbl tbody tr').all_inner_texts()
    ok(len(ls) == 2 and all('Novo' in x and 'Busca de leads' in x for x in ls), 'aparecem em Possíveis clientes da Elaine como Novo'); pg.screenshot(path=S + 'leads-3-possiveis-clientes.png')
    print('--- Teste 2: a mesma busca de novo')
    ir(pg, 'ligacoes'); pg.click('[data-act=lig-tela][data-v=leads]'); W(); buscar('CATANDUVA', 'SP', 'pet', 'agropecuaria')
    ok(all('já está na lista' in pg.inner_text(f'tr:has([data-lds="{i}"])') and pg.is_disabled(f'[data-lds="{i}"]') and not pg.is_checked(f'[data-lds="{i}"]') for i in livres), 'as 2 vêm "já está na lista", desmarcadas e travadas')
    pg.evaluate("document.querySelector('#leadsPrevia').scrollIntoView()"); pg.screenshot(path=S + 'leads-4-ja-esta-na-lista.png')
    bid = banco('select id from leads_buscas limit 1'); r = fn('elaine', acao='importar', busca=bid, ids=livres)
    ok(r[0] == 200 and r[1]['importadas'] == 0 and r[1]['repetidas'] == 2 and banco("select count(*) from prospects where origem is not null") == '2', f'forçando pela função: não duplica {r[1]}')
    ok(banco('select count(*) || max(importadas)::text from leads_buscas') == '12', 'a mesma busca no mesmo dia não gasta outra; registrou 2 importadas')
    print('--- Teste 3: Elaine busca cidade da Cidinha')
    buscar('Bauru', 'SP', 'pet'); m = pg.inner_text('#ldErro'); ok('Bauru/SP é da região de Cidinha' in m and pg.locator('#leadsPrevia').count() == 0, m); pg.evaluate('scrollTo(0,0)'); pg.screenshot(path=S + 'leads-5-outra-regiao.png')
    bau = fn('cidinha', acao='buscar', cidade='Bauru', uf='SP', nichos=['pet']); ok(bau[0] == 200 and len(bau[1]['lojas']) > 50, f'Cidinha busca Bauru: {len(bau[1]["lojas"])} lojas')
    r = fn('elaine', acao='importar', busca=bau[1]['busca'], ids=[bau[1]['lojas'][0]['id']]); ok(r[0] == 400, f'Elaine não importa pela busca da Cidinha: {r[1]}')
    ok('Mariana' in fn('elaine', acao='buscar', cidade='Goiânia', uf='GO', nichos=['pet'])[1]['erro'], 'Goiânia é da Mariana'); ok('Não encontrei' in fn('elaine', acao='buscar', cidade='Catanduvaa', uf='SP', nichos=['pet'])[1]['erro'], 'cidade errada: aviso')
    print('--- Teste 4: ligação, retorno e relatório numa loja importada')
    ir(pg, 'clientes'); pg.select_option('[data-k=origem]', 'leads'); W(); pg.locator('.main table.tbl [data-act=abrir-prospect]').first.click(); W(); pg.screenshot(path=S + 'leads-9-ficha.png'); ok('Origem: Busca de leads' in pg.inner_text('.drawer'), 'ficha mostra a origem')
    pg.click('[data-act=lig-desta]'); W(); ok(pg.is_visible('#lg-tratativa') and pg.input_value('#lg-telefone') != '', 'abre o registro de ligação de sempre, preenchido')
    pg.check('input[name=lgres][value=retornar]'); pg.fill('#lg-tratativa', 'Pediu para ligar amanhã.'); am = banco("select (now() at time zone 'America/Sao_Paulo')::date + 1"); pg.fill('#lg-retornar_em', am); pg.fill('#lg-retornar_hora', '10:00'); pg.click('[data-act=lig-salvar]'); parado(pg, 900)
    ok('Ligação registrada' in toast(pg), toast(pg)); pid = banco("select prospect_id from ligacoes where tratativa like 'Pediu para%'"); ok(banco(f"select situacao || proximo_contato || origem from prospects where id = '{pid}'") == f'retornar{am}busca_leads', 'situação e retorno gravados; a origem continua')
    banco(f"update prospects set proximo_contato = '2026-11-02' where id = '{pid}'"); pg.reload(); W(1500); ir(pg, 'ligacoes'); t = pg.locator('#retornosLig tr:has(.chip.bad)').all_inner_texts()
    ok(any('02/11/2026' in x for x in t), 'retorno vencido há mais de um mês aparece em vermelho, sem limite de dias'); pg.evaluate("document.querySelector('#retornosLig').scrollIntoView()"); pg.screenshot(path=S + 'leads-6-retorno.png')
    # mais resultados, para o relatório do piloto
    outra = banco(f"select id from prospects where origem is not null and id <> '{pid}'")
    for res in ('numero_errado',): banco(f"set request.jwt.claim.sub = '{E_}'; insert into ligacoes (prospect_id, vendedor_id, resultado, tratativa) values ('{outra}', '{E_}', '{res}', 'Piloto.')")
    ids = [l['id'] for l in bau[1]['lojas'] if not l['repetida']][:3]; r = fn('cidinha', acao='importar', busca=bau[1]['busca'], ids=ids); ok(r[1].get('importadas') == 3, 'Cidinha importou 3')
    for i, res in enumerate(('interessado', 'sem_interesse', 'nao_atendeu')): banco(f"set request.jwt.claim.sub = '{C_}'; insert into ligacoes (prospect_id, vendedor_id, resultado, tratativa, retornar_em, retornar_hora) select id, '{C_}', '{res}', 'Piloto.', case when '{res}' = 'nao_atendeu' then current_date + 2 end, case when '{res}' = 'nao_atendeu' then '10:00'::time end from prospects where lugar_id = '{ids[i]}'")
    print('--- Regras no servidor')
    ok(fn('david', acao='buscar', cidade='Catanduva', uf='SP', nichos=['pet'])[1]['erro'].startswith('Seu acesso não tem uma região'), 'vendedor sem região não busca'); ok(fn(None, acao='buscar', cidade='Catanduva', uf='SP', nichos=['pet'])[0] in (401, 403), 'sem login: recusado')
    sts = [http_('rest/v1/rpc/' + f, a, T['elaine'])[0] for f, a in (('leads_importar', {'p_uid': E_, 'p_busca': bid, 'p_lojas': []}), ('leads_saldo', {'p_uid': E_}), ('leads_segredo_interno', {}))]; ok(all(s in (401, 403, 404) for s in sts), f'funções internas fechadas para a vendedora {sts}')
    req = lambda met, c, b, q: (lambda: urllib.request.urlopen(urllib.request.Request(B + 'rest/v1/' + c, method=met, data=json.dumps(b).encode(), headers={'apikey': 'sb_publishable_teste', 'Authorization': 'Bearer ' + T[q], 'Content-Type': 'application/json', 'Prefer': 'return=minimal'})).read())
    def tenta(f):
        try: return json.loads(f() or 'null')
        except urllib.error.HTTPError as e: return e.code
    tenta(req('PATCH', 'leads_config?id=eq.1', {'buscas_dia': 500}, 'elaine')); ok(banco('select buscas_dia from leads_config') == '10', 'vendedora não muda os limites')
    tenta(req('PATCH', f'prospects?id=eq.{pid}', {'importado_por': None, 'origem': None, 'ddd_cidade': '71'}, 'elaine')); ok(banco(f"select origem || ddd_cidade || (importado_por = '{E_}') from prospects where id = '{pid}'") == 'busca_leads17true', 'vendedora não apaga a origem nem troca a região na mão')
    tenta(req('POST', 'prospects', {'loja': 'BURLA', 'telefone': '14999990009', 'cidade': 'BAURU', 'uf': 'SP', 'ddd_cidade': '17', 'origem': 'busca_leads'}, 'elaine')); ok(banco(f"select coalesce(origem, '-') || (vendedora_id = '{C_}') from prospects where loja = 'BURLA'") == '-true', 'cadastro direto não finge importação nem muda de dona')
    banco("update leads_config set importacoes_dia = 4"); ids = [l[0] for l in cat if l[0] not in livres and l[2] != pet[1][2]]
    r = fn('elaine', acao='importar', busca=bid, ids=ids[:3]); ok(r[0] == 400 and 'ainda pode importar 2' in r[1]['erro'], r[1]['erro'])
    res = []; ts = [threading.Thread(target=lambda k: res.append(fn('elaine', acao='importar', busca=bid, ids=ids[k:k + 2])), args=(k,)) for k in (0, 2, 4)]; [t.start() for t in ts]; [t.join() for t in ts]
    ok(banco(f"select count(*) from prospects where importado_por = '{E_}'") == '4', f'3 importações ao mesmo tempo não passam do limite: {[x[0] for x in res]}')
    banco("update leads_config set buscas_dia = 1, importacoes_dia = 50"); ok('já usou as suas buscas de hoje (limite de 1 por dia)' in fn('elaine', acao='buscar', cidade='Campinas', uf='SP', nichos=['pet'])[1]['erro'], 'limite de buscas por dia'); banco('update leads_config set buscas_dia = 10')
    banco("update leads_config set confianca_min = 0.9"); r = fn('elaine', acao='buscar', cidade='Catanduva', uf='SP', nichos=['pet', 'agropecuaria']); ok(len(r[1]['lojas']) == len([l for l in esp if l[5] >= .9]) < len(esp), f"confiança 90%: {len(r[1]['lojas'])} de {len(esp)} lojas"); banco('update leads_config set confianca_min = 0.6')
    ok(banco("select leads_tel('+55 (17) 9654-1234') || ' ' || leads_tel('017 99654-1234') || ' ' || leads_tel('1735211234')") == '17996541234 17996541234 1735211234', 'telefone com 55, com zero e sem o 9 contam como o mesmo número')
    chip = json.dumps([{'id': 'x1', 'nome': 'LOJA CHIP DE SP', 'telefone': '11977770001', 'nichos': ['pet']}]); banco(f"select leads_importar('{C_}', '{bau[1]['busca']}', '{chip}')"); ok(banco("select vendedora_id from prospects where loja = 'LOJA CHIP DE SP'") == C_, 'loja de Bauru com telefone de São Paulo fica com a dona da cidade')
    banco("delete from prospects where loja = 'LOJA CHIP DE SP'")
    print('--- Administração'); sair(pg); entrar(pg, 'vendas', 'admin@jcn.test', 'Admin#2026'); W(800); ir(pg, 'rel-lig'); pg.select_option('[data-k=per]', '30'); W(500); x = pg.locator('#relLeads table').first.locator('tbody tr').all_inner_texts(); print(x)
    lin = {l.split('\t')[0].strip(): [c.strip() for c in l.split('\t')[1:]] for l in x}
    ok(lin['ELAINE'] == ['4', '2', '2', '0', '1', '0', '0', '0', '1', '50%'] and lin['CIDINHA'] == ['3', '3', '3', '1', '0', '1', '1', '0', '0', '0%'], 'relatório do piloto por vendedora, só com lojas da busca')
    ok('Lojas novas na base' in pg.inner_text('#relTiles') and 'mais 7 da busca de leads' in pg.inner_text('#relTiles'), 'importadas contadas à parte'); pg.set_viewport_size({'width': 1600, 'height': 900}); W(); pg.evaluate("document.querySelector('#relLeads').scrollIntoView()"); pg.screenshot(path=S + 'leads-7-relatorio.png'); pg.set_viewport_size({'width': 1440, 'height': 900})
    pg.fill('#lcBuscas', '12'); pg.click('[data-act=leads-limites]'); parado(pg, 600); ok(banco('select buscas_dia from leads_config') == '12', 'administrador muda o limite: ' + toast(pg))
    buscar('Bauru', 'SP', 'moveleiro'); ok('região de Cidinha' in pg.inner_text('#leadsPrevia'), 'administrador busca em qualquer região'); pg.locator('[data-lds]:not([disabled])').first.check(); pg.click('[data-act=leads-importar]'); parado(pg, 1200)
    ok('Possíveis clientes de Cidinha' in toast(pg) and banco(f"select count(*) from prospects where importado_por = '00000000-0000-0000-0000-00000000000a' and vendedora_id = '{C_}'") == '1', toast(pg))
    pg.set_viewport_size({'width': 390, 'height': 844}); W(); ok(pg.evaluate('document.documentElement.scrollWidth') <= 391, 'no celular a página não estoura'); pg.evaluate("document.querySelector('#leadsPrevia').scrollIntoView()"); pg.screenshot(path=S + 'leads-8-celular.png')
    print('--- Teste 5: dados antigos'); ok(foto() == antes, 'todas as lojas e ligações antigas continuam idênticas'); ok(not errs, f'sem erros na tela: {errs}')
finally:
    [x.terminate() for x in procs]
print('FALHAS:', F or 'nenhuma')
