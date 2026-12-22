#!/usr/bin/env python3
"""Imitação da WhatsApp Cloud API (graph.facebook.com) para os testes: aceita envios, mídias e modelos e guarda o que recebeu.
Uso: graph_falso.py <porta> <token>. Destinatário 5511900000000 = erro 131030 (fora da lista do número de teste);
5511900000001 = erro passageiro (131000) na primeira tentativa."""
import sys, json, uuid, threading
from flask import Flask, request, Response
PORTA, TOKEN = int(sys.argv[1]), sys.argv[2]
app = Flask(__name__); ENVIADAS = []; MIDIAS = {}; FALHOU = set(); trava = threading.Lock()
ARQ = {'7001': (b'\x89PNG\r\n\x1a\nfoto-de-teste', 'image/png'), '7002': (b'OggS-audio-de-teste', 'audio/ogg'), '7003': (b'%PDF-1.4 pdf do cliente', 'application/pdf')}
def j(o, st=200): return Response(json.dumps(o), st, mimetype='application/json')
def erro(code, msg, st=400): return j({'error': {'message': msg, 'type': 'OAuthException', 'code': code, 'error_data': {'messaging_product': 'whatsapp', 'details': msg}, 'fbtrace_id': 'x'}}, st)
@app.before_request
def autent():
    if request.path.startswith('/arquivo/'): return None
    if request.path.startswith('/__'): return None
    if request.headers.get('Authorization') != 'Bearer ' + TOKEN: return erro(190, 'Invalid OAuth access token', 401)
@app.post('/<v>/<phone>/messages')
def mensagens(v, phone):
    b = request.get_json(force=True)
    if b.get('to') == '5511900000000': return erro(131030, 'Recipient phone number not in allowed list')
    if b.get('to') == '5511900000001':
        with trava:
            if 'x' not in FALHOU: FALHOU.add('x'); return erro(131000, 'Something went wrong', 500)
    w = 'wamid.FALSO' + uuid.uuid4().hex[:12]
    with trava: ENVIADAS.append({'phone': phone, 'corpo': b, 'wamid': w})
    return j({'messaging_product': 'whatsapp', 'contacts': [{'input': b['to'], 'wa_id': b['to']}], 'messages': [{'id': w}]})
@app.post('/<v>/<phone>/media')
def subir(v, phone):
    f = request.files['file']; i = str(uuid.uuid4().int)[:16]
    with trava: MIDIAS[i] = {'nome': f.filename, 'tipo': request.form.get('type'), 'tamanho': len(f.read())}
    return j({'id': i})
@app.get('/<v>/<obj>')
def objeto(v, obj):
    if obj in ARQ: return j({'url': f'http://127.0.0.1:{PORTA}/arquivo/{obj}', 'mime_type': ARQ[obj][1], 'file_size': len(ARQ[obj][0]), 'id': obj})
    if obj == '200000000000001': return j({'display_phone_number': '+55 17 3522-3666', 'verified_name': 'JCN Gourmet', 'quality_rating': 'GREEN', 'code_verification_status': 'VERIFIED', 'id': obj})   # número oficial
    return j({'display_phone_number': '15551234567', 'verified_name': 'Test Number', 'quality_rating': 'GREEN', 'code_verification_status': 'NOT_VERIFIED', 'id': obj})
@app.post('/<v>/<phone>/register')
def registrar(v, phone):
    b = request.get_json(force=True)
    return j({'success': True}) if b.get('pin') and len(b['pin']) == 6 else erro(100, 'Invalid parameter')
@app.route('/<v>/<waba>/subscribed_apps', methods=['GET', 'POST'])
def assinar(v, waba):
    return j({'success': True}) if request.method == 'POST' else j({'data': [{'whatsapp_business_api_data': {'name': 'JCN'}}]})
@app.get('/<v>/<waba>/message_templates')
def modelos(v, waba):
    return j({'data': [
        {'id': '1', 'name': 'hello_world', 'language': 'en_US', 'status': 'APPROVED', 'category': 'UTILITY', 'components': [{'type': 'BODY', 'text': 'Hello World'}]},
        {'id': '2', 'name': 'retomar_contato', 'language': 'pt_BR', 'status': 'APPROVED', 'category': 'UTILITY', 'components': [{'type': 'BODY', 'text': 'Olá {{1}}, aqui é {{2}} da JCN Gourmet. Podemos continuar a conversa?'}]},
        {'id': '3', 'name': 'promocao_natal', 'language': 'pt_BR', 'status': 'PENDING', 'category': 'MARKETING', 'components': [{'type': 'BODY', 'text': 'Promoção'}]}]})
@app.get('/arquivo/<i>')
def arquivo(i):
    if request.headers.get('Authorization') != 'Bearer ' + TOKEN: return Response('negado', 401)
    return Response(ARQ[i][0], 200, mimetype=ARQ[i][1])
@app.get('/__enviadas')
def enviadas(): return j({'enviadas': ENVIADAS, 'midias': MIDIAS})
if __name__ == '__main__':
    import logging; logging.getLogger('werkzeug').setLevel(logging.ERROR)
    app.run('127.0.0.1', PORTA, threaded=True)
