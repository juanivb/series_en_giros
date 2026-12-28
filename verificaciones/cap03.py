"""Los números que cita el capítulo 3. Correr: python3 verificaciones/cap03.py (menos de un minuto). Escribe cap03.json."""
import json, warnings
from pathlib import Path
import numpy as np
from statsmodels.tsa.stattools import adfuller
warnings.filterwarnings("ignore")
AQUI = Path(__file__).resolve().parent; D = AQUI.parent / "datos"; r = {}
r["vida_media"] = {p: round(float(np.log(.5) / np.log(p)), 1) for p in (.5, .8, .9, .95, .99)}
r["queda_a_10"] = {p: round(100 * p ** 10, 1) for p in (.5, .8, .9, .95, .99)}
V = lambda p, N: N if p == 1 else (1 - p ** (2 * N)) / (1 - p * p)
L = lambda p, N, s: float(np.exp(-s * s * V(p, N) / 2))
r["largo_s02"] = {f"{p}|{N}": round(L(p, N, .2), 3) for p in (.8, 1) for N in (10, 40, 120)}
r["proporcion_por_paso_s02"] = round(float(np.exp(-.02)), 4)
r["piso_120"] = round(float(np.sqrt(np.pi / 480)), 3)
r["largo_estable_s1"] = {N: round(L(.8, N, 1), 3) for N in (10, 40, 120)}
r["vuelta_entera_s02"] = round(2 * np.pi / .2, 1)
r["mitad"] = {}
for p in (.8, .9, .95, .98, .99):      # primer N en que la estable se abrió la mitad o menos que el paseo
    r["mitad"][p] = next(N for N in range(1, 2000) if V(p, N) <= N / 2)
# potencia de Dickey-Fuller (constante, 5 %, sin rezagos), con críticos simulados en el mismo tamaño
rng = np.random.default_rng(20261228)
def t_df(x):
    y, l = np.diff(x, axis=1), x[:, :-1]; l = l - l.mean(1, keepdims=True); y = y - y.mean(1, keepdims=True)
    b = (l * y).sum(1) / (l * l).sum(1); s2 = ((y - b[:, None] * l) ** 2).sum(1) / (y.shape[1] - 2)
    return b / np.sqrt(s2 / (l * l).sum(1))
def sim(p, T, R=10000):
    e = rng.standard_normal((R, T + 200 if p < 1 else T)); x = np.zeros_like(e); x[:, 0] = e[:, 0]
    for t in range(1, e.shape[1]): x[:, t] = p * x[:, t - 1] + e[:, t]
    return x[:, -T:]
r["df"] = {}
for T in (100, 250, 500):
    c = np.quantile(t_df(sim(1, T)), .05); r["df"][T] = {"critico": round(float(c), 2), **{str(p): round(100 * float((t_df(sim(p, T)) < c).mean()), 0) for p in (.8, .9, .95, .98)}}
# series reales
nilo = np.genfromtxt(D / "nilo.csv", delimiter=",", skip_header=1)[:, 1]
pbi = 100 * np.log(np.genfromtxt(D / "pbi_eeuu.csv", delimiter=",", skip_header=1, usecols=1))
def fila(x, s=.3):
    u = np.diff(x).std(); o = {}
    for N in (1, 2, 4, 8, 12, 16, 20):
        z = np.exp(1j * s * (x[N:] - x[:-N]) / u).mean(); o[N] = {"largo": round(abs(z), 3), "apertura": round(-2 * np.log(abs(z)) / s ** 2, 2)}
    b = -2 * np.log(o[1]["largo"]) / s ** 2
    return o
r["nilo"], r["nilo_desde_1899"], r["pbi"] = fila(nilo), fila(nilo[28:]), fila(pbi)
r["nilo_medias"] = [round(float(nilo[:28].mean())), round(float(nilo[28:].mean()))]
r["pbi_paso"] = {"media": round(float(np.diff(pbi).mean()), 2), "desvio": round(float(np.diff(pbi).std()), 2)}
for n, x, reg in (("nilo", nilo, "c"), ("pbi", pbi, "ct"), ("pasos_pbi", np.diff(pbi), "c")):
    a = adfuller(x, regression=reg); r[f"adf_{n}"] = {"estadistico": round(a[0], 2), "critico5": round(a[4]["5%"], 2), "rezagos": a[2]}
(AQUI / "cap03.json").write_text(json.dumps(r, indent=1, ensure_ascii=False)); print(json.dumps(r, ensure_ascii=False, indent=1))
