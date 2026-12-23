# WhatsApp: segundo nível de opções (atualização 21). Revenda / lojista -> lista de regiões -> resposta da região e
# conversa atribuída à vendedora (Elaine, Cidinha ou Mariana), com etiqueta Revenda e departamento Vendas.
# Sem repetir, e tudo editável em Configurações > Opções rápidas.
import sys; sys.path.insert(0, '/home/claude/real/testes')
from base import *
from wpp_fixtures import *

procs = subir_tudo()
SHOTS = R + '/testes/shots/'; os.makedirs(SHOTS, exist_ok=True)
try:
    criar_equipe(); banco("update wpp_config set ativo = true")
    # a atualização roda de novo depois de a equipe existir (como no Supabase): preenche quem recebe cada região, sem duplicar nada
    r = subprocess.run(PSQL + ['-q', '-1', '-f', R + '/sql/atualizacao-21.sql'], capture_output=True, text=True); ok(r.returncode == 0, 'atualização 21 roda de novo sem erro ' + r.stderr[-200:])
    DAVID, ELAINE, CIDINHA, MARIANA = (uid(x + '@jcn.test') for x in ('david', 'elaine', 'cidinha', 'mariana'))
    saidas = lambda cv: banco(f"select coalesce(string_agg(tipo || ':' || left(coalesce(texto, ''), 30), ' | ' order by criado_em), '') from wpp_mensagens where conversa_id = '{cv}' and direcao = 'saida'")
    conv = lambda tel: banco(f"select c.id from wpp_conversas c join wpp_contatos k on k.id = c.contato_id where k.telefone = '{tel}'")
    def escolher(de, rid, titulo):
        entregar(aviso([{'from': de, 'id': 'wamid.' + uuid.uuid4().hex, 'timestamp': str(int(time.time())), 'type': 'interactive', 'interactive': {'type': 'list_reply', 'list_reply': {'id': rid, 'title': titulo}}}]))
    estado = lambda cv: banco(f"select (select chave from wpp_departamentos d where d.id = departamento_id) || '|' || coalesce(responsavel_id::text, '-') || '|' || coalesce(opcao, '-') || '|' || coalesce(assunto, '-') || '|' || (select coalesce(string_agg(e.nome, ','), '') from wpp_conversa_etiquetas ce join wpp_etiquetas e on e.id = ce.etiqueta_id where ce.conversa_id = c.id) from wpp_conversas c where id = '{cv}'")

    rev = [o for o in json.loads(banco("select opcoes from wpp_config")) if o['id'] == 'revenda'][0]
    ok(rev['sub_texto'] == 'Perfeito! Escolha a sua região:' and [s['titulo'] for s in rev['subopcoes']] == ['SP Capital e Campinas', 'SP Litoral e Sorocaba', 'Outras regiões do Brasil'], 'Revenda com as 3 regiões, na ordem pedida')
    ok([s['responsavel'] for s in rev['subopcoes']] == [ELAINE, CIDINHA, MARIANA], 'cada região com a vendedora certa (Elaine, Cidinha, Mariana)')
    ok(rev['subopcoes'][2]['descricao'] == 'Norte, Nordeste, Centro-Oeste e Sul (RS e SC)' and rev['subopcoes'][2]['resposta'].startswith('Sua região é atendida pela Mariana — (17) 99716-4377'), 'descrição e resposta exatas')
    ok(banco("select count(*) from jsonb_array_elements((select opcoes from wpp_config))") == '4', 'as outras opções continuam iguais')

    # --- fluxo completo: Revenda -> lista de regiões -> SP Capital -> Elaine
    entregar(aviso([texto('5517992220001', 'Oi')])); cv = conv('5517992220001')
    escolher('5517992220001', 'op:revenda', 'Revenda / lojista')
    ok(saidas(cv).endswith('interativo:Perfeito! Escolha a sua região') and 'Perfeito! Nosso atendimento' not in saidas(cv), 'Revenda: manda a lista de regiões no lugar da resposta única')
    lista = json.loads(banco(f"select conteudo->'lista' from wpp_mensagens where conversa_id = '{cv}' and tipo = 'interativo' order by criado_em desc limit 1"))
    ok([(x['id'], x['title'], x['description']) for x in lista] == [('sub:revenda:sp_capital', 'SP Capital e Campinas', 'Vale do Paraíba, Ribeirão Preto, São José do Rio Preto, PR e RJ'),
        ('sub:revenda:sp_litoral', 'SP Litoral e Sorocaba', 'Baixada Santista, Bauru/Marília, Presidente Prudente, MG e ES'), ('sub:revenda:outras', 'Outras regiões do Brasil', 'Norte, Nordeste, Centro-Oeste e Sul (RS e SC)')], 'lista de regiões com título e descrição')
    ok(estado(cv) == f'vendas|{DAVID}|revenda|Revenda / lojista|Revenda', 'depois da primeira escolha: Vendas, ainda com o David, etiqueta Revenda')
    escolher('5517992220001', 'sub:revenda:sp_capital', 'SP Capital e Campinas')
    ok(saidas(cv).endswith('texto:Sua região é atendida pela Ela'), 'região escolhida: resposta só com a Elaine')
    ok(estado(cv) == f'vendas|{ELAINE}|revenda/sp_capital|Revenda / lojista · SP Capital e Campinas|Revenda', 'conversa atribuída à Elaine, Vendas, etiqueta Revenda mantida')
    ok(banco(f"select de_perfil_id || '>' || para_perfil_id || '|' || motivo from wpp_transferencias where conversa_id = '{cv}'") == f'{DAVID}>{ELAINE}|Escolha do cliente no WhatsApp: SP Capital e Campinas', 'histórico de transferência registrado')
    ok(banco(f"select status || '|' || (assumida_em is null) from wpp_conversas where id = '{cv}'") == 'nova|true', 'continua Nova, esperando a Elaine assumir (alerta da Katia continua valendo)')
    ok(como('elaine@jcn.test', f"select count(*) from wpp_conversas where id = '{cv}'").endswith('1') and como('cidinha@jcn.test', f"select count(*) from wpp_conversas where id = '{cv}'").endswith('0'), 'Elaine vê a conversa; Cidinha não')
    n = saidas(cv).count('|')
    escolher('5517992220001', 'sub:revenda:outras', 'Outras regiões do Brasil')
    escolher('5517992220001', 'op:revenda', 'Revenda / lojista')
    ok(saidas(cv).count('|') == n and estado(cv).split('|')[1] == ELAINE, 'segunda escolha de região (ou de opção): nenhuma resposta e continua com a Elaine')

    # --- as outras duas regiões
    for tel, sid, tit, quem, ini in (('5517992220002', 'sp_litoral', 'SP Litoral e Sorocaba', CIDINHA, 'Sua região é atendida pela Cidinha — (17) 99659-1604'),
                                     ('5517992220003', 'outras', 'Outras regiões do Brasil', MARIANA, 'Sua região é atendida pela Mariana — (17) 99716-4377')):
        entregar(aviso([texto(tel, 'oi')])); c = conv(tel); escolher(tel, 'op:revenda', 'Revenda / lojista'); escolher(tel, 'sub:revenda:' + sid, tit)
        ultima = banco(f"select texto from wpp_mensagens where conversa_id = '{c}' and direcao = 'saida' order by criado_em desc limit 1")
        ok(ultima.startswith(ini) and estado(c).split('|')[:2] == ['vendas', quem], f'{tit}: resposta e conversa com a vendedora certa')

    # --- região sem ter escolhido Revenda antes (lista antiga/falsa): nada
    entregar(aviso([texto('5517992220004', 'oi')])); c4 = conv('5517992220004'); m4 = saidas(c4).count('|')
    escolher('5517992220004', 'sub:revenda:sp_capital', 'SP Capital e Campinas')
    ok(saidas(c4).count('|') == m4 and estado(c4).split('|')[1] == DAVID, 'região sem ter escolhido Revenda: ignora')
    # --- atendente assumiu entre a primeira e a segunda escolha: nada automático
    entregar(aviso([texto('5517992220005', 'oi')])); c5 = conv('5517992220005'); escolher('5517992220005', 'op:revenda', 'Revenda / lojista')
    como('katia@jcn.test', f"select wpp_assumir('{c5}')"); m5 = saidas(c5).count('|')
    escolher('5517992220005', 'sub:revenda:sp_litoral', 'SP Litoral e Sorocaba')
    ok(saidas(c5).count('|') == m5 and estado(c5).split('|')[1] == uid('katia@jcn.test'), 'atendente já assumiu: região não responde nem muda a responsável')
    # --- cliente volta depois de resolvida: não repete nada
    como('elaine@jcn.test', f"select wpp_assumir('{cv}')"); como('elaine@jcn.test', f"select wpp_mudar_status('{cv}', 'resolvida')"); n = saidas(cv).count('|')
    entregar(aviso([texto('5517992220001', 'Voltei')]))
    ok(saidas(cv).count('|') == n, 'cliente volta: sem saudação, opções ou regiões de novo')

    # --- validações e permissões do segundo nível
    base_ops = json.loads(banco("select opcoes from wpp_config"))
    def com_sub(**k):
        o = json.loads(json.dumps(base_ops)); o[0]['subopcoes'][0].update(k); return json.dumps({'opcoes': o}).replace("'", "''")
    _, e = tenta('david@jcn.test', f"select wpp_salvar_config('{com_sub(titulo='Um título comprido demais para a lista')}')"); ok(e and 'sub-opção' in e, 'título de região acima de 24 letras: recusa')
    _, e = tenta('david@jcn.test', f"select wpp_salvar_config('{com_sub(responsavel=uid('patricia@jcn.test'))}')"); ok(e and 'equipe de vendas' in e, 'região para alguém fora de vendas: recusa')
    _, e = tenta('elaine@jcn.test', f"select wpp_salvar_config('{com_sub(titulo='X')}')"); ok(e and 'administração' in e, 'vendedora não muda as regiões')
    ok(json.loads(banco("select opcoes from wpp_config")) == base_ops, 'tentativas recusadas não mexem em nada')

    # --- tela: editar o segundo nível em Configurações
    with sync_playwright() as p:
        br = p.chromium.launch()
        dv, errs = pagina(br, 1440, 1000, device_scale_factor=2); W = lambda ms=300: dv.wait_for_timeout(ms)
        dv.goto(B); W(1000); entrar(dv, 'vendas', 'david@jcn.test', SENHA); ir(dv, 'whatsapp'); W(1200)
        dv.click('[data-act=wz-aba][data-v=config]'); W(1200)
        f0 = '#wzOps > .wz-op >> nth=0 >> '
        ok(dv.locator('#wzOps > .wz-op').count() == 4 and dv.locator(f0 + '.wz-sub').count() == 3, 'Configurações: Revenda mostra as 3 regiões')
        ok(dv.input_value(f0 + '.wzs-texto') == 'Perfeito! Escolha a sua região:' and dv.input_value(f0 + '.wz-sub >> nth=1 >> .wzs-quem') == CIDINHA, 'texto da segunda lista e vendedora de cada região')
        ok(dv.locator('#wzOps > .wz-op >> nth=1 >> .wz-sub').count() == 0, 'as outras opções sem segundo nível')
        dv.locator('#wzOps > .wz-op').nth(0).screenshot(path=SHOTS + 'wpp_7_regioes.png')
        dv.fill(f0 + '.wz-sub >> nth=0 >> .wzs-resp', 'Elaine atende sua região: (17) 99151-9932.')
        dv.click(f0 + '[data-act=wz-sub-add]'); W()
        ok(dv.locator(f0 + '.wz-sub').count() == 4 and dv.input_value(f0 + '.wz-sub >> nth=0 >> .wzs-resp').startswith('Elaine atende'), 'adicionar região mantém o que foi digitado')
        dv.fill(f0 + '.wz-sub >> nth=3 >> .wzs-titulo', 'Exportação'); dv.select_option(f0 + '.wz-sub >> nth=3 >> .wzs-quem', MARIANA)
        dv.click(f0 + '.wz-sub >> nth=3 >> [data-act=wz-sub-mover]'); W()
        ok(dv.input_value(f0 + '.wz-sub >> nth=2 >> .wzs-titulo') == 'Exportação', '"Subir" troca a ordem das regiões')
        dv.click('[data-act=wz-salvar-config]'); W(1500)
        rv = json.loads(banco("select opcoes from wpp_config"))[0]
        ok([s['titulo'] for s in rv['subopcoes']] == ['SP Capital e Campinas', 'SP Litoral e Sorocaba', 'Exportação', 'Outras regiões do Brasil'] and rv['subopcoes'][2]['responsavel'] == MARIANA
           and rv['subopcoes'][0]['resposta'].startswith('Elaine atende') and [s['id'] for s in rv['subopcoes'] if s['titulo'] != 'Exportação'] == ['sp_capital', 'sp_litoral', 'outras'], 'salvou as regiões editadas, mantendo os códigos')
        dv.click(f0 + '.wz-sub >> nth=2 >> [data-act=wz-sub-tirar]'); W(); dv.click('[data-act=wz-salvar-config]'); W(1500)
        ok(len(json.loads(banco("select opcoes from wpp_config"))[0]['subopcoes']) == 3, 'remover região e salvar')
        # opção sem segundo nível ganha um
        dv.click('#wzOps > .wz-op >> nth=1 >> [data-act=wz-sub-add]'); W()
        ok(dv.input_value('#wzOps > .wz-op >> nth=1 >> .wzs-texto') == 'Escolha uma opção:', 'primeira sub-opção numa opção: texto padrão da segunda lista')
        ok(not errs, 'sem erros no console: ' + '; '.join(errs)[:200])
        br.close()
    # a resposta editada vale para a próxima conversa
    entregar(aviso([texto('5517992220009', 'oi')])); c9 = conv('5517992220009'); escolher('5517992220009', 'op:revenda', 'Revenda / lojista'); escolher('5517992220009', 'sub:revenda:sp_capital', 'SP Capital e Campinas')
    ok(saidas(c9).endswith('texto:Elaine atende sua região: (17)'), 'resposta editada já vale na conversa seguinte')
finally:
    for x in procs: x.terminate()
print('\nFALHAS: ' + (', '.join(F) if F else 'nenhuma'))
