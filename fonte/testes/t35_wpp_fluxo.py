# WhatsApp: fluxo da primeira mensagem (atualização 20). Boas-vindas, aviso de horário antes das opções, lista com as
# 4 opções (com descrição), resposta de cada opção com etiqueta e departamento, sem repetir saudação/opções, e as
# opções editáveis em Configurações.
import sys; sys.path.insert(0, '/home/claude/real/testes')
from base import *
from wpp_fixtures import *

procs = subir_tudo()
SHOTS = R + '/testes/shots/'; os.makedirs(SHOTS, exist_ok=True)
try:
    criar_equipe(); banco("update wpp_config set ativo = true")
    DAVID = uid('david@jcn.test')
    saidas = lambda cv: banco(f"select coalesce(string_agg(tipo || ':' || left(coalesce(texto, ''), 30), ' | ' order by criado_em), '') from wpp_mensagens where conversa_id = '{cv}' and direcao = 'saida'")
    conv = lambda tel: banco(f"select c.id from wpp_conversas c join wpp_contatos k on k.id = c.contato_id where k.telefone = '{tel}'")
    escolher = lambda de, op, titulo: entregar(aviso([{'from': de, 'id': 'wamid.' + uuid.uuid4().hex, 'timestamp': str(int(time.time())), 'type': 'interactive', 'interactive': {'type': 'list_reply', 'list_reply': {'id': 'op:' + op, 'title': titulo}}}]))

    # --- textos e opções de fábrica
    cfg = json.loads(banco("select row_to_json(c) from wpp_config c"))
    ok(cfg['msg_boas_vindas'].startswith('Olá! Bem-vindo à JCN Gourmet 👋\nSomos fabricantes de fogões industriais e gourmet'), 'boas-vindas nova')
    ok(cfg['msg_menu'] == 'Para te direcionar ao atendimento certo, escolha uma opção:', 'texto acima das opções novo')
    ok([o['titulo'] for o in cfg['opcoes']] == ['Revenda / lojista', 'Já sou cliente', 'Consumidor final', 'Outra área'], 'quatro opções na ordem pedida')
    ok('(17) 99716-4377' in cfg['opcoes'][0]['resposta'] and 'Mariana' in cfg['opcoes'][0]['resposta'], 'resposta de revenda com as três regiões e telefones')
    ok(banco("select count(*) from wpp_etiquetas where nome in ('Revenda', 'Já é cliente', 'Consumidor final', 'Outra área')") == '4' and banco("select count(*) from wpp_etiquetas where nome in ('Lojista', 'Urgente')") == '2', 'etiquetas das opções criadas, as antigas mantidas')

    # --- conversa nova no horário: boas-vindas e lista (sem aviso de horário)
    entregar(aviso([texto('5517991110001', 'Boa tarde')]))
    cv = conv('5517991110001')
    ok(saidas(cv) == 'texto:Olá! Bem-vindo à JCN Gourmet 👋 | interativo:Para te direcionar ao atendime', 'no horário: boas-vindas e depois a lista de opções: ' + saidas(cv))
    lista = json.loads(banco(f"select conteudo->'lista' from wpp_mensagens where conversa_id = '{cv}' and tipo = 'interativo'"))
    ok([x['id'] for x in lista] == ['op:revenda', 'op:cliente', 'op:consumidor', 'op:outra'] and lista[0]['description'] == 'Quero catálogo e orçamento', 'lista com códigos e descrições das opções')
    # --- escolhe Revenda: resposta, etiqueta, departamento; continua com o David
    escolher('5517991110001', 'revenda', 'Revenda / lojista')
    ok(saidas(cv).endswith('interativo:Perfeito! Escolha a sua região'), 'ao escolher Revenda: segunda lista (regiões): ' + saidas(cv)[-60:])
    ok(banco(f"select (select chave from wpp_departamentos d where d.id = departamento_id) || '|' || assunto || '|' || responsavel_id from wpp_conversas where id = '{cv}'") == f'vendas|Revenda / lojista|{DAVID}', 'departamento Vendas, assunto da opção e continua com quem recebe (David)')
    ok(banco(f"select string_agg(e.nome, ',') from wpp_conversa_etiquetas ce join wpp_etiquetas e on e.id = ce.etiqueta_id where ce.conversa_id = '{cv}'") == 'Revenda', 'etiqueta Revenda na conversa')
    n = saidas(cv).count('|')
    # --- escolher de novo (ou outra opção) e mandar mais mensagens: não repete nada
    escolher('5517991110001', 'cliente', 'Já sou cliente'); entregar(aviso([texto('5517991110001', 'Sou a loja X')]))
    ok(saidas(cv).count('|') == n, 'segunda escolha e novas mensagens: nenhuma resposta automática repetida')
    ok(banco(f"select (select chave from wpp_departamentos d where d.id = departamento_id) from wpp_conversas where id = '{cv}'") == 'vendas', 'segunda escolha não muda o departamento')
    # --- resolvida e cliente volta: já escolheu antes, então não repete saudação/opções
    como('david@jcn.test', f"select wpp_mudar_status('{cv}', 'resolvida')")
    entregar(aviso([texto('5517991110001', 'Oi de novo')]))
    ok(saidas(cv).count('|') == n and banco(f"select status from wpp_conversas where id = '{cv}'") == 'nova', 'cliente volta: conversa reaberta na Recepção, sem repetir saudação/opções')

    # --- atendente assumiu antes da escolha: escolha não dispara resposta
    entregar(aviso([texto('5517991110002', 'Olá')])); cv2 = conv('5517991110002')
    como('katia@jcn.test', f"select wpp_assumir('{cv2}')")
    m2 = saidas(cv2).count('|')
    escolher('5517991110002', 'consumidor', 'Consumidor final')
    ok(saidas(cv2).count('|') == m2 and banco(f"select count(*) from wpp_conversa_etiquetas where conversa_id = '{cv2}'") == '0', 'atendente já assumiu: escolha não manda resposta nem muda etiqueta')

    # --- cada opção com sua resposta, etiqueta e departamento
    for tel, op, tit, dep, etq, ini in (('5517991110003', 'cliente', 'Já sou cliente', 'pedidos', 'Já é cliente', 'Certo! Me passa por favor seu nome, empresa, número do pedido'),
                                        ('5517991110004', 'consumidor', 'Consumidor final', 'recepcao', 'Consumidor final', 'Obrigado pelo interesse! Nossa venda é para lojistas'),
                                        ('5517991110005', 'outra', 'Outra área', 'recepcao', 'Outra área', 'Certo! Me passa seu nome, empresa (se tiver) e o assunto')):
        entregar(aviso([texto(tel, 'oi')])); c = conv(tel); escolher(tel, op, tit)
        ultima = banco(f"select texto from wpp_mensagens where conversa_id = '{c}' and direcao = 'saida' order by criado_em desc limit 1")
        st = banco(f"select (select chave from wpp_departamentos d where d.id = departamento_id) || '|' || (select string_agg(e.nome, ',') from wpp_conversa_etiquetas ce join wpp_etiquetas e on e.id = ce.etiqueta_id where ce.conversa_id = c.id) from wpp_conversas c where id = '{c}'")
        ok(ultima.startswith(ini) and st == f'{dep}|{etq}', f'{tit}: resposta certa, departamento {dep} e etiqueta {etq}')

    # --- fora do horário: boas-vindas, aviso de horário e só depois as opções
    banco("update wpp_config set horario = '{}'")
    entregar(aviso([texto('5517991110006', 'Tem alguém?')])); cv6 = conv('5517991110006')
    ok(saidas(cv6) == 'texto:Olá! Bem-vindo à JCN Gourmet 👋 | texto:Nosso horário de atendimento é | interativo:Para te direcionar ao atendime', 'fora do horário: boas-vindas, aviso de horário, depois as opções: ' + saidas(cv6))
    escolher('5517991110006', 'outra', 'Outra área')
    ok(saidas(cv6).count('Nosso horário') == 1 and saidas(cv6).endswith('texto:Certo! Me passa seu nome, empr'), 'a escolha recebe a resposta e o aviso de horário não se repete')
    banco("""update wpp_config set horario = '{"1":["00:00","23:59"],"2":["00:00","23:59"],"3":["00:00","23:59"],"4":["00:00","23:59"],"5":["00:00","23:59"],"6":["00:00","23:59"],"7":["00:00","23:59"]}'""")

    # --- a Meta recebe a lista com descrição, e as mensagens saem na ordem
    banco("delete from wpp_mensagens where status = 'enviando'")
    entregar(aviso([texto('5517991110007', 'oi')]))
    sec = banco("select decrypted_secret from vault.decrypted_secrets where name = 'wpp_segredo_interno'")
    urllib.request.urlopen(urllib.request.Request(B + 'functions/v1/wpp-api', data=b'{"acao":"trabalhar"}', headers={'Content-Type': 'application/json', 'x-wpp-segredo': sec}), timeout=60).read()
    env = [e['corpo'] for e in meta()['enviadas'] if e['corpo'].get('to') == '5517991110007']
    ok([e['type'] for e in env] == ['text', 'interactive'], 'Meta recebe boas-vindas e depois a lista')
    rows = env[1]['interactive']['action']['sections'][0]['rows'] if len(env) > 1 else []
    ok([(r['id'], r['title'], r.get('description')) for r in rows][:2] == [('op:revenda', 'Revenda / lojista', 'Quero catálogo e orçamento'), ('op:cliente', 'Já sou cliente', 'Pedido, entrega ou assistência')] and len(rows) == 4,
       'lista na Meta: 4 linhas com título e descrição')
    ok(env[1]['interactive']['body']['text'] == 'Para te direcionar ao atendimento certo, escolha uma opção:', 'texto da lista na Meta')

    # --- permissões e validações das opções
    _, e = tenta('elaine@jcn.test', """select wpp_salvar_config('{"opcoes": []}')"""); ok(e and 'administração' in e, 'vendedora não muda as opções')
    _, e = tenta('david@jcn.test', """select wpp_salvar_config('{"opcoes": [{"titulo": "Um título comprido demais para a lista"}]}')"""); ok(e and '24 letras' in e, 'título acima de 24 letras: recusa')
    _, e = tenta('david@jcn.test', """select wpp_salvar_config('{"opcoes": [{"titulo": "X", "departamento": "nada"}]}')"""); ok(e and 'Departamento inválido' in e, 'departamento inexistente: recusa')
    ok(len(json.loads(banco("select opcoes from wpp_config"))) == 4, 'tentativas recusadas não mexem nas opções')

    # --- tela: editar opções e textos em Configurações
    with sync_playwright() as p:
        br = p.chromium.launch()
        dv, errs = pagina(br, 1440, 1000, device_scale_factor=2); W = lambda ms=300: dv.wait_for_timeout(ms)
        dv.goto(B); W(1000); entrar(dv, 'vendas', 'david@jcn.test', SENHA); ir(dv, 'whatsapp'); W(1200)
        dv.click('[data-act=wz-aba][data-v=config]'); W(1200)
        ok(dv.locator('#wzOps .wz-op').count() == 4 and dv.input_value('#wzOps .wz-op >> nth=0 >> .wzo-titulo') == 'Revenda / lojista', 'Configurações mostram as 4 opções')
        ok(dv.input_value('#wzOps .wz-op >> nth=1 >> .wzo-dep') == 'pedidos' and dv.input_value('#wzOps .wz-op >> nth=1 >> .wzo-etq') == 'Já é cliente', 'cada opção com departamento e etiqueta')
        dv.locator('#wzOps .wz-op').nth(0).screenshot(path=SHOTS + 'wpp_6_opcao.png')
        dv.fill('#wzOps .wz-op >> nth=2 >> .wzo-resp', 'Obrigado! Vendemos só para lojistas. Me diga sua cidade/UF.')
        dv.click('[data-act=wz-op-add]'); W()
        ok(dv.locator('#wzOps .wz-op').count() == 5 and dv.input_value('#wzOps .wz-op >> nth=2 >> .wzo-resp').startswith('Obrigado! Vendemos só'), 'adicionar opção mantém o que já foi digitado')
        dv.fill('#wzOps .wz-op >> nth=4 >> .wzo-titulo', 'Financeiro'); dv.fill('#wzOps .wz-op >> nth=4 >> .wzo-desc', 'Boletos e notas'); dv.select_option('#wzOps .wz-op >> nth=4 >> .wzo-dep', 'financeiro')
        dv.click('#wzOps .wz-op >> nth=4 >> [data-act=wz-op-mover]'); W()
        ok(dv.input_value('#wzOps .wz-op >> nth=3 >> .wzo-titulo') == 'Financeiro', '"Subir" troca a ordem')
        dv.fill('#wzc-menu', 'Escolha uma opção:'); dv.click('[data-act=wz-salvar-config]'); W(1500)
        o = json.loads(banco("select opcoes from wpp_config"))
        ok([x['titulo'] for x in o] == ['Revenda / lojista', 'Já sou cliente', 'Consumidor final', 'Financeiro', 'Outra área'] and o[3]['departamento'] == 'financeiro' and o[3]['id'] and o[2]['resposta'].startswith('Obrigado! Vendemos só'),
           'salvou as opções na ordem, com a resposta editada e a nova opção')
        ok([x['id'] for x in o if x['titulo'] != 'Financeiro'] == ['revenda', 'cliente', 'consumidor', 'outra'], 'as opções que já existiam mantêm o código (listas antigas continuam valendo)')
        ok(banco("select msg_menu from wpp_config") == 'Escolha uma opção:', 'texto acima das opções salvo')
        dv.click('#wzOps .wz-op >> nth=3 >> [data-act=wz-op-tirar]'); W(); dv.click('[data-act=wz-salvar-config]'); W(1500)
        ok(len(json.loads(banco("select opcoes from wpp_config"))) == 4, 'remover opção e salvar')
        ok(not errs, 'sem erros no console: ' + '; '.join(errs)[:200])
        br.close()
finally:
    for x in procs: x.terminate()
print('\nFALHAS: ' + (', '.join(F) if F else 'nenhuma'))
