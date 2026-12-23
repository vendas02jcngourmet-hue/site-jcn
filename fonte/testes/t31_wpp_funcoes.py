# WhatsApp (fase 1), funções do Supabase rodando de verdade (Deno) contra uma imitação da Cloud API da Meta:
# webhook (verificação, assinatura, duplicado), respostas automáticas, envio de texto, PDF e modelo, mídia recebida,
# erros da Meta (com e sem nova tentativa) e quem pode chamar cada ação
import sys; sys.path.insert(0, '/home/claude/real/testes')
from base import *
from wpp_fixtures import *
import hmac, hashlib, urllib.request, urllib.error, signal

GP, FA, FW = 8811, 8801, 8802
TOKEN, SEGREDO, VERIFY = 'EAAteste-token-falso', 'segredo-do-app-teste', 'verifica-jcn'
procs = []
srv = subir({'EMU_FUNCOES': f'wpp-api={FA},wpp-webhook={FW}'}); procs.append(srv)
procs.append(subprocess.Popen([sys.executable, R + '/emu/graph_falso.py', str(GP), TOKEN], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL))
env = dict(os.environ, SUPABASE_URL=B.rstrip('/'), SUPABASE_SERVICE_ROLE_KEY='sb_secret_teste', SUPABASE_ANON_KEY='sb_publishable_teste', WPP_TOKEN=TOKEN, WPP_APP_SECRET=SEGREDO,
           WPP_VERIFY_TOKEN=VERIFY, WPP_GRAPH_URL=f'http://127.0.0.1:{GP}', WPP_WABA_ID='123456789012345', DENO_NO_UPDATE_CHECK='1', NO_PROXY='127.0.0.1,localhost', no_proxy='127.0.0.1,localhost')
for nome, porta in (('wpp-api', FA), ('wpp-webhook', FW)):
    procs.append(subprocess.Popen(['deno', 'run', '--allow-net', '--allow-env', f'--allow-read={R}', R + '/emu/deno_local.ts', f'file://{R}/supabase/{nome}/index.ts'], env=dict(env, PORT=str(porta)), stderr=open(f'/tmp/deno-{nome}.log', 'w'), stdout=subprocess.DEVNULL))
time.sleep(4)

def http(metodo, caminho, corpo=None, cab=None):
    rq = urllib.request.Request(B.rstrip('/') + caminho, data=corpo if isinstance(corpo, (bytes, type(None))) else json.dumps(corpo).encode(), headers=cab or {}, method=metodo)
    try: r = urllib.request.urlopen(rq, timeout=60); return r.status, r.read().decode(errors='replace')
    except urllib.error.HTTPError as e: return e.code, e.read().decode(errors='replace')
def webhook(payload, assinar=True, segredo=SEGREDO):
    corpo = json.dumps(payload).encode()
    cab = {'Content-Type': 'application/json'}
    if assinar: cab['X-Hub-Signature-256'] = 'sha256=' + hmac.new(segredo.encode(), corpo, hashlib.sha256).hexdigest()
    st, _ = http('POST', '/functions/v1/wpp-webhook', corpo, cab); time.sleep(1.5); return st
def login(email):
    st, t = http('POST', '/auth/v1/token?grant_type=password', {'email': email, 'password': SENHA}, {'apikey': 'sb_publishable_teste', 'Content-Type': 'application/json'})
    return json.loads(t)['access_token']
def api(acao, jwt=None, extra=None):
    cab = {'Content-Type': 'application/json', 'apikey': 'sb_publishable_teste'}
    if jwt: cab['Authorization'] = 'Bearer ' + jwt
    cab.update(extra or {})
    st, t = http('POST', '/functions/v1/wpp-api', {'acao': acao}, cab); return st, (json.loads(t) if t.startswith('{') else t)
def rpc(jwt, fn, args):
    st, t = http('POST', '/rest/v1/rpc/' + fn, args, {'Content-Type': 'application/json', 'apikey': 'sb_publishable_teste', 'Authorization': 'Bearer ' + jwt})
    return st, (json.loads(t) if t else None)
def meta(): return json.load(urllib.request.urlopen(f'http://127.0.0.1:{GP}/__enviadas'))

try:
    criar_equipe(); banco("update wpp_config set ativo = true")
    # --- verificação do webhook (GET da Meta)
    st, t = http('GET', f'/functions/v1/wpp-webhook?hub.mode=subscribe&hub.verify_token={VERIFY}&hub.challenge=12345')
    ok(st == 200 and t == '12345', 'verificação do webhook devolve o hub.challenge')
    st, _ = http('GET', '/functions/v1/wpp-webhook?hub.mode=subscribe&hub.verify_token=errado&hub.challenge=1'); ok(st == 403, 'token de verificação errado: recusado')
    # --- assinatura
    p1 = aviso([texto('5517991112222', 'Olá, quero orçamento', 'wamid.E1')], nomes={'5517991112222': 'João'})
    ok(webhook(p1, assinar=False) == 401 and banco("select count(*) from wpp_webhook_eventos") == '0', 'sem assinatura: recusado e nada gravado')
    ok(webhook(p1, segredo='outro') == 401 and banco("select count(*) from wpp_webhook_eventos") == '0', 'assinatura de outro segredo: recusado')
    ok(webhook(p1) == 200, 'assinatura certa: 200')
    time.sleep(2)
    ok(banco("select count(*) from wpp_mensagens where direcao = 'entrada'") == '1', 'mensagem gravada a partir do webhook')
    env_ = meta()['enviadas']
    ok(len(env_) == 2 and env_[0]['corpo']['type'] == 'text' and env_[1]['corpo']['type'] == 'interactive' and env_[0]['corpo']['to'] == '5517991112222', 'boas-vindas e lista de opções enviadas à Meta em segundo plano')
    ok(len(env_[1]['corpo']['interactive']['action']['sections'][0]['rows']) == 4 and all(len(r['title']) <= 24 and 0 < len(r.get('description', '')) <= 72 for r in env_[1]['corpo']['interactive']['action']['sections'][0]['rows']), 'lista com as 4 opções, títulos e descrições dentro do limite da Meta')
    ok(banco("select string_agg(status, ',') from wpp_mensagens where automatica") == 'enviada,enviada' and banco("select count(*) from wpp_mensagens where wamid like 'wamid.FALSO%'") == '2', 'mensagens automáticas ficam "enviada" com o ID oficial da Meta')
    # --- duplicado
    ok(webhook(p1) == 200 and banco("select count(*) from wpp_webhook_eventos") == '1' and banco("select count(*) from wpp_mensagens") == '3' and len(meta()['enviadas']) == 2, 'webhook duplicado: responde 200, não grava de novo e não reenvia a boas-vindas')
    # --- status vindo da Meta
    w = banco("select wamid from wpp_mensagens where automatica order by criado_em limit 1")
    webhook(aviso(statuses=[status(w, 'delivered'), status(w, 'read', time.time() + 1)]))
    ok(banco(f"select status from wpp_mensagens where wamid = '{w}'") == 'lida', 'status "lida" recebido pelo webhook')
    # --- mídia recebida: foto, áudio e PDF baixados para a pasta privada
    def mid(i, tipo, mime, nome=None):
        m = midia('5517991112222', tipo, mime, nome); m[tipo]['id'] = i; return m
    webhook(aviso([mid('7001', 'image', 'image/png'), mid('7002', 'audio', 'audio/ogg'), mid('7003', 'document', 'application/pdf', 'pedido.pdf')]))
    time.sleep(2)
    ok(banco("select count(*) from wpp_midias where origem = 'entrada' and status = 'ok' and caminho like '%/entrada/%'") == '3', 'foto, áudio e PDF recebidos e guardados na pasta privada: ' + banco("select string_agg(status || ' ' || coalesce(erro, ''), ', ') from wpp_midias"))
    cam = banco("select caminho from wpp_midias where mime = 'image/png'")
    cv = banco("select id from wpp_conversas")
    david, elaine, cidinha = login('david@jcn.test'), login('elaine@jcn.test'), login('cidinha@jcn.test')
    st, _ = http('GET', '/storage/v1/object/authenticated/whatsapp/' + cam, cab={'apikey': 'sb_publishable_teste', 'Authorization': 'Bearer ' + david}); ok(st == 200, 'David abre a foto (com login)')
    st, _ = http('GET', '/storage/v1/object/authenticated/whatsapp/' + cam, cab={'apikey': 'sb_publishable_teste', 'Authorization': 'Bearer ' + elaine}); ok(st != 200, 'Elaine não abre a foto de conversa que não é dela')
    st, _ = http('GET', '/storage/v1/object/public/whatsapp/' + cam); ok(st != 200, 'sem login a foto não abre (pasta privada)')
    # --- quem pode chamar a função
    st, _ = api('trabalhar'); ok(st == 401, 'sem login: wpp-api recusa')
    st, _ = api('trabalhar', extra={'x-wpp-segredo': 'chute'}); ok(st == 401, 'segredo interno errado: recusa')
    st, _ = api('trabalhar', login('patricia@jcn.test')); ok(st == 401, 'RH logada: recusa')
    st, _ = api('trabalhar', extra={'x-wpp-segredo': banco("select decrypted_secret from vault.decrypted_secrets where name = 'wpp_segredo_interno'")}); ok(st == 200, 'relógio do banco (segredo interno): aceito')
    # --- David responde com texto
    st, mid1 = rpc(david, 'wpp_preparar_envio', {'p_conversa': cv, 'p': {'tipo': 'texto', 'texto': 'Olá João, aqui é o David!'}})
    st, r = api('trabalhar', david)
    ok(st == 200 and banco(f"select status from wpp_mensagens where id = '{mid1}'") == 'enviada' and meta()['enviadas'][-1]['corpo']['text']['body'] == 'Olá João, aqui é o David!', 'David responde: mensagem entregue à Meta (' + json.dumps(r) + ')')
    # --- PDF de orçamento: a tela sobe o arquivo na pasta privada e pede o envio
    pdf = b'%PDF-1.4\n% orcamento de teste\n'
    st, _ = http('POST', f'/storage/v1/object/whatsapp/{cv}/saida/orc-1.pdf', pdf, {'apikey': 'sb_publishable_teste', 'Authorization': 'Bearer ' + elaine, 'Content-Type': 'application/pdf'})
    ok(st != 200, 'Elaine não sobe arquivo em conversa que não é dela')
    st, _ = http('POST', f'/storage/v1/object/whatsapp/{cv}/saida/orc-1.pdf', pdf, {'apikey': 'sb_publishable_teste', 'Authorization': 'Bearer ' + david, 'Content-Type': 'application/pdf'}); ok(st == 200, 'David sobe o PDF na pasta privada da conversa')
    st, mid2 = rpc(david, 'wpp_preparar_envio', {'p_conversa': cv, 'p': {'tipo': 'documento', 'caminho': f'{cv}/saida/orc-1.pdf', 'nome_arquivo': 'Orcamento-JCN-12.pdf', 'mime': 'application/pdf', 'texto': 'Segue o orçamento'}})
    api('trabalhar', david); ult = meta()['enviadas'][-1]['corpo']
    ok(ult['type'] == 'document' and ult['document']['filename'] == 'Orcamento-JCN-12.pdf' and ult['document']['caption'] == 'Segue o orçamento' and ult['document']['id'] in meta()['midias'], 'PDF enviado como documento (subido antes para a Meta), com nome e legenda')
    ok(banco(f"select m.status || '|' || (d.meta_id is not null) from wpp_mensagens m join wpp_midias d on d.id = m.midia_id where m.id = '{mid2}'") == 'enviada|true', 'documento "enviada" e o ID da mídia na Meta guardado')
    # --- transferência e permissão da vendedora
    rpc(david, 'wpp_transferir', {'p_conversa': cv, 'p_perfil': uid('elaine@jcn.test'), 'p_departamento': None, 'p_motivo': 'Cliente da Elaine'})
    st, mid3 = rpc(cidinha, 'wpp_preparar_envio', {'p_conversa': cv, 'p': {'tipo': 'texto', 'texto': 'intrusa'}}); ok(st >= 400, 'Cidinha não envia na conversa da Elaine')
    st, mid3 = rpc(elaine, 'wpp_preparar_envio', {'p_conversa': cv, 'p': {'tipo': 'texto', 'texto': 'Oi João, aqui é a Elaine'}}); api('trabalhar', elaine)
    ok(st == 200 and banco(f"select status from wpp_mensagens where id = '{mid3}'") == 'enviada', 'Elaine responde no login dela, mesmo número')
    # --- erro definitivo (número fora da lista de teste) e erro passageiro (nova tentativa)
    webhook(aviso([texto('5511900000000', 'oi')])); webhook(aviso([texto('5511900000001', 'oi')]))
    time.sleep(2)
    e1 = banco("select string_agg(distinct m.status || '|' || coalesce(m.erro_codigo, ''), ',') from wpp_mensagens m join wpp_conversas c on c.id = m.conversa_id join wpp_contatos k on k.id = c.contato_id where k.wa_id = '5511900000000' and m.direcao = 'saida'")
    ok(e1 == 'erro|131030', 'número fora da lista do número de teste: erro 131030 guardado')
    ok('lista de destinatários' in banco("select erro_texto from wpp_mensagens where erro_codigo = '131030' limit 1"), 'motivo do erro em português: ' + banco("select erro_texto from wpp_mensagens where erro_codigo = '131030' limit 1"))
    pend = banco("select count(*) from wpp_mensagens m join wpp_conversas c on c.id = m.conversa_id join wpp_contatos k on k.id = c.contato_id where k.wa_id = '5511900000001' and m.status = 'enviando' and m.erro_codigo = '131000'")
    ok(pend == '1', 'erro passageiro da Meta: a mensagem continua na fila, com o motivo, para nova tentativa')
    banco("update wpp_mensagens set proxima_tentativa = now() where status = 'enviando'"); api('trabalhar', david)
    ok(banco("select count(*) from wpp_mensagens m join wpp_conversas c on c.id = m.conversa_id join wpp_contatos k on k.id = c.contato_id where k.wa_id = '5511900000001' and m.direcao = 'saida' and m.status = 'enviada'") == '2', 'na nova tentativa sai, sem duplicar')
    # --- modelos
    st, r = api('sincronizar_modelos', elaine); ok(st == 403, 'vendedora não sincroniza modelos')
    st, r = api('sincronizar_modelos', david); ok(st == 200 and r.get('modelos') == 3 and banco("select count(*) from wpp_modelos where status = 'APPROVED'") == '2', 'administração sincroniza os modelos da Meta: ' + json.dumps(r))
    st, r = api('testar', david); ok(st == 200 and r.get('numero') == '15551234567', 'teste da conexão com a Meta: ' + json.dumps(r))
    banco(f"update wpp_conversas set ultima_entrada_em = now() - interval '30 hours' where id = '{cv}'")
    st, _ = rpc(elaine, 'wpp_preparar_envio', {'p_conversa': cv, 'p': {'tipo': 'texto', 'texto': 'oi'}}); ok(st >= 400, 'fora da janela de 24 h: texto livre recusado')
    st, mid4 = rpc(elaine, 'wpp_preparar_envio', {'p_conversa': cv, 'p': {'tipo': 'modelo', 'modelo': 'retomar_contato', 'idioma': 'pt_BR', 'variaveis': ['JOÃO', 'Elaine']}}); api('trabalhar', elaine)
    ult = meta()['enviadas'][-1]['corpo']
    ok(ult['type'] == 'template' and ult['template']['name'] == 'retomar_contato' and [p['text'] for p in ult['template']['components'][0]['parameters']] == ['JOÃO', 'Elaine'], 'modelo aprovado enviado fora da janela, com as variáveis')
    # --- segredos não aparecem nos logs nem nas respostas
    logs = open('/tmp/deno-wpp-api.log').read() + open('/tmp/deno-wpp-webhook.log').read()
    ok(TOKEN not in logs and SEGREDO not in logs, 'token e App Secret não aparecem nos logs das funções')
finally:
    for p in procs: p.terminate()
print('\nFALHAS: ' + (', '.join(F) if F else 'nenhuma'))
