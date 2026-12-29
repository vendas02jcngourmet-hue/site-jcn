# 2º passo da base de lojas: separa por nicho e por município e grava os pacotes em base/ (um arquivo por cidade dentro de cada pacote).
# Uso: gerar.py <pasta de trabalho> <municipios-br.sqlite>  (municípios e DDD: pacote npm municipios-br, licença MIT)
import collections, gzip, json, math, os, pickle, re, sqlite3, sys, unicodedata
R = pickle.load(open(sys.argv[1] + '/br.pkl', 'rb')); D = os.path.dirname(os.path.abspath(__file__)) + '/base'; os.makedirs(D, exist_ok=True)
chave = lambda s: re.sub('[^a-z0-9]', '', unicodedata.normalize('NFD', (s or '').lower()).encode('ascii', 'ignore').decode())
M = {(u, chave(n)): (n, d, la, lo) for u, n, d, la, lo in sqlite3.connect(sys.argv[2]).execute('select uf, name, ddd, latitude, longitude from municipios')}
# nicho: (categoria da base, nome da loja)
NICHOS = {
    'agropecuaria': (r'agricultural|farm_supply|feed|pet_food|livestock', r'\bra[cç][aã]o\b|\bra[cç][oõ]es\b|agropec|\bagro'),
    'pet': (r'animal_and_pet_store', r'pet ?shop|\bpet\b'),
    'construcao': (r'building_supply|home_improvement|paint_store|tile_store|lumber|flooring|plumbing_supply|electrical_supply', r'materia(l|is) (de|para|p/)? ?constru|casa de constru'),
    'ferramentas': (r'hardware_store|tool_store', r'ferrag|ferrament|parafus'),
    'utilidades': (r'kitchen|houseware|home_goods|department_store|discount_store|variety|tableware', r'utilidades'),
    'moveleiro': (r'furniture_store|mattress', r'\bm[oó]ve(l|is)\b|colch')}
NICHOS = {k: (re.compile(a), re.compile(b, re.I)) for k, (a, b) in NICHOS.items()}
VALE = re.compile(r'shopping|services_and_business/agri|lifestyle_services/animal')
DDDS = {d for _, d, _, _ in M.values()}
def telefone(l):
    for t in l:
        d = re.sub(r'\D', '', t); d = re.sub(r'^0+', '', d[2:] if d.startswith('55') and len(d) >= 12 else d)
        if re.match(r'^\d{2}[6-9]\d{7}$', d): d = d[:2] + '9' + d[2:]              # celular antigo, sem o 9
        if d[:2] in DDDS and re.match(r'^\d{2}([2-5]\d{7}|9\d{8})$', d): return d
def nichos(cat, nome):
    if not VALE.match(cat): return []
    return [n for n, (a, b) in NICHOS.items() if a.search(cat) or (cat.startswith('shopping') and b.search(nome))]
C, fora = collections.defaultdict(dict), collections.Counter()
for id_, nome, cat, tels, end, loc, reg, _, _, conf, x, y, op in R:
    ns = nichos(cat, nome or '')
    if not ns: continue
    uf = (reg or '').replace('BR-', ''); k = (uf, 'brasilia' if uf == 'DF' else chave(loc)); t = telefone(tels); nome = re.sub(r'\s+', ' ', nome).strip()[:160]
    if op == 'permanently_closed' or len(nome) < 2: fora['fechada ou sem nome'] += 1; continue
    if k not in M: fora['cidade não reconhecida'] += 1; continue
    if math.hypot(y - M[k][2], (x - M[k][3]) * .93) > 1.5: fora['endereço longe da cidade'] += 1; continue
    if not t: fora['telefone sem DDD ou inválido'] += 1; continue
    a = C[k].get(t); l = [id_, nome, t, re.sub(r'\s+', ' ', end or '').strip()[:200], ns, math.floor(conf * 100) / 100]
    if a: ns2 = sorted(set(a[4]) | set(ns), key=list(NICHOS).index); l = l if l[5] > a[5] else a; l[4] = ns2; fora['telefone repetido na cidade'] += 1
    C[k][t] = l
for f in os.listdir(D): os.remove(f'{D}/{f}')
def grava(n, o): open(f'{D}/{n}.json.gz', 'wb').write(gzip.compress(json.dumps(o, ensure_ascii=False, separators=(',', ':')).encode(), 9, mtime=0))
grava('cidades', {'cidades_ddd': [{'uf': u, 'chave': c, 'nome': v[0], 'ddd': v[1]} for (u, c), v in sorted(M.items())]})
pac, tam, n = {}, 0, 0
def fecha():
    global pac, tam, n
    if pac: n += 1; grava(f'lojas-{n:03d}', {'lojas': pac}); pac, tam = {}, 0
for (u, c), ls in sorted(C.items()):
    v = sorted(ls.values(), key=lambda l: (-l[5], l[1])); z = len(json.dumps(v, ensure_ascii=False))
    if tam + z > 2_500_000 or len(pac) >= 150: fecha()
    pac[f'{u}/{c}'] = v; tam += z
fecha()
tot = sum(map(len, C.values())); por = collections.Counter(x for ls in C.values() for l in ls.values() for x in l[4]); uf = collections.Counter(); [uf.update({k[0]: len(v)}) for k, v in C.items()]
print(n, 'pacotes,', len(C), 'cidades,', tot, 'lojas;', dict(por)); print('fora:', dict(fora)); print('por estado:', dict(uf.most_common())); print({c: len(C[('SP', c)]) for c in ('catanduva', 'bauru', 'ribeiraopreto', 'saopaulo')})
