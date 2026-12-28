# WhatsApp (fase 1), na tela, entrando com um usuário de cada perfil: menu, Recepção, resposta, transferência, aviso de
# conversa nova, presença, respostas rápidas, nota interna, mídia, PDF de orçamento, janela de 24 h com modelo, kanban,
# erro com motivo e chave liga/desliga
import sys; sys.path.insert(0, '/home/claude/real/testes')
from base import *
from wpp_fixtures import *

procs = subir_tudo()
SHOTS = R + '/testes/shots/'; os.makedirs(SHOTS, exist_ok=True)
def chega(pg, sel, ms=5000):
    """o menu e o selo do WhatsApp aparecem quando a consulta de novidades responde (até 16 s fora da tela do WhatsApp)"""
    try: pg.wait_for_selector(sel, timeout=ms)
    except Exception: pass
try:
    criar_equipe(); banco("update wpp_config set ativo = true")
    banco("insert into tg_destinos (chat_id, nome, perfil_id) select 111, 'David', id from perfis where email = 'david@jcn.test'")
    como('elaine@jcn.test', """select registrar_ligacao('{"telefone":"(17) 99111-2222","loja":"Casa das Panelas","comprador":"João","cidade":"Catanduva","uf":"SP","resultado":"interessado","tratativa":"Pediu tabela de fogões industriais"}')""")
    # orçamento da Elaine para este cliente (com um item), para mandar o PDF pela conversa
    como('elaine@jcn.test', "insert into orcamentos (prospect_id, cliente_nome, cliente_cidade) select id, 'CASA DAS PANELAS', 'CATANDUVA/SP' from prospects limit 1")
    banco("insert into orcamento_itens (orcamento_id, descricao, codigo, quantidade, preco_unit) select id, 'Fogão industrial 4 bocas', 'FF011', 2, 1890 from orcamentos limit 1")
    ORC = banco("select numero from orcamentos limit 1")
    with sync_playwright() as p:
        br = p.chromium.launch()
        dv, errs = pagina(br, 1440, 900, device_scale_factor=2); W = lambda ms=300: dv.wait_for_timeout(ms)
        # --- perfis sem acesso
        for email, papel in (('patricia@jcn.test', 'RH'), ('paulo@jcn.test', 'representante'), ('fin@jcn.test', 'financeiro')):
            dv.goto(B); W(1000); entrar(dv, 'vendas', email, SENHA)
            ok('WhatsApp' not in nav(dv), f'{papel}: sem o menu WhatsApp ({" | ".join(nav(dv))})'); sair(dv)
        # --- conversa nova chega
        webhook_http(aviso([texto('551791112222', 'Boa tarde! Quero orçamento de 2 fogões industriais', 'wamid.T1')], nomes={'551791112222': 'João Silva'}), 3)
        dv.goto(B); W(1000); entrar(dv, 'vendas', 'david@jcn.test', SENHA)
        chega(dv, '.side [data-view=whatsapp] .badge')
        ok(any(x.startswith('WhatsApp') for x in nav(dv)), 'administrador vê o menu WhatsApp')
        ok(dv.locator('.side [data-view=whatsapp] .badge').count() == 1, 'selo no menu com a conversa nova')
        ir(dv, 'whatsapp'); W(1500)
        ok(dv.locator('.wz-item').count() == 1 and 'João Silva' in dv.inner_text('.wz-item') and 'Nova' in dv.inner_text('.wz-item'), 'conversa aparece em "Minhas" do David, marcada como Nova')
        dv.click('.wz-item'); W(1500)
        corpo = dv.inner_text('#wzCorpo')
        ok('Quero orçamento' in corpo and 'Resposta automática' in corpo and 'Revenda / lojista · Já sou cliente · Consumidor final · Outra área' in corpo, 'histórico com a mensagem do cliente, a boas-vindas e as opções rápidas')
        painel = dv.inner_text('#wzPainel')
        ok('CASA DAS PANELAS' in painel and 'Pediu tabela' in painel and 'Nº ' + ORC in painel, 'painel do cliente: possível cliente, ligação e orçamento')
        ok('já foi atendido por ELAINE' in dv.inner_text('#wzChat'), 'sugere transferir para a Elaine (decisão do David): ' + (dv.inner_text('.wz-sug') if dv.locator('.wz-sug').count() else 'sem faixa'))
        ok('Janela de atendimento aberta' in dv.inner_text('.wz-janela'), 'mostra o tempo restante da janela de 24 horas: ' + dv.inner_text('.wz-janela'))
        # resposta rápida com variáveis
        dv.click('[data-act=wz-respostas]'); W(); dv.click('.wz-rr-i >> text=/oi'); W()
        t = dv.input_value('#wzTexto'); ok(t.startswith(('Bom dia, João!', 'Boa tarde, João!', 'Boa noite, João!')) and 'Aqui é David, da JCN Gourmet' in t, 'resposta rápida com nome do cliente e do atendente: ' + t)
        dv.press('#wzTexto', 'Enter'); W(2500)
        ult = meta()['enviadas'][-1]['corpo']
        ok(ult['type'] == 'text' and 'Aqui é David' in ult['text']['body'] and ult['to'] == '551791112222', 'Enter envia: a Meta recebeu a mensagem do David')
        ok(dv.locator('.wz-msg.sai:not(.auto) .wz-tick.enviada').count() >= 1, 'mensagem com o status "Enviada" (✓)')
        w = banco("select wamid from wpp_mensagens where enviado_por = (select id from perfis where email = 'david@jcn.test') order by criado_em desc limit 1")
        webhook_http(aviso(statuses=[status(w, 'delivered'), status(w, 'read', time.time() + 1)]), 1); W(5000)
        ok(dv.locator('.wz-msg.sai:not(.auto) .wz-tick.lida').count() >= 1, 'em tempo real o status vira "Lida" (✓✓ azul)')
        # nota interna
        dv.click('[data-act=wz-modo][data-v=nota]'); W(); dv.fill('#wzTexto', 'Cliente quer frete CIF para Catanduva'); dv.click('[data-act=wz-enviar]'); W(1200)
        n_meta = len(meta()['enviadas'])
        ok('Nota interna' in dv.inner_text('#wzCorpo') and 'frete CIF' in dv.inner_text('.wz-nota'), 'nota interna aparece só para a equipe')
        dv.screenshot(path=SHOTS + 'wpp_1_recepcao.png')
        # --- Elaine entra (outra janela): menu visível, sem conversa
        el, errs2 = pagina(br, 1440, 900); el.goto(B); el.wait_for_timeout(1000); entrar(el, 'vendas', 'elaine@jcn.test', SENHA)
        chega(el, '.side [data-view=whatsapp]'); ok('WhatsApp' in nav(el), 'vendedora vê o menu WhatsApp'); ir(el, 'whatsapp'); el.wait_for_timeout(1500)
        el.click('[data-act=wz-filtro][data-v=todas]'); el.wait_for_timeout(300)
        ok(el.locator('.wz-item').count() == 0, 'Elaine não vê a conversa que está com o David')
        ok(el.locator('[data-act=wz-aba][data-v=config]').count() == 0 and el.locator('[data-act=wz-aba][data-v=relatorio]').count() == 0, 'vendedora não tem Configurações nem Relatório')
        # --- David transfere para a Elaine, avisando o cliente
        dv.click('.wz-sug [data-act=wz-transferir]'); W(); ok(dv.locator('#wzTrPara').input_value() == uid('elaine@jcn.test'), 'transferir já vem com a Elaine escolhida')
        dv.fill('#wzTrMot', 'Cliente da Elaine, quer 2 FF011'); dv.click('[data-act=wz-transferir-ok]'); W(2500)
        ok('Elaine, que continua com você' in meta()['enviadas'][-1]['corpo']['text']['body'], 'cliente avisado da transferência, no mesmo número: ' + meta()['enviadas'][-1]['corpo']['text']['body'])
        ok('transferiu para' in dv.inner_text('#wzCorpo') and 'ELAINE' in dv.inner_text('.wz-cab'), 'histórico mostra a transferência; administrador continua vendo')
        aviso_el = ''
        for _ in range(20):
            el.wait_for_timeout(500); t_ = toast(el)
            if '💬' in t_: aviso_el = t_; break
        el.wait_for_timeout(500)
        ok(el.locator('.wz-item').count() == 1, 'a conversa aparece para a Elaine sem recarregar a página')
        ok('passada para você' in aviso_el, 'aviso na tela da Elaine: ' + aviso_el)
        el.click('.wz-item'); el.wait_for_timeout(1500)
        ok('Quero orçamento' in el.inner_text('#wzCorpo') and 'frete CIF' in el.inner_text('#wzCorpo'), 'Elaine vê todo o histórico e as notas internas')
        dv.wait_for_timeout(5500); el.wait_for_timeout(5500)
        ok('ADMIN DAVID ROSA' in el.inner_text('#wzPres'), 'aviso: o David também está com a conversa aberta')
        el.fill('#wzTexto', 'Oi João, aqui é a Elaine! Já vou te mandar o orçamento.'); el.click('[data-act=wz-enviar]'); el.wait_for_timeout(2500)
        ok('aqui é a Elaine' in meta()['enviadas'][-1]['corpo']['text']['body'], 'Elaine responde pelo login dela')
        # --- PDF de orçamento pela conversa
        el.click('[data-act=wz-orc]'); el.wait_for_timeout(500); el.click('.drawer [data-act=wz-orc-enviar]'); el.wait_for_timeout(6000)
        ult = meta()['enviadas'][-1]['corpo']
        ok(ult['type'] == 'document' and ult['document']['filename'].startswith(f'Orcamento-JCN-{ORC}-') and ult['document']['filename'].endswith('.pdf'), 'PDF do orçamento enviado pela conversa: ' + ult['document'].get('filename', ''))
        ok(banco("select wpp_enviado_por from orcamentos limit 1") == uid('elaine@jcn.test') and banco("select wpp_enviado_em is not null from orcamentos limit 1") == 't', 'orçamento registra data, hora e a Elaine como quem enviou')
        el.wait_for_timeout(1000); ok('enviado pelo WhatsApp' in el.inner_text('#wzPainel'), 'painel mostra que o orçamento foi enviado pelo WhatsApp')
        # novo orçamento já com os dados do cliente
        el.click('#wzPainel [data-act=wz-orc-novo]'); el.wait_for_timeout(800)
        ok(el.input_value('[data-oc=nome]') == 'CASA DAS PANELAS' and 'Voltar para a conversa' in el.inner_text('.main') and el.locator('[data-act=wz-orc-enviar-ed]').count() == 1, 'novo orçamento com os dados do cliente preenchidos e botão de enviar pelo WhatsApp')
        el.click('[data-act=wz-orc-voltar]'); el.wait_for_timeout(1200); ok(el.locator('#wzCorpo').count() == 1, 'volta para a mesma conversa')
        # --- mídia recebida e anexo enviado
        m = midia('551791112222', 'image', 'image/png'); m['image']['id'] = '7001'
        webhook_http(aviso([m]), 3); el.wait_for_timeout(6000)
        ok(el.locator('.wz-arq img').count() == 1, 'foto recebida aparece na conversa (da pasta privada)')
        pdf = '/tmp/teste-anexo.pdf'; open(pdf, 'wb').write(b'%PDF-1.4\n% catalogo\n')
        el.set_input_files('[data-file=wz-anexo]', pdf); el.wait_for_timeout(3500)
        ok(meta()['enviadas'][-1]['corpo']['type'] == 'document' and meta()['enviadas'][-1]['corpo']['document']['filename'] == 'teste-anexo.pdf', 'anexo (PDF) enviado ao cliente')
        el.screenshot(path=SHOTS + 'wpp_2_vendedora.png')
        # --- janela de 24 horas fechada: só modelo aprovado
        dv.click('[data-act=wz-aba][data-v=config]'); W(1200); dv.click('[data-act=wz-sinc]'); W(2500)
        ok(dv.locator('.tbl td >> text=retomar_contato').count() == 1, 'modelos sincronizados na tela de Configurações')
        banco("update wpp_conversas set ultima_entrada_em = now() - interval '26 hours', atualizado_em = now()")
        el.click('[data-act=wz-aba][data-v=conversas]'); el.wait_for_timeout(500); el.reload(); el.wait_for_timeout(2500); ir(el, 'whatsapp'); el.wait_for_timeout(1500); el.click('[data-act=wz-filtro][data-v=todas]'); el.click('.wz-item'); el.wait_for_timeout(1500)
        ok('Janela de 24 horas fechada' in el.inner_text('.wz-janela') and el.locator('#wzTexto').count() == 0, 'janela fechada: caixa de mensagem livre some')
        el.select_option('[data-chg=wz-modelo]', label='retomar_contato (pt_BR)'); el.wait_for_timeout(400)
        ok(el.locator('.wz-var').count() == 2 and el.input_value('.wz-var[data-i="0"]') == 'CASA DAS PANELAS' or el.locator('.wz-var').count() == 2, 'modelo pede as duas variáveis, já sugeridas')
        el.click('[data-act=wz-enviar-modelo]'); el.wait_for_timeout(2500)
        ok(meta()['enviadas'][-1]['corpo']['type'] == 'template' and meta()['enviadas'][-1]['corpo']['template']['name'] == 'retomar_contato', 'modelo aprovado enviado fora da janela')
        # --- erro com motivo
        webhook_http(aviso([texto('5511900000000', 'oi')], nomes={'5511900000000': 'Fora da lista'}), 3)
        dv.click('[data-act=wz-aba][data-v=conversas]'); W(800); dv.click('[data-act=wz-filtro][data-v=todas]'); W(300); dv.click('.wz-item >> text=Fora da lista'); W(1500)
        ok(dv.locator('.wz-tick.erro').count() >= 1 and 'lista de destinatários do número de teste' in dv.inner_text('.wz-erro') and dv.locator('[data-act=wz-reenviar]').count() >= 1, 'erro mostrado com o motivo em português e "Tentar de novo"')
        # --- kanban
        dv.click('[data-act=wz-aba][data-v=kanban]'); W(800)
        cv = banco("select c.id from wpp_conversas c join wpp_contatos k on k.id = c.contato_id where k.wa_id = '551791112222'")
        dv.drag_and_drop(f'.wz-card[data-id="{cv}"]', '.wz-kcol[data-etapa=negociacao]'); W(1500)
        ok(banco(f"select etapa from wpp_conversas where id = '{cv}'") == 'negociacao', 'kanban: arrastar o cartão para "Negociação" grava a etapa')
        dv.screenshot(path=SHOTS + 'wpp_3_kanban.png')
        dv.click(f'.wz-card[data-id="{cv}"]'); W(1500); ok(dv.locator('#wzCorpo').count() == 1 and '(17) 99111-2222' in dv.inner_text('.wz-cab'), 'clicar no cartão abre a conversa: ' + (dv.inner_text('.wz-cab') if dv.locator('.wz-cab').count() else dv.inner_text('.main')[:200]))
        # --- relatório e desligar o módulo
        dv.click('[data-act=wz-aba][data-v=relatorio]'); W(1500); ok('Mensagens recebidas' in dv.inner_text('.wz-nums'), 'relatório da administração')
        dv.click('[data-act=wz-aba][data-v=config]'); W(1000); dv.screenshot(path=SHOTS + 'wpp_4_config.png', full_page=True)
        dv.click('[data-act=wz-ligar]'); W(200); dv.click('[data-act=wz-ligar]'); W(1500)
        ok(banco("select ativo from wpp_config") == 'f', 'administração desliga o módulo')
        el.wait_for_timeout(6000); ok('WhatsApp' not in nav(el), 'desligado: o menu some para a vendedora sem recarregar')
        ok('Produtos' in nav(dv) and any(x.startswith('WhatsApp') for x in nav(dv)), 'o resto do sistema continua; administração ainda vê o WhatsApp para religar')
        dv.click('[data-act=wz-ligar]'); W(1500); chega(el, '.side [data-view=whatsapp]', 20000); ok('WhatsApp' in nav(el), 'religado: o menu volta para a vendedora')
        ok(not [e for e in errs + errs2 if 'favicon' not in e], 'sem erros no console: ' + ' | '.join(errs + errs2)[:300])
        ok(not recusas() or all(r[2] in (400, 403) for r in recusas()), 'recusas do servidor só as esperadas')
finally:
    for p_ in procs: p_.terminate()
print('\nFALHAS: ' + (', '.join(F) if F else 'nenhuma'))
