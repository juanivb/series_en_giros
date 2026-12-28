"""Los números del capítulo 2. Escribe cap02.json y datos/azar.json (pi, el euro y las franjas de las series mezcladas)."""
import csv, json, math
from pathlib import Path
import numpy as np
from mpmath import mp
from statsmodels.stats.diagnostic import acorr_ljungbox
Q = Path(__file__).resolve().parent; DA = Q.parent / "datos"; J = {}; g = np.random.default_rng(20261228)
# 1. Lo que hace una moneda
R = 40000; m = g.choice([-1, 1], (R, 200)); x = m.cumsum(1)
lado = np.maximum((x > 0).mean(1), (x < 0).mean(1)); J["90_del_mismo_lado"] = round(100 * float((lado >= .9).mean()))
largo = np.ones(R, int); act = np.ones(R, int)
for t in range(1, 200): act = np.where(m[:, t] == m[:, t - 1], act + 1, 1); largo = np.maximum(largo, act)
J["racha_de_6"] = round(100 * float((largo >= 6).mean())); J["racha_mediana"] = int(np.median(largo))
J["adivinar_20_entre_6_y_14"] = round(100 * sum(math.comb(20, k) for k in range(6, 15)) / 2**20); J["distancia_tipica"] = {n: round(float(np.sqrt((x[:, n - 1] ** 2.).mean())), 1) for n in (25, 100, 200)}
# 2. La proporción: cadenas de pasos, exactas
def cadena(p, P, s, N):
    e = np.exp(1j * s * np.array(p)); v = np.ones(len(p)) / len(p) * e; z = [1., v.sum().real]
    for _ in range(N - 1): v = (v @ np.array(P)) * e; z.append(v.sum().real)
    return z
S = .3; b = math.sqrt(2 - .09); par = lambda q: [[q, 1 - q], [1 - q, q]]; r = .475; o = .025
REG = {"moneda": ([1, -1], par(.5)), "envion": ([1, -1], par(.75)), "rebote": ([1, -1], par(.25)), "rachas": ([.3, -.3, b, -b], [[r, r, o, o]] * 2 + [[o, o, r, r]] * 2)}
J["queda_por_paso"] = round(math.cos(S), 4); J["proporcion"] = {}
for k, (p, P) in REG.items():
    z = cadena(p, P, S, 24); p = np.array(p); c = float((np.ones(len(p)) / len(p) * p) @ np.array(P) @ p / (p**2).mean())
    J["proporcion"][k] = {"z": [round(a, 4) for a in z], "correlacion": round(c, 3), "parejo_20": round(z[1] ** 20, 2), "a_20": round(z[20], 2)}
# 3. Las series reales
mp.dps = 1010; dig = mp.nstr(mp.pi, 1005)[2:1002]; euro = np.array([float(a["dolares_por_euro"]) for a in csv.DictReader(open(DA / "euro.csv"))]); lee = lambda f, c: np.array([float(a[c]) for a in csv.DictReader(open(DA / f))])
paso = {"pi": np.array([int(c) for c in dig]) - 4.5, "euro": 100 * np.diff(np.log(euro)), "pbi": 100 * np.diff(np.log(lee("pbi_eeuu.csv", "pbi_real"))), "co2": np.diff(lee("co2.csv", "co2"))}
def largos(d, N=20): u = d.std(); c = np.concatenate([np.zeros(d.shape[:-1] + (1,)), np.cumsum(d, -1)], -1) / u; return np.array([abs(np.exp(1j * S * (c[..., n:] - c[..., :-n])).mean(-1)) for n in range(1, N + 1)])
banda = {}; J["reales"] = {}
for k, d in paso.items():
    z = largos(d); mez = largos(g.permuted(np.tile(d, (1000, 1)), axis=1)); lo, hi = np.percentile(mez, [2.5, 97.5], axis=1); banda[k] = [[round(float(a), 3) for a in lo], [round(float(a), 3) for a in hi]]
    e = d - d.mean(); r1 = float((e[1:] * e[:-1]).sum() / (e * e).sum()); lb = float(acorr_ljungbox(d, lags=[10]).lb_pvalue.iloc[0])
    J["reales"][k] = {"pasos": len(d), "z": {n: round(float(z[n - 1]), 2) for n in (1, 2, 4, 8, 10, 12, 20)}, "parejo": {n: round(float(z[0] ** n), 2) for n in (8, 10, 12, 20)}, "afuera": [n for n in range(2, 21) if not lo[n - 1] <= z[n - 1] <= hi[n - 1]], "correlacion": round(r1, 2), "limite": round(2 / len(d) ** .5, 2), "p": round(lb, 4)}
(DA / "azar.json").write_text(json.dumps({"pi": dig, "euro": {"desde": 1999 + 7 / 365, "x": [round(float(a), 4) for a in euro]}, "bandas": banda}))
# una memoria chica con pocos datos: cuántas veces la ve la correlación
e = g.normal(size=(20000, 201)); y = e.copy()
for t in range(1, 201): y[:, t] += .1 * y[:, t - 1]
y = y[:, 1:]; y = y - y.mean(1, keepdims=True); J["memoria_chica_vista"] = round(100 * float((abs((y[:, 1:] * y[:, :-1]).sum(1) / (y * y).sum(1)) > 2 / 200**.5).mean()))
# 4. Medir más seguido: un periodo, apertura 1 y tendencia 0,5
J["seguido"] = {}
for anios in (1, 4, 16):
    for n in (4, 13, 52, 364):
        T = n * anios; h = 2000 if T < 3000 else 800; d = g.normal(.5 / n, n**-.5, (h, T)); ap = -2 * np.log(abs(np.exp(1j * n**.5 * d).mean(1)))
        J["seguido"][f"{anios}x{n}"] = {"apertura": [round(float(ap.mean()), 2), round(float(ap.std()), 2)], "tendencia": round(float((d.sum(1) / anios).std()), 2)}
J["la_forma_se_borra"] = {n: round(math.cos(1 / n**.5) ** n, 3) for n in (1, 4, 16, 364)}; J["campana"] = round(math.exp(-.5), 3)
def df(anios, por, R=3000):   # Dickey-Fuller con constante; memoria anual 0,95
    f = .95 ** (1 / por); T = anios * por; e = g.normal(size=(R, T)); x = np.zeros((R, T + 1)); x[:, 0] = g.normal(size=R) / math.sqrt(1 - f * f)
    for t in range(T): x[:, t + 1] = f * x[:, t] + e[:, t]
    a = x[:, :-1] - x[:, :-1].mean(1, keepdims=True); d = np.diff(x, axis=1); d = d - d.mean(1, keepdims=True); q = (a * a).sum(1); b = (a * d).sum(1) / q; return round(100 * float((b / np.sqrt(((d - b[:, None] * a) ** 2).sum(1) / (T - 2) / q) < -2.87).mean()))
J["raiz_unitaria"] = {f"{a}x{p}": df(a, p) for a, p in ((100, 1), (100, 12), (500, 1))}
Q.joinpath("cap02.json").write_text(json.dumps(J, indent=1, ensure_ascii=False))
for k, w in J.items(): print(k, json.dumps(w, ensure_ascii=False))
