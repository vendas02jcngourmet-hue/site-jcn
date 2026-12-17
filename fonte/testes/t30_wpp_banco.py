# WhatsApp (fase 1), regras do banco: webhook, duplicidade, respostas automáticas, permissões por perfil, transferência,
# janela de 24 horas, modelos, status de entrega, alerta para a Katia e chave liga/desliga
import sys; sys.path.insert(0, '/home/claude/real/testes')
from base import *
from wpp_fixtures import *
import time

r = subprocess.run([R + '/emu/subir.sh'], capture_output=True, text=True); assert 'BANCO OK' in r.stdout, r.stdout + r.stderr
criar_equipe()
DAVID, KATIA, ELAINE, CIDINHA = uid('david@jcn.test'), uid('katia@jcn.test'), uid('elaine@jcn.test'), uid('cidinha@jcn.test')
banco("insert into tg_destinos (chat_id, nome, perfil_id) select 111, 'David', id from perfis where email = 'david@jcn.test'; insert into tg_destinos (chat_id, nome, perfil_id) select 222, 'Katia', id from perfis where email = 'katia@jcn.test'; insert into tg_destinos (chat_id, nome, tipo, setores) values (333, 'Grupo vendas', 'grupo', '{vendas}')")

# --- módulo desligado: guarda a mensagem, mas não responde sozinho nem avisa; vendedora não vê o menu
entregar(aviso([texto('5517991112222', 'Oi, boa tarde')]))
ok(banco("select count(*) from wpp_mensagens where direcao = 'entrada'") == '1', 'desligado: a mensagem recebida fica guardada')
ok(banco("select count(*) from wpp_mensagens where direcao = 'saida'") == '0' and banco("select count(*) from tg_fila") == '0', 'desligado: nenhuma resposta automática nem aviso')
ok(como('elaine@jcn.test', 'select wpp_acesso()') == 'f' and como('david@jcn.test', 'select wpp_acesso()') == 't', 'desligado: só a administração entra no WhatsApp')
banco("delete from wpp_conversas; delete from wpp_contatos; delete from wpp_webhook_eventos; delete from wpp_auditoria")
como('david@jcn.test', """select wpp_salvar_config('{"ativo": true}')""")
ok(banco("select ativo from wpp_config") == 't' and banco("select count(*) from wpp_auditoria where acao = 'modulo_ligado'") == '1', 'administração liga o módulo (fica na auditoria)')
_, e = tenta('elaine@jcn.test', """select wpp_salvar_config('{"ativo": false}')"""); ok(e and 'administração' in e, 'vendedora não muda configurações')

# --- possível cliente já cadastrado (sem o 55; celular com o 9) e com ligação da Elaine
como('elaine@jcn.test', """select registrar_ligacao('{"telefone":"(17) 99111-2222","loja":"Casa das Panelas","cidade":"Catanduva","uf":"SP","resultado":"interessado","tratativa":"Pediu tabela"}')""")
# --- 1ª mensagem: a Meta manda o celular antigo SEM o 9 (551791112222)
w1 = 'wamid.PRIMEIRA'
entregar(aviso([texto('551791112222', 'Oi, quero um orçamento de fogão', w1)], nomes={'551791112222': 'João da Casa'}))
cv = banco("select id from wpp_conversas")
ok(banco("select telefone from wpp_contatos") == '5517991112222', 'telefone normalizado com DDI 55 e o 9 do celular')
ok(banco("select p.loja from wpp_contatos c join prospects p on p.id = c.prospect_id") == 'CASA DAS PANELAS', 'achou o possível cliente pelo telefone, sem duplicar cadastro')
ok(banco("select count(*) from prospects") == '1', 'nenhum possível cliente novo foi criado')
ok(banco("select status || '|' || etapa || '|' || (select chave from wpp_departamentos d where d.id = departamento_id) from wpp_conversas") == 'nova|novo|recepcao', 'conversa nova entra na Recepção')
ok(banco("select responsavel_id from wpp_conversas") == DAVID, 'atribuída inicialmente ao David')
ok(banco("select sugestao_perfil_id from wpp_conversas") == ELAINE, 'sugere a Elaine (já tinha ligado para o cliente), sem transferir sozinho')
ok(banco("select string_agg(tipo, ',' order by criado_em, tipo desc) from wpp_mensagens where direcao = 'saida' and automatica") == 'texto,interativo', 'boas-vindas e opções rápidas na fila de envio')
ok(banco("select jsonb_array_length(conteudo->'lista') from wpp_mensagens where tipo = 'interativo'") == '6', 'seis opções: Orçamento, Produtos, Pedido/entrega, Financeiro, Assistência, Atendente')
tg = banco("select texto from tg_fila where chat_id = 111")
ok('Conversa nova' in tg and 'CASA DAS PANELAS' in tg and 'ELAINE' in tg, 'aviso no Telegram do David, com o possível cliente e a sugestão: ' + tg.replace('\n', ' / ')[:160])

# --- webhook duplicado: o mesmo aviso, e a mesma mensagem em outro aviso
antes = banco("select count(*) from wpp_mensagens")
entregar(aviso([texto('551791112222', 'Oi, quero um orçamento de fogão', w1)], nomes={'551791112222': 'João da Casa'}))
ok(banco("select count(*) from wpp_webhook_eventos") == '1', 'aviso idêntico repetido pela Meta: guardado uma vez só')
p2 = aviso([texto('551791112222', 'Oi, quero um orçamento de fogão', w1)]); p2['entry'][0]['changes'][0]['value']['extra'] = 1
entregar(p2)
ok(banco("select count(*) from wpp_mensagens") == antes and banco("select nao_lidas from wpp_conversas") == '1', 'mesma mensagem (mesmo ID da Meta) em outro aviso: não duplica nem soma não lidas')
ok(banco("select count(*) from wpp_mensagens where direcao = 'saida'") == '2', 'a duplicata não repete a boas-vindas')

# --- resposta do menu
entregar(aviso([{'from': '551791112222', 'id': 'wamid.MENU', 'timestamp': str(int(time.time())), 'type': 'interactive', 'interactive': {'type': 'list_reply', 'list_reply': {'id': 'menu:orcamento', 'title': 'Orçamento'}}}]))
ok(banco("select assunto from wpp_conversas") == 'Orçamento', 'opção escolhida no menu fica como assunto da conversa')

# --- permissões por perfil
def ve(email): return como(email, 'select count(*) from wpp_conversas') + '/' + como(email, 'select count(*) from wpp_mensagens')
ok(ve('david@jcn.test') != '0/0' and ve('katia@jcn.test') == ve('david@jcn.test'), 'administradores (David e Katia) veem a conversa: ' + ve('katia@jcn.test'))
for e in ('elaine@jcn.test', 'cidinha@jcn.test', 'patricia@jcn.test', 'paulo@jcn.test', 'fin@jcn.test'):
    ok(ve(e) == '0/0', f'{e.split("@")[0]}: não vê conversa da Recepção')
_, e = tenta('elaine@jcn.test', f"select wpp_assumir('{cv}')"); ok(e and 'acesso' in e, 'vendedora não assume conversa que não é dela')
_, e = tenta('patricia@jcn.test', f"select wpp_painel('{cv}')"); ok(e and 'acesso' in e, 'RH não abre o painel da conversa')
_, e = tenta('elaine@jcn.test', "insert into wpp_notas (conversa_id, texto) select id, 'x' from wpp_conversas"); ok(e and 'permission denied' in e, 'ninguém grava direto nas tabelas (só pelas funções)')

# --- David responde (janela aberta) e transfere para a Elaine
m1 = como('david@jcn.test', f"""select wpp_preparar_envio('{cv}', '{{"tipo":"texto","texto":"Olá João! Já te passo o orçamento."}}')""")
ok(banco(f"select status || '|' || enviado_por from wpp_mensagens where id = '{m1}'") == f'enviando|{DAVID}', 'resposta do David entra na fila como "enviando"')
ok(banco("select status || '|' || etapa from wpp_conversas") == 'em_atendimento|em_atendimento', 'ao responder, a conversa passa para "em atendimento"')
como('david@jcn.test', f"select wpp_anotar('{cv}', 'Cliente quer 2 fogões FF011, frete para Catanduva')")
como('david@jcn.test', f"select wpp_transferir('{cv}', '{ELAINE}', null, 'Cliente da Elaine')")
ok(banco("select responsavel_id from wpp_conversas") == ELAINE and banco("select (select chave from wpp_departamentos d where d.id = departamento_id) from wpp_conversas") == 'vendas', 'transferida para a Elaine (departamento Vendas)')
ok(ve('elaine@jcn.test') == ve('david@jcn.test') and ve('elaine@jcn.test') != '0/0', 'a Elaine passa a ver a conversa com TODO o histórico: ' + ve('elaine@jcn.test'))
ok(como('elaine@jcn.test', 'select count(*) from wpp_notas') == '1', 'e as anotações internas')
ok(ve('cidinha@jcn.test') == '0/0' and ve('mariana@jcn.test') == '0/0', 'Cidinha e Mariana continuam sem ver a conversa da Elaine')
ok(ve('katia@jcn.test') == ve('elaine@jcn.test'), 'administradores continuam vendo tudo')
ok('passou para você' in banco("select string_agg(texto, ' ') from tg_fila where chat_id <> 111"), 'aviso da transferência no Telegram (setor ou pessoal)')
ok(banco("select count(*) from wpp_transferencias") == '1', 'transferência registrada')
_, e = tenta('cidinha@jcn.test', f"""select wpp_preparar_envio('{cv}', '{{"tipo":"texto","texto":"oi"}}')"""); ok(e and 'acesso' in e, 'Cidinha não responde conversa da Elaine')
m2 = como('elaine@jcn.test', f"""select wpp_preparar_envio('{cv}', '{{"tipo":"texto","texto":"Oi João, aqui é a Elaine!"}}')"""); ok(len(m2) == 36, 'Elaine responde no login dela')

# --- liberada para o departamento (sem responsável): todas as vendedoras do departamento veem; quem responde assume
como('elaine@jcn.test', f"select wpp_transferir('{cv}', null, (select id from wpp_departamentos where chave = 'vendas'), 'Liberar')")
ok(ve('cidinha@jcn.test') != '0/0' and ve('mariana@jcn.test') != '0/0', 'liberada para Vendas: as vendedoras do departamento veem')
como('cidinha@jcn.test', f"select wpp_assumir('{cv}')")
ok(banco("select responsavel_id from wpp_conversas") == CIDINHA and ve('elaine@jcn.test') == '0/0' and ve('mariana@jcn.test') == '0/0', 'Cidinha assumiu: some para as outras')
como('david@jcn.test', f"select wpp_transferir('{cv}', '{ELAINE}')")

# --- status de entrega: enviada, entregue, lida (fora de ordem também) e erro com motivo
banco(f"select wpp_resultado_envio('{m1}', 'wamid.SAIDA1')")
entregar(aviso(statuses=[status('wamid.SAIDA1', 'read', time.time() + 2), status('wamid.SAIDA1', 'delivered', time.time() + 1)]))
ok(banco(f"select status from wpp_mensagens where id = '{m1}'") == 'lida', 'status chega fora de ordem e fica "lida" (nunca volta)')
entregar(aviso(statuses=[status('wamid.ANTES', 'delivered')]))           # status antes da resposta da Meta
banco(f"select wpp_resultado_envio('{m2}', 'wamid.ANTES')")
ok(banco(f"select status from wpp_mensagens where id = '{m2}'") == 'entregue', 'status que chegou antes da confirmação do envio é aplicado depois')
m3 = como('elaine@jcn.test', f"""select wpp_preparar_envio('{cv}', '{{"tipo":"texto","texto":"teste erro"}}')""")
banco(f"select wpp_resultado_envio('{m3}', 'wamid.ERRO')")
entregar(aviso(statuses=[status('wamid.ERRO', 'failed', erro=(131026, 'Message undeliverable', 'O número não usa WhatsApp'))]))
ok(banco(f"select status || '|' || erro_codigo || '|' || erro_texto from wpp_mensagens where id = '{m3}'").startswith('erro|131026|Message undeliverable'), 'erro com código e motivo: ' + banco(f"select erro_texto from wpp_mensagens where id = '{m3}'"))
como('elaine@jcn.test', f"select wpp_reenviar('{m3}')"); ok(banco(f"select status from wpp_mensagens where id = '{m3}'") == 'enviando', 'nova tentativa manual da mensagem com erro')
m4 = como('elaine@jcn.test', f"""select wpp_preparar_envio('{cv}', '{{"tipo":"texto","texto":"passageiro"}}')""")
banco(f"select wpp_resultado_envio('{m4}', null, '130429', 'Rate limit', true)")
ok(banco(f"select status || '|' || (proxima_tentativa > now()) from wpp_mensagens where id = '{m4}'") == 'enviando|true', 'erro passageiro (limite da Meta): fica na fila para tentar de novo mais tarde')

# --- janela de 24 horas e modelo aprovado
banco("update wpp_conversas set ultima_entrada_em = now() - interval '25 hours'")
_, e = tenta('elaine@jcn.test', f"""select wpp_preparar_envio('{cv}', '{{"tipo":"texto","texto":"oi"}}')"""); ok(e and '24 horas' in e, 'fora da janela de 24 horas: mensagem livre bloqueada')
banco("""select wpp_salvar_modelos('[{"id":"1","name":"retomar_contato","language":"pt_BR","category":"UTILITY","status":"APPROVED","components":[{"type":"BODY","text":"Olá {{1}}, aqui é {{2}} da JCN Gourmet. Podemos continuar?"}]},
                                     {"id":"2","name":"promo","language":"pt_BR","category":"MARKETING","status":"PENDING","components":[{"type":"BODY","text":"Promo"}]}]')""")
ok(banco("select variaveis from wpp_modelos where nome = 'retomar_contato'") == '2', 'modelos sincronizados (conta as variáveis do corpo)')
_, e = tenta('elaine@jcn.test', f"""select wpp_preparar_envio('{cv}', '{{"tipo":"modelo","modelo":"promo"}}')"""); ok(e and 'aprovado' in e, 'modelo não aprovado é recusado')
_, e = tenta('elaine@jcn.test', f"""select wpp_preparar_envio('{cv}', '{{"tipo":"modelo","modelo":"retomar_contato","variaveis":["João"]}}')"""); ok(e and 'variáveis' in e, 'modelo exige todas as variáveis')
m5 = como('elaine@jcn.test', f"""select wpp_preparar_envio('{cv}', '{{"tipo":"modelo","modelo":"retomar_contato","idioma":"pt_BR","variaveis":["João","Elaine"]}}')""")
ok(banco(f"select tipo || '|' || modelo_nome from wpp_mensagens where id = '{m5}'") == 'modelo|retomar_contato', 'fora da janela: modelo aprovado pode ser enviado')
entregar(aviso([texto('551791112222', 'Pode sim!')]))
ok(como('elaine@jcn.test', f"""select wpp_preparar_envio('{cv}', '{{"tipo":"texto","texto":"Ótimo!"}}')""") != '', 'cliente respondeu: janela aberta de novo')

# --- PDF de orçamento: registra no orçamento data, hora e quem enviou
como('elaine@jcn.test', "insert into orcamentos (prospect_id) select id from prospects limit 1")
oid = banco("select id from orcamentos limit 1")
_, e = tenta('cidinha@jcn.test', f"""select wpp_preparar_envio('{cv}', '{{"tipo":"documento","caminho":"{cv}/saida/x.pdf","orcamento_id":"{oid}"}}')"""); ok(e is not None, 'Cidinha não envia na conversa da Elaine')
mp = como('elaine@jcn.test', f"""select wpp_preparar_envio('{cv}', '{{"tipo":"documento","caminho":"{cv}/saida/Orcamento-1.pdf","nome_arquivo":"Orcamento-JCN-1.pdf","mime":"application/pdf","orcamento_id":"{oid}"}}')""")
_, e = tenta('elaine@jcn.test', f"""select wpp_preparar_envio('{cv}', '{{"tipo":"documento","caminho":"outra/saida/x.pdf"}}')"""); ok(e and 'inválido' in e, 'arquivo de outra conversa é recusado')
banco(f"select wpp_resultado_envio('{mp}', 'wamid.PDF')")
ok(banco(f"select (wpp_enviado_em is not null) || '|' || wpp_enviado_por || '|' || wpp_conversa_id from orcamentos where id = '{oid}'") == f'true|{ELAINE}|{cv}', 'orçamento registra data/hora, atendente e conversa do envio')
ok(banco("select etapa from wpp_conversas") == 'orcamento_enviado', 'kanban: etapa vai para "Orçamento enviado"')
pn = json.loads(como('elaine@jcn.test', f"select wpp_painel('{cv}')"))
ok(len(pn['ligacoes']) == 1 and len(pn['orcamentos']) == 1 and pn['orcamentos'][0]['wpp_enviado_por'] == 'ELAINE' and pn['prospect']['loja'] == 'CASA DAS PANELAS', 'painel do cliente: cadastro, ligações e orçamentos')

# --- kanban e situação do possível cliente
como('elaine@jcn.test', f"select wpp_mover_etapa('{cv}', 'fechado')")
ok(banco("select situacao from prospects") == 'cliente', 'etapa "Fechado" marca o possível cliente como "Virou cliente"')
_, e = tenta('cidinha@jcn.test', f"select wpp_mover_etapa('{cv}', 'perdido')"); ok(e is not None, 'Cidinha não mexe no kanban da Elaine')

# --- resolver, reabrir e cliente que volta
como('elaine@jcn.test', f"select wpp_mudar_status('{cv}', 'resolvida')"); ok(banco("select status from wpp_conversas") == 'resolvida', 'resolvida')
como('elaine@jcn.test', f"select wpp_mudar_status('{cv}', 'em_atendimento')"); ok(banco("select status from wpp_conversas") == 'em_atendimento' and banco("select count(*) from wpp_auditoria where acao = 'reabriu'") == '1', 'reaberta (auditoria "reabriu")')
como('elaine@jcn.test', f"select wpp_mudar_status('{cv}', 'resolvida')")
entregar(aviso([texto('551791112222', 'Oi de novo, chegou o fogão com defeito')]))
ok(banco("select status || '|' || responsavel_id || '|' || responsavel_anterior from wpp_conversas") == f'nova|{DAVID}|{ELAINE}', 'cliente voltou depois de resolvida: volta para a Recepção do David, guardando a Elaine como anterior')
ok(ve('elaine@jcn.test') == '0/0', 'e sai da tela da Elaine até o David transferir')

# --- sem número cadastrado: cliente novo
entregar(aviso([texto('5516988887777', 'Bom dia, vocês vendem chapa?')], nomes={'5516988887777': 'Maria'}))
cv2 = banco("select c.id from wpp_conversas c join wpp_contatos k on k.id = c.contato_id where k.wa_id = '5516988887777'")
ok(banco(f"select prospect_id is null from wpp_contatos where wa_id = '5516988887777'") == 't', 'telefone desconhecido: sem vínculo automático')
pid = como('david@jcn.test', f"""select wpp_cadastrar_prospect('{cv2}', '{{"loja":"lanchonete da maria","cidade":"ribeirão preto","uf":"sp","comprador":"maria"}}')""")
ok(banco(f"select loja || '|' || telefone || '|' || cidade from prospects where id = '{pid}'") == 'LANCHONETE DA MARIA|16988887777|RIBEIRÃO PRETO', 'cadastra o possível cliente pela conversa (maiúsculas, telefone sem 55)')
pid2 = como('david@jcn.test', f"""select wpp_cadastrar_prospect('{cv2}', '{{"loja":"outra","cidade":"x","uf":"sp"}}')""")
ok(pid2 == pid and banco("select count(*) from prospects where telefone = '16988887777'") == '1', 'cadastrar de novo não duplica: usa o mesmo')
como('david@jcn.test', f"""select wpp_salvar_contato('{cv2}', '{{"nome":"maria souza","empresa":"lanchonete","cidade":"ribeirão preto","uf":"sp","email":"Maria@Exemplo.COM"}}')""")
ok(banco("select nome || '|' || empresa || '|' || email from wpp_contatos where wa_id = '5516988887777'") == 'MARIA SOUZA|LANCHONETE|maria@exemplo.com', 'cadastro do contato em maiúsculas, e-mail em minúsculas')

# --- ninguém assumiu: avisa a Katia (uma vez)
banco("update wpp_conversas set aberta_em = now() - interval '30 minutes', ultima_entrada_em = now() - interval '30 minutes' where status = 'nova'")
antes = int(banco("select count(*) from tg_fila where chat_id = 222"))
banco("select wpp_relogio()"); banco("select wpp_relogio()")
ok(int(banco("select count(*) from tg_fila where chat_id = 222")) - antes == 2 and 'esperando' in banco("select texto from tg_fila where chat_id = 222 order by id desc limit 1"), 'conversas sem assumir há mais de 10 min: Katia avisada uma vez por conversa')
ok(banco("select count(*) from net.pedidos where url like '%/wpp-api'") != '0', 'relógio chama a função de envio quando há fila (novas tentativas)')

# --- fora do horário comercial
banco("""update wpp_config set horario = '{}'""")
entregar(aviso([texto('5511977776666', 'Alguém aí?')]))
cv3 = banco("select c.id from wpp_conversas c join wpp_contatos k on k.id = c.contato_id where k.wa_id = '5511977776666'")
ok(banco(f"select count(*) from wpp_mensagens where conversa_id = '{cv3}' and automatica and texto like '%horário%'") == '1', 'fora do horário: mensagem automática com o horário')
ok(banco(f"select status || '|' || responsavel_id from wpp_conversas where id = '{cv3}'") == f'nova|{DAVID}', 'e a conversa fica aguardando na fila do David')
entregar(aviso([texto('5511977776666', 'Alô?')]))
ok(banco(f"select count(*) from wpp_mensagens where conversa_id = '{cv3}' and automatica and texto like '%horário%'") == '1', 'o aviso de horário não se repete a cada mensagem')
banco("select wpp_relogio()"); ok(banco(f"select alerta_enviado_em is null from wpp_conversas where id = '{cv3}'") == 't', 'fora do horário o alerta da Katia não dispara')

# --- presença: aviso de outra pessoa com a conversa aberta
como('david@jcn.test', f"select wpp_estou_vendo('{cv2}')")
ok('ADMIN DAVID ROSA' in como('katia@jcn.test', f"select wpp_estou_vendo('{cv2}')"), 'Katia vê que o David está com a conversa aberta')

# --- novidades e relatório
nv = json.loads(como('david@jcn.test', "select wpp_novidades(now() - interval '1 hour')"))
ok(nv['minhas_novas'] >= 2 and len(nv['mudou']) == 3, f"novidades do David: {nv['minhas_novas']} novas, {len(nv['mudou'])} conversas mudaram")
ok(json.loads(como('elaine@jcn.test', "select wpp_novidades(now() - interval '1 hour')"))['mudou'] == [], 'novidades da Elaine não mostram conversas dos outros')
rel = json.loads(como('katia@jcn.test', "select wpp_relatorio(current_date - 1, current_date)"))
ok(rel['recebidas'] >= 6 and rel['orcamentos'] == 1 and rel['alertas'] == 2, f"relatório: {rel['recebidas']} recebidas, {rel['orcamentos']} orçamento, {rel['alertas']} alertas")
_, e = tenta('elaine@jcn.test', "select wpp_relatorio(current_date, current_date)"); ok(e and 'administração' in e, 'vendedora não vê relatório')
ok(como('elaine@jcn.test', 'select count(*) from wpp_auditoria') == '0' and int(como('david@jcn.test', 'select count(*) from wpp_auditoria')) > 10, 'auditoria só para a administração')

# --- desligar: vendedoras perdem o acesso; nada cai
como('katia@jcn.test', """select wpp_salvar_config('{"ativo": false}')""")
ok(ve('elaine@jcn.test') == '0/0' and como('elaine@jcn.test', 'select wpp_acesso()') == 'f', 'desligado: vendedoras sem acesso')
_, e = tenta('david@jcn.test', f"""select wpp_preparar_envio('{cv2}', '{{"tipo":"texto","texto":"x"}}')"""); ok(e and 'desligado' in e, 'desligado: envio bloqueado')
entregar(aviso([texto('5516988887777', 'ainda funciona?')])); ok(banco("select count(*) from wpp_mensagens where texto = 'ainda funciona?'") == '1', 'desligado: o webhook continua guardando as mensagens')
print('\nFALHAS: ' + (', '.join(F) if F else 'nenhuma'))
