"""Los números del capítulo 7. Escribe cap07.json, datos/manchas.csv y datos/orden.json (lo que usan las figuras)."""
import json, os, warnings
os.environ.setdefault("OMP_NUM_THREADS", "1"); os.environ.setdefault("VECLIB_MAXIMUM_THREADS", "1"); warnings.filterwarnings("ignore")
from pathlib import Path
import numpy as np
import statsmodels.api as sm
from scipy.signal import find_peaks, lfilter
from statsmodels.tsa.ar_model import AutoReg, ar_select_order
from statsmodels.tsa.stattools import grangercausalitytests
Q = Path(__file__).resolve().parent; r = np.random.default_rng(7); J = {}; F = {}
z = lambda a: (a - a.mean()) / a.std(); W = np.lib.stride_tricks.sliding_window_view
# Área: por cada paso de X y cada paso de Y, medio producto; suma si el de X vino antes, resta si vino después
def areas(x, y): return .5 * (((np.cumsum(x, -1) - x) * y).sum(-1) - ((np.cumsum(y, -1) - y) * x).sum(-1))
def area(x, y, N): return float(areas(W(z(x), N), W(z(y), N)).mean())
def rho(x, y, h): x, y = z(x), z(y); n = len(x); return float((x[:n - h] * y[h:]).sum() / n) if h >= 0 else rho(y, x, -h)
def esperada(f, N): return .5 * sum((N - h) * (f(h) - f(-h)) for h in range(1, N))
# 1. El libro: dos giros iguales, en los dos órdenes. Ángulo entre los dos finales: 4·arcsen(sen²(a/2))
J["libro"] = {a: round(float(np.degrees(4 * np.arcsin(np.sin(np.radians(a) / 2) ** 2))), 1) for a in (90, 45, 20, 10)}
# 2. Esfera: X va antes (Y copia al paso de X con un paso de demora, 0,9 de parecido). Altura de la flecha promedio
def cadena(u, v, s):
    w, i, j, k = np.ones(len(u)), *np.zeros((3, len(u)))
    for t in range(u.shape[1]):
        m = np.hypot(u[:, t], v[:, t]); c, e = np.cos(s * m), np.sin(s * m) / np.where(m > 0, m, 1); a, b = e * u[:, t], e * v[:, t]
        w, i, j, k = w * c - i * a - j * b, w * a + i * c - k * b, w * b + j * c + k * a, k * c + i * b - j * a
    return w, i, j, k
def pareja(R, T, d, c):
    e, n = r.normal(size=(R, T + abs(d))), r.normal(size=(R, T)); q = np.sqrt(1 - c * c)
    if d >= 0: return e[:, d:], c * e[:, :T] + q * n
    v, u = pareja(R, T, -d, c); return u, v
J["esfera"] = {}
for d in (-1, 0, 1):
    u, v = pareja(100000, 12, d, .9); J["esfera"][d] = {"altura": round(float(cadena(u, v, .2)[3].mean()), 2), "area": round(float(areas(u, v).mean()), 2), "area_formula": round(.5 * (12 - abs(d)) * .9 * np.sign(d), 2)}
# 3. La trampa: el mismo golpe pega en las dos a la vez, pero Y lo suelta de a poco (guarda 0,7)
e = r.normal(size=400000); y = lfilter([1], [1, -.7], e); f = lambda h: .7 ** h * np.sqrt(1 - .49) if h >= 0 else 0.
J["trampa"] = {"area_8": round(area(e, y, 8), 2), "formula": round(float(esperada(f, 8)), 2), "sin_memoria": round(area(e[1:], y[1:] - .7 * y[:-1], 8) + 0., 2)}
# 4. Comparación con la prueba de Granger. Criterio fijado antes de correr: T = 200, ventana de 8, dos rezagos en Granger, crítico simulado al 5 %
def granger(x, y):      # F de agregar x_{t-1}, x_{t-2} al pasado de y; una regresión por historia
    Y = y[:, 2:]; A = np.stack([np.ones_like(Y), y[:, 1:-1], y[:, :-2]], 2); B = np.concatenate([A, np.stack([x[:, 1:-1], x[:, :-2]], 2)], 2)
    def s(M): G = np.einsum("rti,rtj->rij", M, M); g = np.einsum("rti,rt->ri", M, Y); return (Y ** 2).sum(1) - np.einsum("ri,ri->r", g, np.linalg.solve(G, g[..., None])[..., 0])
    a, b = s(A), s(B); return (a - b) / b
def ar8(x, y): return np.array([areas(W(z(p), 8), W(z(q), 8)).mean() for p, q in zip(x, y)])
T, R = 200, 3000; ca = np.quantile(abs(ar8(*r.normal(size=(2, R, T)))), .95); cg = np.quantile(granger(*r.normal(size=(2, 4 * R, T))), .95); J["comparacion"] = {}
for c in (.1, .2, .3): x, y = pareja(R, T, 1, c); J["comparacion"][c] = {"area": round(100 * float((abs(ar8(x, y)) > ca).mean())), "granger": round(100 * float((granger(x, y) > cg).mean()))}
u, v = r.normal(size=(2, R, T)); x, y = u.copy(), v.copy()
for t in range(1, T): x[:, t] += .3 * y[:, t - 1]; y[:, t] += .3 * x[:, t - 1]
J["comparacion"]["ida_y_vuelta"] = {"area": round(100 * float((abs(ar8(x, y)) > ca).mean())), "granger": round(100 * float((granger(x, y) > cg).mean()))}
# 5. Consumo, PBI y desempleo de EE. UU., por trimestre: tal cual y sin la memoria de cada una (lo que le sobra a un autorregresivo elegido por Akaike)
D = sm.datasets.macrodata.load_pandas().data; g = lambda s: 100 * np.diff(np.log(D[s].values)); S = {"consumo": g("realcons"), "pbi": g("realgdp"), "desempleo": -np.diff(D.unemp.values)}
def limpia(x): p = ar_select_order(x, 8, ic="aic").ar_lags; return AutoReg(x, p or 0).fit().resid
F["pares"] = {}; J["pares"] = {}
for a, b in (("consumo", "pbi"), ("pbi", "desempleo")):
    x, y = S[a], S[b]; p, q = limpia(x), limpia(y); n = min(len(p), len(q)); o = {}
    for k, (s, t) in {"tal_cual": (x, y), "limpias": (p[-n:], q[-n:])}.items():
        per = [r.permutation(len(s)) for _ in range(1000)]; A = [area(s, t, N) for N in range(2, 13)]; Z = np.array([[area(s[i], t[i], N) for N in range(2, 13)] for i in per])
        o[k] = {"rho": [round(rho(s, t, h), 3) for h in range(-6, 7)], "area": [round(v, 3) for v in A], "banda": [round(float(v), 3) for v in np.quantile(abs(Z), .95, 0)], "p_8": round(float((abs(Z[:, 6]) >= abs(A[6])).mean()), 3)}
    F["pares"][a + "_" + b] = o; h = lambda u, v: round(float(grangercausalitytests(np.column_stack([v, u]), [2], verbose=False)[2][0]["ssr_ftest"][1]), 4)
    J["pares"][a + "_" + b] = {**{k: {"area_8": round(v["area"][6], 2), "banda_8": round(v["banda"][6], 2), "p_8": v["p_8"], "ventanas_afuera": sum(abs(m) > c for m, c in zip(v["area"], v["banda"]))} for k, v in o.items()}, "granger_ida": h(x, y), "granger_vuelta": h(y, x)}
# 6. La película al revés: manchas solares, y copias parejas con los mismos valores y las mismas correlaciones (sustitutos IAAFT)
d = sm.datasets.sunspots.load_pandas().data; m = d.SUNACTIVITY.values
(Q.parent / "datos" / "manchas.csv").write_text("anio,manchas\n" + "".join(f"{int(a)},{v}\n" for a, v in zip(d.YEAR, m)))
def ciclos(s):
    k, _ = find_peaks(-s, distance=7, prominence=20); u = [int(np.argmax(s[a:b])) for a, b in zip(k[:-1], k[1:])]; return np.array(u), np.diff(k) - np.array(u)
def copia(x, it=60):
    o, am, y = np.sort(x), abs(np.fft.rfft(x)), r.permutation(x)
    for _ in range(it): y = np.fft.irfft(am * np.exp(1j * np.angle(np.fft.rfft(y))), len(x)); y = o[np.argsort(np.argsort(y))]
    return y
su, ba = ciclos(m); C = [copia(m) for _ in range(500)]; G = np.array([ba_.mean() - su_.mean() for su_, ba_ in map(ciclos, C)]); s0, b0 = ciclos(C[0])
J["manchas"] = {"ciclos": len(su), "sube": round(su.mean(), 1), "baja": round(ba.mean(), 1), "diferencia": round(ba.mean() - su.mean(), 1), "suben_mas_rapido": int((su < ba).sum()), "copias_95": round(float(np.quantile(abs(G), .95)), 1), "copias_max": round(float(abs(G).max()), 1), "copia_sube": round(s0.mean(), 1), "copia_baja": round(b0.mean(), 1), "correlacion_1": [round(rho(m, m, 1), 2), round(rho(C[0], C[0], 1), 2)]}
F["pelicula"] = {"desde": int(d.YEAR.iloc[0]), "manchas": [float(v) for v in m], "copia": [float(v) for v in C[0]], **{k: J["manchas"][k] for k in ("sube", "baja", "copia_sube", "copia_baja")}}
(Q.parent / "datos" / "orden.json").write_text(json.dumps(F)); Q.joinpath("cap07.json").write_text(json.dumps(J, indent=1, ensure_ascii=False, default=float))
for k, v in J.items(): print(k, json.dumps(v, ensure_ascii=False, default=float))
