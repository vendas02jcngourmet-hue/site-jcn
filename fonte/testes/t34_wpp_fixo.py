# WhatsApp no número oficial (atualização 19): o módulo mostra e usa o fixo (17) 3522-3666 em vez do número de teste,
# e o site público só tem links de WhatsApp para 551735223666 (sem o número antigo).
import sys; sys.path.insert(0, '/home/claude/real/testes')
from base import *
from wpp_fixtures import *

procs = subir_tudo()
try:
    criar_equipe(); banco("update wpp_config set ativo = true")
    # como estava em produção: conta de teste ligada ao módulo, e o fixo criado depois (marcado como teste por padrão)
    banco("""insert into wpp_contas (phone_number_id, numero_exibicao, nome, criado_em) values ('1487448861124908', '+1 555-637-2631', 'Test Number', now() - interval '1 hour');
             update wpp_config set conta_id = (select id from wpp_contas);
             insert into wpp_contas (phone_number_id, numero_exibicao, nome) values ('200000000000001', '+55 17 3522-3666', 'JCN Gourmet');
             update conteudo_site set valor = jsonb_set(coalesce(valor, '{}'), '{empresa}', '{"whatsapp":"(17) 99151-9932","nome":"JCN Gourmet"}') where chave = 'site';
             insert into conteudo_site (chave, valor) select 'site', '{"empresa":{"whatsapp":"(17) 99151-9932","nome":"JCN Gourmet"}}' where not exists (select 1 from conteudo_site where chave = 'site')""")
    r = subprocess.run(PSQL + ['-q', '-v', 'ON_ERROR_STOP=1', '-f', R + '/sql/atualizacao-19.sql'], capture_output=True, text=True)
    ok(r.returncode == 0, 'atualização 19 roda sem erro ' + r.stderr[:200])
    ok(banco("select numero_exibicao || '|' || teste from wpp_contas where id = (select conta_id from wpp_config)") == '+55 17 3522-3666|false', 'módulo passa a apontar para o fixo, marcado como número oficial')
    ok(banco("select teste || '|' || ativo from wpp_contas where phone_number_id = '1487448861124908'") == 'true|false', 'número de teste fica marcado como teste e desativado (sem apagar)')
    ok(banco("select valor->'empresa'->>'whatsapp' || '|' || (valor->'empresa'->>'nome') from conteudo_site where chave = 'site'") == '(17) 3522-3666|JCN Gourmet', 'dados da empresa (PDF do orçamento): WhatsApp trocado para o fixo, o resto igual')
    r = subprocess.run(PSQL + ['-q', '-v', 'ON_ERROR_STOP=1', '-f', R + '/sql/atualizacao-19.sql'], capture_output=True, text=True)
    ok(r.returncode == 0 and banco("select numero_exibicao from wpp_contas where id = (select conta_id from wpp_config)") == '+55 17 3522-3666', 'rodar de novo não muda nada')

    # webhook: config ainda no teste e chega mensagem no número oficial -> troca sozinho; aviso do número de teste não destroca
    banco("update wpp_contas set ativo = true, teste = true where phone_number_id = '1487448861124908'; update wpp_config set conta_id = (select id from wpp_contas where phone_number_id = '1487448861124908'); delete from wpp_contas where phone_number_id = '200000000000001'")
    pl = aviso([texto('5517991234567', 'Oi pelo fixo')]); pl['entry'][0]['changes'][0]['value']['metadata'] = {'display_phone_number': '551735223666', 'phone_number_id': '200000000000001'}
    entregar(pl)
    ok(banco("select numero_exibicao || '|' || teste from wpp_contas where id = (select conta_id from wpp_config)") == '551735223666|false', 'mensagem no fixo com o módulo no teste: o módulo troca para o fixo sozinho')
    entregar(aviso([texto('5517991234567', 'oi pelo teste')]))
    ok(banco("select phone_number_id from wpp_contas where id = (select conta_id from wpp_config)") == '200000000000001' and banco(f"select teste from wpp_contas where phone_number_id = '{PHONE_ID}'") == 't', 'aviso no número de teste não tira o fixo do módulo')

    # "Testar conexão" com o fixo: aponta o módulo para ele e desativa os de teste
    banco(f"delete from wpp_conversas; delete from wpp_contas where phone_number_id <> '200000000000001'; insert into wpp_contas (phone_number_id, numero_exibicao) values ('{PHONE_ID}', '15551234567'); update wpp_config set conta_id = (select id from wpp_contas where phone_number_id = '{PHONE_ID}')")
    banco("update wpp_contas set criado_em = now() + interval '1 minute' where phone_number_id = '200000000000001'")
    tok = json.loads(urllib.request.urlopen(urllib.request.Request(B + 'auth/v1/token?grant_type=password', data=json.dumps({'email': 'david@jcn.test', 'password': SENHA}).encode(), headers={'Content-Type': 'application/json', 'apikey': 'sb_publishable_teste'})).read())['access_token']
    rq = urllib.request.Request(B + 'functions/v1/wpp-api', data=b'{"acao":"testar"}', headers={'Content-Type': 'application/json', 'Authorization': 'Bearer ' + tok, 'apikey': 'sb_publishable_teste'})
    rr = json.loads(urllib.request.urlopen(rq, timeout=30).read())
    ok(rr.get('numero') == '+55 17 3522-3666' and rr.get('teste') is False, 'Testar conexão reconhece o fixo como número oficial: ' + json.dumps(rr))
    ok(banco("select numero_exibicao || '|' || teste from wpp_contas where id = (select conta_id from wpp_config)") == '+55 17 3522-3666|false'
       and banco(f"select ativo from wpp_contas where phone_number_id = '{PHONE_ID}'") == 'f', 'e o módulo passa a mostrar o fixo; o de teste fica desativado')

    with sync_playwright() as p:
        br = p.chromium.launch()
        pg, errs = pagina(br, 1440, 900); pg.goto(B); pg.wait_for_timeout(1500)
        html = pg.content()
        links = pg.eval_on_selector_all('a[href*="wa.me"], a[href*="api.whatsapp"]', 'l => l.map(a => a.href)')
        ok(len(links) >= 2 and all(h.startswith('https://wa.me/551735223666?text=') for h in links), 'site: todos os links de WhatsApp vão para 551735223666 com mensagem pronta: ' + ' | '.join(links)[:200])
        ok('99151' not in html and '1519932' not in html, 'site: o número antigo (17) 99151-9932 não aparece em lugar nenhum')
        ok('(17) 3522-3666' in pg.inner_text('#contato'), 'rodapé mostra o WhatsApp (17) 3522-3666')
        ok(pg.get_attribute('#waFlutua', 'href').startswith('https://wa.me/551735223666?text=Ol%C3%A1'), 'botão flutuante do WhatsApp com o fixo e a mensagem inicial')
        dv, _ = pagina(br, 1440, 900); dv.goto(B); dv.wait_for_timeout(1000); entrar(dv, 'vendas', 'david@jcn.test', SENHA); ir(dv, 'whatsapp'); dv.wait_for_timeout(1500)
        cab = dv.inner_text('.wz-topo')
        ok('+55 17 3522-3666' in cab and 'número de teste' not in cab, 'cabeçalho do módulo mostra o fixo, sem "número de teste"')
        dv.click('[data-act=wz-aba][data-v=config]'); dv.wait_for_timeout(1500)
        cf = dv.inner_text('body')
        ok('+55 17 3522-3666' in cf and 'número oficial' in cf and '200000000000001' in cf, 'Configurações: número ligado = fixo, número oficial, com o ID de produção: ' + (cf[cf.find('Número ligado'):][:120] if 'Número ligado' in cf else cf[:300]).replace(chr(10), ' / '))
        ok(not errs, 'sem erros no console: ' + '; '.join(errs)[:200])
        br.close()
finally:
    for x in procs: x.terminate()
print('\nFALHAS: ' + (', '.join(F) if F else 'nenhuma'))
