# WhatsApp: administração inicia conversa com um modelo aprovado (atualização 18).
# Banco: só administração, módulo ligado, número ligado, modelo aprovado, variáveis; mesma conversa quando o cliente
# responde com o wa_id sem o 9; nada de boas-vindas automática na resposta. Tela: botão, janela, envio à Meta.
import sys; sys.path.insert(0, '/home/claude/real/testes')
from base import *
from wpp_fixtures import *

r = subprocess.run([R + '/emu/subir.sh'], capture_output=True, text=True); assert 'BANCO OK' in r.stdout, r.stdout + r.stderr
procs = subir_tudo()
SHOTS = R + '/testes/shots/'; os.makedirs(SHOTS, exist_ok=True)
try:
    criar_equipe()
    DAVID = uid('david@jcn.test')
    banco("""insert into wpp_modelos (nome, idioma, categoria, status, componentes, variaveis) values
      ('hello_world', 'en_US', 'UTILITY', 'APPROVED', '[{"type":"BODY","text":"Hello World"}]', 0),
      ('retomar_contato', 'pt_BR', 'UTILITY', 'APPROVED', '[{"type":"BODY","text":"Olá {{1}}, aqui é {{2}} da JCN Gourmet."}]', 2),
      ('promo', 'pt_BR', 'MARKETING', 'PENDING', '[]', 0)""")
    INI = lambda tel, mod, idi, vars='[]': f"select wpp_iniciar_conversa('{tel}', '{mod}', '{idi}', '{vars}')"

    # --- desligado e sem número: recusa
    _, e = tenta('david@jcn.test', INI('17 99123-4567', 'hello_world', 'en_US')); ok(e and 'desligado' in e, 'módulo desligado: não inicia conversa')
    banco("update wpp_config set ativo = true")
    _, e = tenta('david@jcn.test', INI('17 99123-4567', 'hello_world', 'en_US')); ok(e and 'Testar conexão' in e, 'sem número da Meta ligado: pede "Testar conexão"')
    banco(f"insert into wpp_contas (phone_number_id, waba_id, numero_exibicao) values ('{PHONE_ID}', '123456789012345', '+1 555-637-2631'); update wpp_config set conta_id = (select id from wpp_contas)")

    # --- permissões e validações
    for email, quem in (('elaine@jcn.test', 'vendedora'), ('patricia@jcn.test', 'RH'), ('paulo@jcn.test', 'representante')):
        _, e = tenta(email, INI('17 99123-4567', 'hello_world', 'en_US')); ok(e and ('administração' in e or 'permission' in e), f'{quem} não inicia conversa')
    _, e = tenta('david@jcn.test', INI('1234', 'hello_world', 'en_US')); ok(e and 'Telefone inválido' in e, 'telefone sem DDD: recusa')
    _, e = tenta('david@jcn.test', INI('17 99123-4567', 'promo', 'pt_BR')); ok(e and 'não aprovado' in e, 'modelo pendente na Meta: recusa')
    _, e = tenta('david@jcn.test', INI('17 99123-4567', 'retomar_contato', 'pt_BR', '["JOÃO"]')); ok(e and 'variáveis' in e, 'variável faltando: recusa')
    _, e = tenta('david@jcn.test', INI('17 99123-4567', 'retomar_contato', 'pt_BR', '["JOÃO", " "]')); ok(e and 'variáveis' in e, 'variável em branco: recusa')
    ok(banco("select count(*) from wpp_conversas") == '0' and banco("select count(*) from wpp_mensagens") == '0', 'nada foi criado pelas tentativas recusadas')

    # --- David inicia com o hello_world para o celular dele (com o 9)
    cv = como('david@jcn.test', INI('(17) 99123-4567', 'hello_world', 'en_US'))
    ok(banco(f"select status || '|' || etapa || '|' || responsavel_id from wpp_conversas where id = '{cv}'") == f'aguardando_cliente|aguardando_cliente|{DAVID}', 'conversa criada com o David, aguardando o cliente')
    ok(banco("select wa_id || '|' || telefone from wpp_contatos") == '5517991234567|5517991234567', 'contato com o telefone normalizado (55 + DDD + 9)')
    ok(banco(f"select tipo || '|' || status || '|' || modelo_nome || '|' || modelo_idioma from wpp_mensagens where conversa_id = '{cv}'") == 'modelo|enviando|hello_world|en_US', 'modelo na fila de envio')
    fila = json.loads(banco("select wpp_reservar_envios(5)"))
    ok(len(fila) == 1 and fila[0]['para'] == '5517991234567' and fila[0]['phone_number_id'] == PHONE_ID, 'a função de envio recebe o destino e o número da Meta: ' + json.dumps(fila)[:120])
    banco(f"select wpp_resultado_envio('{fila[0]['id']}', 'wamid.HELLO')")
    ok(banco("select count(*) from wpp_mensagens where automatica") == '0', 'iniciar não dispara a boas-vindas automática')

    # --- iniciar de novo para o mesmo número (sem o 9 e com 55): mesma conversa, sem duplicar contato
    cv2 = como('david@jcn.test', INI('+55 17 9123-4567', 'retomar_contato', 'pt_BR', '["DAVID", "Katia"]'))
    ok(cv2 == cv and banco("select count(*) from wpp_contatos") == '1', 'mesmo número de novo: mesma conversa e mesmo contato')
    ok(banco(f"select conteudo->'variaveis' from wpp_mensagens where conversa_id = '{cv}' and modelo_nome = 'retomar_contato'") == '["DAVID", "Katia"]', 'variáveis guardadas na mensagem')

    # --- o cliente responde; a Meta manda o wa_id SEM o 9
    entregar(aviso([texto('551791234567', 'Recebi! Teste de entrada')], nomes={'551791234567': 'David Celular'}))
    ok(banco("select count(*) from wpp_contatos") == '1' and banco("select count(*) from wpp_conversas") == '1', 'resposta com wa_id sem o 9 cai na MESMA conversa (sem duplicar)')
    ok(banco("select wa_id || '|' || nome_perfil from wpp_contatos") == '551791234567|David Celular', 'contato passa a usar o wa_id que a Meta mandou')
    ok(banco(f"select status || '|' || responsavel_id || '|' || (ultima_entrada_em is not null) from wpp_conversas where id = '{cv}'") == f'em_atendimento|{DAVID}|true', 'conversa em atendimento com o David e janela de 24 h aberta')
    ok(banco("select count(*) from wpp_mensagens where automatica") == '0', 'resposta do cliente não manda boas-vindas (a conversa já existia)')
    mid = como('david@jcn.test', f"""select wpp_preparar_envio('{cv}', '{{"tipo":"texto","texto":"Teste de saída OK"}}')""")
    ok(json.loads(banco("select wpp_reservar_envios(5)"))[0]['para'] == '551791234567', 'resposta do David vai para o wa_id da Meta')
    banco("delete from wpp_mensagens where status = 'enviando'")

    # --- conversa de outro cliente com a Elaine: administração inicia e assume
    entregar(aviso([texto('5516988887777', 'Oi')]))
    cv3 = banco("select c.id from wpp_conversas c join wpp_contatos k on k.id = c.contato_id where k.wa_id = '5516988887777'")
    como('david@jcn.test', f"select wpp_transferir('{cv3}', '{uid('elaine@jcn.test')}')")
    como('katia@jcn.test', INI('16 98888-7777', 'hello_world', 'en_US'))
    ok(banco(f"select (responsavel_id = '{uid('katia@jcn.test')}') || '|' || (responsavel_anterior = '{uid('elaine@jcn.test')}') from wpp_conversas where id = '{cv3}'") == 'true|true', 'Katia inicia com cliente da Elaine: assume e guarda a Elaine como anterior')
    ok(banco("select count(*) from wpp_auditoria where acao = 'conversa_iniciada'") == '1' and banco("select count(*) from wpp_auditoria where detalhe->>'iniciou' = 'true'") == '3', 'auditoria registra quem iniciou')

    # --- tela
    banco("delete from wpp_conversas; delete from wpp_contatos")
    with sync_playwright() as p:
        br = p.chromium.launch()
        el, _ = pagina(br, 1440, 900); el.goto(B); el.wait_for_timeout(1000); entrar(el, 'vendas', 'elaine@jcn.test', SENHA); ir(el, 'whatsapp'); el.wait_for_timeout(1200)
        ok(el.locator('[data-act=wz-iniciar]').count() == 0, 'vendedora não vê o botão "Iniciar conversa"')
        dv, errs = pagina(br, 1440, 900, device_scale_factor=2); W = lambda ms=300: dv.wait_for_timeout(ms)
        dv.goto(B); W(1000); entrar(dv, 'vendas', 'david@jcn.test', SENHA); ir(dv, 'whatsapp'); W(1500)
        ok(dv.locator('[data-act=wz-iniciar]').count() == 1, 'administrador vê o botão "＋ Iniciar conversa com modelo"')
        dv.click('[data-act=wz-iniciar]'); W()
        dv.click('[data-act=wz-iniciar-ok]'); W()
        ok('DDD' in dv.inner_text('#wzInErro'), 'sem telefone: pede o WhatsApp com DDD')
        dv.fill('#wzInTel', '17 99123-4567')
        opcoes = dv.locator('#wzInMod option').all_inner_texts()
        ok(any('retomar_contato' in o for o in opcoes) and not any('promo' in o for o in opcoes), 'lista só os modelos aprovados: ' + ' | '.join(opcoes))
        dv.select_option('#wzInMod', label='retomar_contato (pt_BR)'); W()
        ok(dv.input_value('#wzInTel') == '17 99123-4567' and dv.locator('.wz-in-var').count() == 2, 'escolher o modelo mantém o telefone e mostra as 2 variáveis')
        dv.fill('.wz-in-var[data-i="0"]', 'DAVID'); dv.click('[data-act=wz-iniciar-ok]'); W()
        ok('variáveis' in dv.inner_text('#wzInErro'), 'variável vazia: avisa')
        dv.fill('.wz-in-var[data-i="1"]', 'Katia'); dv.screenshot(path=SHOTS + 'wpp_5_iniciar.png')
        dv.click('[data-act=wz-iniciar-ok]'); W(3500)
        env = meta()['enviadas']; ult = env[-1]['corpo'] if env else {}
        ok(ult.get('type') == 'template' and ult['template']['name'] == 'retomar_contato' and ult['to'] == '5517991234567'
           and [x['text'] for x in ult['template']['components'][0]['parameters']] == ['DAVID', 'Katia'], 'a Meta recebeu o modelo com as variáveis, para o celular informado')
        ok(dv.locator('#wzInTel').count() == 0 and 'Modelo: retomar_contato' in dv.inner_text('#wzCorpo'), 'janela fecha e a conversa abre com o modelo no histórico')
        ok(dv.locator('.wz-item').count() == 1, 'a conversa aparece na lista')
        webhook_http(aviso([texto('551791234567', 'Chegou aqui!')], nomes={'551791234567': 'David Celular'}), 1); W(5000)
        ok('Chegou aqui!' in dv.inner_text('#wzCorpo') and dv.locator('.wz-item').count() == 1, 'em tempo real: a resposta aparece na mesma conversa')
        ok('Janela de atendimento aberta' in dv.inner_text('.wz-janela'), 'janela de 24 horas aberta para responder com texto livre')
        ok(not errs, 'sem erros no console: ' + '; '.join(errs)[:200])
        br.close()
finally:
    for x in procs: x.terminate()
print('\nFALHAS: ' + (', '.join(F) if F else 'nenhuma'))
