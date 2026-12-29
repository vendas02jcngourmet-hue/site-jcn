# 1º passo da base de lojas: baixa da Overture Maps (licença aberta, arquivos oficiais no S3) os lugares do Brasil com
# telefone e confiança de 60% ou mais. Uso: baixar.py <pasta de trabalho> [edição, ex.: 2026-12-16.0]. Precisa de pyarrow. ~10 min.
# Dá para rodar de novo: continua de onde parou. Depois rode gerar.py.
import io, json, os, pickle, re, sys, time, urllib.request, collections, concurrent.futures as cf, multiprocessing as mp
import pyarrow.parquet as pq, pyarrow.compute as pc
PASTA = sys.argv[1]; S3 = 'https://overturemaps-us-west-2.s3.us-west-2.amazonaws.com/'
COLS = ['id', 'names', 'taxonomy', 'phones', 'addresses', 'confidence', 'bbox', 'operating_status']
def listar(q): return urllib.request.urlopen(S3 + '?list-type=2&' + q, timeout=30).read().decode()
def ler(u, p, n):
    for t in range(6):
        try:
            b = urllib.request.urlopen(urllib.request.Request(u, headers={'Range': f'bytes={p}-{p + n - 1}'}), timeout=12).read()
            if len(b) == n: return b
        except Exception: pass
        time.sleep(.5 * (t + 1))
    raise IOError('não consegui baixar ' + u)
class Remoto(io.RawIOBase):
    def __init__(s, u): s.u, s.p = u, 0; s.n = int(urllib.request.urlopen(urllib.request.Request(u, method='HEAD'), timeout=30).headers['Content-Length'])
    def readable(s): return True
    def seekable(s): return True
    def tell(s): return s.p
    def seek(s, o, w=0): s.p = o if w == 0 else s.p + o if w == 1 else s.n + o; return s.p
    def read(s, n=-1):
        n = s.n - s.p if n < 0 else n
        if not n: return b''
        b = ler(s.u, s.p, n); s.p += n; return b
    def readinto(s, b): d = s.read(len(b)); b[:len(d)] = d; return len(d)
def grupos(k):                                             # só os blocos que encostam no Brasil
    m = pq.ParquetFile(Remoto(S3 + k)).metadata; ix = {m.schema.column(j).path: j for j in range(m.num_columns)}; L = []
    for g in range(m.num_row_groups):
        s = lambda c: m.row_group(g).column(ix[c]).statistics
        if s('bbox.xmin').min <= -34 and s('bbox.xmax').max >= -74 and s('bbox.ymin').min <= 5.5 and s('bbox.ymax').max >= -34: L.append(g)
    return [(k, L[i:i + 8]) for i in range(0, len(L), 8)]
def parte(t): return f"{PASTA}/partes/{re.search(r'part-(\d+)', t[0]).group(1)}_{t[1][0]}.pkl"
def baixar(t):
    if os.path.exists(parte(t)): return
    f = pq.ParquetFile(Remoto(S3 + t[0])); out = []
    for g in t[1]:
        x = f.read_row_group(g, columns=COLS)
        x = x.filter(pc.and_(pc.greater_equal(x['confidence'], 0.6), pc.greater(pc.fill_null(pc.list_value_length(x['phones']), 0), 0)))
        for r in x.to_pylist():
            a = (r['addresses'] or [{}])[0]
            if (a.get('country') or 'BR') == 'BR':
                out.append((r['id'], r['names']['primary'], '/'.join((r['taxonomy'] or {}).get('hierarchy') or []), r['phones'], a.get('freeform'), a.get('locality'), a.get('region'), a.get('postcode'), a.get('country'),
                            round(r['confidence'], 3), r['bbox']['xmin'], r['bbox']['ymin'], r['operating_status']))
    pickle.dump(out, open(parte(t) + '.t', 'wb')); os.rename(parte(t) + '.t', parte(t))
if __name__ == '__main__':
    os.makedirs(PASTA + '/partes', exist_ok=True)
    ed = sys.argv[2] if len(sys.argv) > 2 else sorted(re.findall(r'<Prefix>release/([^/<]+)/</Prefix>', listar('prefix=release/&delimiter=/')))[-1]
    ks = re.findall(r'<Key>([^<]+\.parquet)</Key>', listar(f'prefix=release/{ed}/theme=places/'))
    with cf.ThreadPoolExecutor(8) as ex: T = [t for l in ex.map(grupos, ks) for t in l]
    with mp.get_context('fork').Pool(6) as p: p.map(baixar, T, chunksize=1)
    R = [r for t in T for r in pickle.load(open(parte(t), 'rb'))]
    pickle.dump(R, open(PASTA + '/br.pkl', 'wb')); print('edição', ed, len(R), 'lugares')
