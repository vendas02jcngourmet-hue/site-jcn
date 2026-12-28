# Bolinha vermelha do menu Ligações: número por região, some no zero, atualiza sem recarregar a página e o clique abre a lista de retornos
import sys; sys.path.insert(0, '/home/claude/real/testes')
from base import *
srv = subir()
def conta(nome, email, papel, senha):
    banco(f"insert into auth.users (email, encrypted_password, email_confirmed_at) values ('{email}', crypt('{senha}', gen_salt('bf', 4)), now())")
    banco(f"insert into perfis (id, nome, email, papel, empresa) select id, '{nome}', email, '{papel}', 'JCN Gourmet' from auth.users where email = '{email}'")
for n in ('Elaine', 'Cidinha', 'Mariana Garcia'): conta(n, n.split()[0].lower() + '@jcn.test', 'vendedor', 'Senha#2026')
subprocess.run(PSQL + ['-1', '-f', R + '/sql/atualizacao-23.sql'], check=True, capture_output=True); subprocess.run(PSQL + ['-1', '-f', R + '/sql/atualizacao-25.sql'], check=True, capture_output=True)
# (loja, telefone, cidade, uf, dias até o retorno, situação)
LOJAS = [('LOJA CURITIBA', '4133330001', 'CURITIBA', 'PR', 0, 'retornar'), ('LOJA RIO', '2133330001', 'RIO DE JANEIRO', 'RJ', -3, 'nao_atendeu'), ('LOJA LONDRINA', '4333330001', 'LONDRINA', 'PR', 1, 'retornar'),
         ('LOJA CLIENTE', '4133330009', 'CURITIBA', 'PR', -1, 'cliente'), ('LOJA BH', '3133330001', 'BELO HORIZONTE', 'MG', -1, 'retornar'), ('LOJA SALVADOR', '7133330001', 'SALVADOR', 'BA', 5, 'retornar')]
for l, t, c, u, n, s in LOJAS:
    banco(f"insert into prospects (loja, telefone, cidade, uf) values ('{l}', '{t}', '{c}', '{u}'); update prospects set situacao = '{s}', proximo_contato = (now() at time zone 'America/Sao_Paulo')::date + {n}, proximo_hora = '10:00' where telefone = '{t}'")
muda = lambda tel, n: banco(f"update prospects set proximo_contato = (now() at time zone 'America/Sao_Paulo')::date + {n} where telefone = '{tel}'")
dia = lambda n: banco(f"select (now() at time zone 'America/Sao_Paulo')::date + {n}")
CFG = f"window.CONFIG={{url:'{B.rstrip('/')}',chave:'sb_publishable_teste',dominio_dos_logins:'jcn.test',segundos_entre_atualizacoes:2}};"
try:
  with sync_playwright() as p:
    br = p.chromium.launch(); pg, errs = pagina(br); W = lambda ms=300: pg.wait_for_timeout(ms)
    pg.route('**/config.js', lambda r: r.fulfill(content_type='application/javascript', body=CFG))
    def bola():
        b = pg.locator('.side [data-view=ligacoes] .badge'); return b.inner_text() if b.count() else ''
    def espera(n, ms=9000):
        for _ in range(ms // 150):
            if bola() == n: return True
            W(150)
        return False
    lista = lambda: pg.inner_text('#retornosLig h2')
    def lista_com(n, ms=6000):                     # a lista é redesenhada logo depois da bolinha, quando o resto termina de carregar
        for _ in range(ms // 150):
            if f'({n})' in lista(): return True
            W(150)
        return False
    pg.goto(B); W(1200); entrar(pg, 'vendas', 'elaine@jcn.test', 'Senha#2026'); W(600)
    pg.evaluate("window.semRecarregar = true")
    ok(bola() == '2', 'Elaine: 1 de hoje + 1 atrasado = 2; futuro, cliente e outras regiões ficam fora: ' + bola())
    ok(pg.evaluate("getComputedStyle(document.querySelector('.side [data-view=ligacoes] .badge')).backgroundColor") == 'rgb(198, 40, 40)', 'a bolinha é vermelha')
    telas = pg.locator('.side nav button').evaluate_all('l => l.map(x => x.dataset.view)'); faltou = []
    for t in telas:
        ir(pg, t)
        if bola() != '2': faltou.append(t)
    ok(len(telas) >= 7 and not faltou, f'aparece em todas as telas: {telas} {faltou}')
    ir(pg, 'catalogo'); pg.screenshot(path=R + '/testes/shots/t38_menu.png')
    ir(pg, 'ligacoes'); y = pg.evaluate("document.querySelector('#retornosLig').getBoundingClientRect().top")
    ok('(2)' in lista() and 0 <= y < 700 and pg.evaluate('scrollY') > 0, f'o clique abre a lista de retornos, com o mesmo número: {lista()} em {y}')
    pg.screenshot(path=R + '/testes/shots/t38_lista.png')
    # registrou a ligação com nova data: o retorno sai da conta
    pg.fill('#lg-telefone', '(41) 3333-0001'); W(500); pg.fill('#lg-loja', 'LOJA CURITIBA'); pg.fill('#lg-cidade', 'CURITIBA'); pg.select_option('#lg-uf', 'PR'); pg.check('input[name=lgres][value=nao_atendeu]')
    pg.fill('#lg-tratativa', 'Ninguém atendeu.'); pg.fill('#lg-retornar_em', dia(2)); pg.fill('#lg-retornar_hora', '10:00'); pg.click('[data-act=lig-salvar]')
    ok(espera('1') and lista_com(1), 'registrou a ligação: 2 vira 1: ' + lista())
    # mudou a data na ficha da loja: some no zero e volta
    def data_na_ficha(loja, n):
        ir(pg, 'clientes'); pg.click(f'.main tr:has-text("{loja}") [data-act=abrir-prospect]'); W(); pg.fill('[data-pd=proximo_contato]', dia(n)); pg.fill('[data-pd=proximo_hora]', '09:00'); pg.click('[data-act=prospect-salvar]'); parado(pg)
    data_na_ficha('LOJA RIO', 4); ok(espera('') and pg.locator('.side [data-view=ligacoes] .badge').count() == 0, 'mudou a data para depois: zero, a bolinha some')
    if pg.locator('.drawer .x').count(): pg.click('.drawer .x'); W()
    ir(pg, 'ligacoes'); ok(pg.evaluate('scrollY') == 0, 'sem retorno pendente, Ligações abre no começo da tela')
    # outra pessoa muda o banco: a bolinha atualiza sozinha, com a Elaine parada em outra tela
    ir(pg, 'pedidos'); muda('2133330001', 0); ok(espera('1'), 'retorno marcado por outra pessoa aparece sozinho')
    # e também enquanto ela digita, sem mexer no campo
    ir(pg, 'ligacoes'); pg.fill('#lg-tratativa', 'Estou no meio de'); pg.focus('#lg-tratativa'); muda('4133330001', -1)
    ok(espera('2') and pg.input_value('#lg-tratativa') == 'Estou no meio de' and pg.evaluate("document.activeElement.id") == 'lg-tratativa', 'digitando: a bolinha atualiza e o texto e o cursor ficam onde estavam')
    ok('(1)' in lista(), 'a lista espera a pessoa terminar de digitar'); pg.evaluate("document.activeElement.blur()"); W(3500)
    ok('(2)' in lista() and pg.input_value('#lg-tratativa') == 'Estou no meio de', 'parou de digitar: a lista também atualiza e o texto continua: ' + lista())
    # virou o dia com a página aberta (o relógio do navegador anda um dia): o retorno de amanhã vence
    pg.evaluate("(() => { const f = Date.prototype.getTimezoneOffset; Date.prototype.getTimezoneOffset = function () { return f.call(this) - 1440; }; })()")
    ok(espera('3') and lista_com(3), 'virou o dia: o retorno que era de amanhã entra sozinho: ' + lista())
    ok(pg.evaluate('window.semRecarregar') is True, 'tudo isso sem recarregar a página')
    sair(pg); pg.reload(); W(1200)
    for n, q in (('cidinha', '1'), ('mariana', '')):
        entrar(pg, 'vendas', n + '@jcn.test', 'Senha#2026'); W(500); ok(bola() == q, f'{n}: "{bola()}"'); sair(pg)
    entrar(pg, 'vendas', 'admin@jcn.test', 'Admin#2026'); W(500); ir(pg, 'ligacoes'); ok(bola() == '3' and '(3)' in lista(), 'administração: total de todas: ' + bola())
    pg.screenshot(path=R + '/testes/shots/t38_admin.png')
    c, e2 = pagina(br, 390, 844); c.goto(B); c.wait_for_timeout(1200); entrar(c, 'vendas', 'elaine@jcn.test', 'Senha#2026'); c.wait_for_timeout(500); c.screenshot(path=R + '/testes/shots/t38_celular.png')
    ok(c.locator('.side [data-view=ligacoes] .badge').inner_text() == '2' and c.evaluate("document.querySelector('.side [data-view=ligacoes] .badge').getBoundingClientRect().right <= innerWidth && document.documentElement.scrollWidth <= innerWidth"), 'no celular a bolinha fica à vista, sem arrastar o menu e sem estourar a tela')
    ok(not errs and not e2, f'sem erros no navegador: {errs + e2}')
finally:
    srv.terminate()
print('FALHAS:', F or 'nenhuma')
