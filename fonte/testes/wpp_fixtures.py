# apoio aos testes do WhatsApp: equipe com um usuário de cada perfil e avisos do webhook iguais aos que a Meta manda
import json, time, uuid, hashlib, subprocess
from base import banco, PSQL

SENHA = 'Teste#2026'
EQUIPE = [('ADMIN DAVID ROSA', 'david@jcn.test', 'admin'), ('ADMIN KATIA', 'katia@jcn.test', 'admin'), ('ELAINE', 'elaine@jcn.test', 'vendedor'),
          ('CIDINHA', 'cidinha@jcn.test', 'vendedor'), ('MARIANA GARCIA', 'mariana@jcn.test', 'vendedor'), ('PATRÍCIA RH', 'patricia@jcn.test', 'rh_assistente'),
          ('PAULO REP', 'paulo@jcn.test', 'representante'), ('FINANCEIRO', 'fin@jcn.test', 'financeiro')]
PHONE_ID = '109876543210987'

def criar_equipe():
    for nome, email, papel in EQUIPE:
        banco(f"insert into auth.users (email, encrypted_password, email_confirmed_at) values ('{email}', crypt('{SENHA}', gen_salt('bf', 4)), now()) on conflict (email) do nothing")
        banco(f"insert into perfis (id, nome, email, papel, empresa) select id, '{nome}', email, '{papel}', 'JCN Gourmet' from auth.users where email = '{email}' on conflict (id) do nothing")
    # como na primeira instalação: Recepção = administradores, Vendas = vendedoras, David na recepção e Katia no alerta
    banco("""insert into wpp_departamento_membros select d.id, p.id from wpp_departamentos d join perfis p on (d.chave = 'recepcao' and p.papel::text = 'admin') or (d.chave = 'vendas' and p.papel::text = 'vendedor') on conflict do nothing;
             update wpp_config set recepcao_perfil_id = (select id from perfis where email = 'david@jcn.test'), alerta_perfil_id = (select id from perfis where email = 'katia@jcn.test'),
               horario = '{"1":["00:00","23:59"],"2":["00:00","23:59"],"3":["00:00","23:59"],"4":["00:00","23:59"],"5":["00:00","23:59"],"6":["00:00","23:59"],"7":["00:00","23:59"]}' where id = 1""")

def uid(email): return banco(f"select id from perfis where email = '{email}'")

def como(email, q):
    """roda q como a pessoa logada (papel authenticated, com as regras do banco valendo)"""
    u = uid(email)
    r = subprocess.run(PSQL + ['-q', '-f', '-'], input=f"begin;\nset local request.jwt.claim.sub = '{u}';\nset local role authenticated;\n{q};\ncommit;\n", capture_output=True, text=True)
    if r.returncode: raise RuntimeError(r.stderr.strip())
    return r.stdout.strip()

def tenta(email, q):
    try: return como(email, q), None
    except RuntimeError as e: return None, str(e)

def aviso(mensagens=(), statuses=(), nomes=None):
    """um POST do webhook da Meta (objeto whatsapp_business_account)"""
    v = {'messaging_product': 'whatsapp', 'metadata': {'display_phone_number': '15551234567', 'phone_number_id': PHONE_ID}}
    if mensagens:
        v['contacts'] = [{'profile': {'name': (nomes or {}).get(m['from'], 'Cliente Teste')}, 'wa_id': m['from']} for m in mensagens]
        v['messages'] = list(mensagens)
    if statuses: v['statuses'] = list(statuses)
    return {'object': 'whatsapp_business_account', 'entry': [{'id': '123456789012345', 'changes': [{'field': 'messages', 'value': v}]}]}

def texto(de, corpo, wamid=None, ts=None):
    return {'from': de, 'id': wamid or 'wamid.' + uuid.uuid4().hex, 'timestamp': str(int(ts or time.time())), 'type': 'text', 'text': {'body': corpo}}

def midia(de, tipo, mime, nome=None, legenda=None):
    o = {'id': str(uuid.uuid4().int)[:15], 'mime_type': mime, 'sha256': 'x'}
    if nome: o['filename'] = nome
    if legenda: o['caption'] = legenda
    return {'from': de, 'id': 'wamid.' + uuid.uuid4().hex, 'timestamp': str(int(time.time())), 'type': tipo, tipo: o}

def status(wamid, st, ts=None, erro=None):
    s = {'id': wamid, 'status': st, 'timestamp': str(int(ts or time.time())), 'recipient_id': '5517991112222'}
    if erro: s['errors'] = [{'code': erro[0], 'title': erro[1], 'message': erro[1], 'error_data': {'details': erro[2] if len(erro) > 2 else erro[1]}}]
    return s

def entregar(payload):
    """o que a função wpp-webhook faz: guarda o aviso (uma vez por conteúdo) e processa"""
    corpo = json.dumps(payload)
    h = hashlib.sha256(corpo.encode()).hexdigest()
    ide = banco(f"select wpp_receber_evento($j${corpo}$j$::jsonb, '{h}')")
    banco("select wpp_processar_eventos(50)")
    return ide

# ---------- funções do Supabase rodando de verdade (Deno) + imitação da Meta
import os, sys, hmac, urllib.request, urllib.error
GP, FA, FW = 8811, 8801, 8802
TOKEN, SEGREDO, VERIFY = 'EAAteste-token-falso', 'segredo-do-app-teste', 'verifica-jcn'
def subir_tudo():
    from base import subir, R, B
    os.environ['NO_PROXY'] = os.environ['no_proxy'] = '127.0.0.1,localhost'
    procs = [subir({'EMU_FUNCOES': f'wpp-api={FA},wpp-webhook={FW}'})]
    procs.append(subprocess.Popen([sys.executable, R + '/emu/graph_falso.py', str(GP), TOKEN], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL))
    env = dict(os.environ, SUPABASE_URL=B.rstrip('/'), SUPABASE_SERVICE_ROLE_KEY='sb_secret_teste', SUPABASE_ANON_KEY='sb_publishable_teste', WPP_TOKEN=TOKEN, WPP_APP_SECRET=SEGREDO,
               WPP_VERIFY_TOKEN=VERIFY, WPP_GRAPH_URL=f'http://127.0.0.1:{GP}', WPP_WABA_ID='123456789012345', DENO_NO_UPDATE_CHECK='1')
    for nome, porta in (('wpp-api', FA), ('wpp-webhook', FW)):
        procs.append(subprocess.Popen(['deno', 'run', '--allow-net', '--allow-env', f'--allow-read={R}', R + '/emu/deno_local.ts', f'file://{R}/supabase/{nome}/index.ts'],
                                      env=dict(env, PORT=str(porta)), stderr=open(f'/tmp/deno-{nome}.log', 'w'), stdout=subprocess.DEVNULL))
    time.sleep(4)
    return procs
def webhook_http(payload, espera=1.5):
    from base import B
    corpo = json.dumps(payload).encode()
    rq = urllib.request.Request(B.rstrip('/') + '/functions/v1/wpp-webhook', data=corpo, method='POST',
        headers={'Content-Type': 'application/json', 'X-Hub-Signature-256': 'sha256=' + hmac.new(SEGREDO.encode(), corpo, hashlib.sha256).hexdigest()})
    st = urllib.request.urlopen(rq, timeout=60).status; time.sleep(espera); return st
def meta(): return json.load(urllib.request.urlopen(f'http://127.0.0.1:{GP}/__enviadas'))
