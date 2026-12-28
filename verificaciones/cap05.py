"""Los números del capítulo 5. Escribe cap05.json y, desde statsmodels, datos/empresas.csv y datos/desempleo.csv (de dominio público)."""
import csv, json, math
from pathlib import Path
import numpy as np, statsmodels.api as sm
from scipy.stats import binom
from statsmodels.tsa.ar_model import AutoReg
Q = Path(__file__).resolve().parent; DA = Q.parent / "datos"; J = {}; g = np.random.default_rng(5052026); S = .7
# 1. La flecha de uno y la de todos: cada uno varía con dispersión 1; entre sí difieren con dispersión 1,5
largo = lambda v: round(math.exp(-S * S * v / 2), 2); J["flechas"] = {"uno": largo(1), "todos_igual": largo(1), "todos_distintos": largo(1 + 1.5**2), "aperturas": [1, 1.5**2, 1 + 1.5**2]}
def gente(M, T, f): x = np.empty((M, T)); x[:, 0] = g.normal(size=M); e = g.normal(size=(M, T)) * math.sqrt(1 - f * f); [x.__setitem__((slice(None), t), f * x[:, t - 1] + e[:, t]) for t in range(1, T)]; return x
J["disfraz"] = {T: round(float(abs(np.exp(1j * S * gente(4000, T, .99)).mean(1)).mean()), 2) for T in (100, 1000)}       # misma regla, memoria 0,99: largo medio de la flecha de cada uno
# 2. Cuántos datos sueltos vale una serie con memoria
def vale(n, f): return n / (1 + 2 * sum((1 - h / n) * f**h for h in range(1, n)))
J["vale_1000"] = {f: round(vale(1000, f), 1) for f in (.5, .9, .99)}
def vale_serie(x, p): r = AutoReg(x, lags=p).fit(); a = r.params[1:]; return len(x) * float(x.var()) / (float(r.sigma2) / (1 - a.sum())**2), float(np.corrcoef(x[1:], x[:-1])[0, 1])
u = sm.datasets.macrodata.load_pandas().data; (DA / "desempleo.csv").write_text("trimestre,desempleo\n" + "".join(f"{int(a)}T{int(b)},{c}\n" for a, b, c in zip(u.year, u.quarter, u.unemp)))
R = {"pi": (np.array([float(c) for c in json.loads((DA / "azar.json").read_text())["pi"]]), 1), "nilo": (np.array([float(a["caudal"]) for a in csv.DictReader(open(DA / "nilo.csv"))]), 1), "desempleo": (u.unemp.values.astype(float), 2)}
J["reales"] = {}
for k, (x, p) in R.items(): v, f = vale_serie(x, p); J["reales"][k] = {"datos": len(x), "memoria": round(f, 2), "vale": round(v), "media": round(float(x.mean()), 1), "margen": round(2 * float(x.std()) / v**.5, 2)}
# 3. Once empresas, 1935-1954 (Grunfeld): cuánto de lo que varía es entre empresas
d = sm.datasets.grunfeld.load_pandas().data.pivot(index="firm", columns="year", values="invest"); (DA / "empresas.csv").write_text("empresa," + ",".join(str(int(a)) for a in d.columns) + "\n" + "".join(f"{e}," + ",".join(f"{v:g}" for v in f) + "\n" for e, f in zip(d.index, d.values)))
parte = lambda P: float((P.mean(1) - P.mean()).var() / P.var()); N = np.log(d.values); J["empresas"] = {}
for k, P in (("nivel", N), ("pasos", np.diff(N, axis=1))):
    z = np.exp(1j * S * (P - P.mean()) / P.std()); c = z.mean(1); a = np.degrees(np.angle(c)); az = [parte(g.permutation(P.ravel()).reshape(P.shape)) for _ in range(2000)]
    J["empresas"][k] = {"entre": round(100 * parte(P), 1), "azar": round(100 * float(np.mean(az))), "azar_95": round(100 * float(np.quantile(az, .95)), 1), "largo_todas": round(abs(z.mean()), 2), "largo_cada_una": [round(float(q), 2) for q in abs(c)], "angulos": a.round().astype(int).tolist()}
J["empresas"]["nombres"] = list(d.index); J["empresas"]["promedio"] = {e: round(float(v), 1) for e, v in zip(d.index, d.values.mean(1))}
# 4. La apuesta: sube 50 % o baja 40 %, con una moneda. Se empieza con 100
y = np.exp(np.cumsum(np.where(g.random((4000, 200, 100)) < .5, math.log(1.5), math.log(.6)), axis=2)[:, :, -1])
J["apuesta"] = {"promedio": round(100 * 1.05**100), "del_medio": round(100 * .9**50, 2), "ganan": round(100 * float(binom.sf(55, 100, .5))), "por_ronda": round(100 * (1 - math.sqrt(.9)), 1), "promedio_de_200": int(round(100 * float(np.median(y.mean(1))), -2)), "mas_rico": round(100 * float(np.median(y.max(1) / y.sum(1))))}
assert 1.5**56 * .6**44 > 1 > 1.5**55 * .6**45
Q.joinpath("cap05.json").write_text(json.dumps(J, indent=1, ensure_ascii=False))
for k, w in J.items(): print(k, json.dumps(w, ensure_ascii=False))
