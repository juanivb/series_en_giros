"""Los números del capítulo 8. Escribe cap08.json y datos/consumo_ingreso.csv."""
import json, os
os.environ.setdefault("OMP_NUM_THREADS", "1"); os.environ.setdefault("VECLIB_MAXIMUM_THREADS", "1")
from pathlib import Path
import numpy as np
import statsmodels.api as sm
from statsmodels.tsa.stattools import adfuller, coint
Q = Path(__file__).resolve().parent; r = np.random.default_rng(8); J = {}
# 1. Las tres parejas: x_t = A x_{t-1} + golpes de tamaño 1. Apertura en la dirección theta: suma de (cos, sen)·A^h al cuadrado
CASOS = {"punto": np.diag([.8, .8]), "recta": np.array([[1., 0.], [.2, .8]]), "plano": np.eye(2)}      # recta: sólo la segunda corrige
def apertura(A, N, g):
    v = np.array([np.cos(np.radians(g)), np.sin(np.radians(g))]); s = 0; P = np.eye(2)
    for _ in range(N): s += ((v @ P) ** 2).sum(); P = A @ P
    return s
J["apertura"] = {k: {g: {N: round(float(apertura(A, N, g)), 1) for N in (10, 40, 120)} for g in (0, 45, 90, 135)} for k, A in CASOS.items()}
J["media_vida_correa_0.2"] = round(float(np.log(.5) / np.log(.8)), 1)
J["media_vida_correa_0.1"] = round(float(np.log(.5) / np.log(.9)), 1); J["resta_techo"] = round(2 / (1 - .64), 1)                                # resta (sin dividir por raíz de 2): dos golpes de tamaño 1
# 2. Paseos sueltos que parecen parientes: correlación y prueba t de siempre
def sueltos(T, R=20000):
    x, y = (np.cumsum(r.normal(size=(R, T)), 1) for _ in range(2)); x -= x.mean(1, keepdims=True); y -= y.mean(1, keepdims=True)
    c = (x * y).sum(1) / np.sqrt((x * x).sum(1) * (y * y).sum(1)); t = c * np.sqrt((T - 2) / (1 - c ** 2)); return round(100 * float((abs(c) > .5).mean())), round(100 * float((abs(t) > 1.96).mean()))
J["sueltos"] = {T: sueltos(T) for T in (50, 100, 400)}
a, b = r.normal(size=(2, 20000, 100)); a -= a.mean(1, keepdims=True); b -= b.mean(1, keepdims=True); c = (a * b).sum(1) / np.sqrt((a * a).sum(1) * (b * b).sum(1)); J["pasos_sueltos_corr_mayor_0.5"] = round(100 * float((abs(c) > .5).mean()), 1)
# 3. Cuánto cuesta reconocer una correa floja: prueba de Engle y Granger (un paso, sin rezagos), críticos simulados del mismo tamaño
def eg(x, y):
    x = x - x.mean(1, keepdims=True); y = y - y.mean(1, keepdims=True); e = y - ((x * y).sum(1) / (x * x).sum(1))[:, None] * x; l, d = e[:, :-1], np.diff(e, axis=1)
    b = (l * d).sum(1) / (l * l).sum(1); s = ((d - b[:, None] * l) ** 2).sum(1) / (d.shape[1] - 1); return b / np.sqrt(s / (l * l).sum(1))
def pareja(k, T, R):
    u, v = r.normal(size=(2, R, T)); x = np.cumsum(u, 1); y = np.zeros((R, T)); p = np.zeros(R); q = np.zeros(R)
    for t in range(T): p = p + k * (q - p) + v[:, t]; q = x[:, t]; y[:, t] = p
    return x, y
J["eg"] = {}
for T in (100, 250):
    cr = np.quantile(eg(*pareja(0, T, 20000)), .05); J["eg"][T] = {"critico": round(float(cr), 2), **{str(k): round(100 * float((eg(*pareja(k, T, 8000)) < cr).mean())) for k in (.02, .05, .1, .2, .3)}}
# 4. Consumo e ingreso de EE. UU.
d = sm.datasets.macrodata.load_pandas().data; an = [f"{int(a)}T{int(q)}" for a, q in zip(d.year, d.quarter)]
(Q.parent / "datos" / "consumo_ingreso.csv").write_text("fecha,consumo_real,ingreso_disponible_real\n" + "".join(f"{a},{c},{i}\n" for a, c, i in zip(an, d.realcons, d.realdpi)))
C, Y = 100 * np.log(d.realcons.values), 100 * np.log(d.realdpi.values); corte = an.index("1981T2") + 1; J["corte"] = corte
def ficha(c, y):
    p = np.polyfit(y, c, 1)[0]; e = coint(c, y); a, b = adfuller(c, regression="ct"), adfuller(y, regression="ct"); return {"n": len(c), "pendiente": round(float(p), 2), "eg": round(e[0], 2), "critico": round(float(e[2][1]), 2), "p": round(float(e[1]), 3), "adf_consumo": round(a[0], 2), "adf_ingreso": round(b[0], 2), "critico_adf": round(a[4]["5%"], 2), "adf_resta_simple": round(adfuller(c - y)[0], 2), "critico_resta_simple": round(adfuller(c - y)[4]["5%"], 2)}
J["hasta_1981"], J["completa"] = ficha(C[:corte], Y[:corte]), ficha(C, Y)
J["cortes"] = {an[k-1]: bool((lambda e: e[0] < e[2][1])(coint(C[:k], Y[:k]))) for k in range(an.index("1975T4") + 1, len(C) + 1, 2)}      # ¿las da por atadas, según dónde se corte?
J["parte_gastada"] = {a: round(100 * float(d.realcons[i] / d.realdpi[i]), 0) for a in ("1959T1", "1981T2", "2009T3") for i in [an.index(a)]}
def ventanas(x, N, s=.3):
    u = np.diff(x).std(); f = lambda k: -2 * np.log(abs(np.exp(1j * s * (x[k:] - x[:-k]) / u).mean())) / s**2; return round(float(f(N) / f(1)), 1)
J["ventanas"] = {n: {"consumo": {N: ventanas(C[s], N) for N in (4, 8, 16)}, "separacion": {N: ventanas(C[s] - np.polyfit(Y[s], C[s], 1)[0] * Y[s], N) for N in (4, 8, 16)}} for n, s in (("hasta_1981", slice(0, corte)), ("completa", slice(None)))}
Q.joinpath("cap08.json").write_text(json.dumps(J, indent=1, ensure_ascii=False))
for k, v in J.items(): print(k, json.dumps(v, ensure_ascii=False))
