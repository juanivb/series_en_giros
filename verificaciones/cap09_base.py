"""Cuenta de partida del capítulo 9 (Golpes y respuestas). Dos series, dos golpes; se mira la serie 1.
1. En un modelo lineal, el giro del abanico ante un golpe es la respuesta, y la apertura se reparte entre los golpes como la varianza.
2. Con golpes de Cauchy la varianza no reparte nada estable; la apertura sí.
3. Proyección local de siempre (mínimos cuadrados) contra la hecha con la flecha.
Acá el rival del punto 3 es débil. La comparación justa, con versiones robustas y controles, está en cap09_robustas.py: dio empate."""
import json
from pathlib import Path
import numpy as np
r = np.random.default_rng(1); s = 0.2; H = 8
A = np.array([[.6, .3], [0., .8]]); B = np.array([[1., 0.], [.5, 1.]])
psi = []; P = np.eye(2)
for _ in range(H + 1): psi.append((P @ B)[0]); P = A @ P
psi = np.array(psi); J = {"respuesta_exacta": psi.round(3).tolist()}
def sim(e):
    x = np.zeros((e.shape[0], 2)); o = []
    for t in range(e.shape[1]): x = x @ A.T + e[:, t] @ B.T; o.append(x[:, 0].copy())
    return np.array(o).T
z = lambda v: np.exp(1j * s * v).mean(0)
def reparto(e, potencia):
    base = z(sim(e)); L = []; V = []; giro = []
    for j in (0, 1):
        g = e.copy(); g[:, 0, j] += 2; giro.append((np.angle(z(sim(g)) / base) / (2 * s)).round(3).tolist())
        q = e.copy(); q[:, :, 1 - j] = 0; w = sim(q); L.append(-np.log(abs(z(w)))); V.append(w.var(0))
    T = np.cumsum(abs(psi) ** potencia, 0); L = np.array(L); V = np.array(V)
    return {"giro": giro, "apertura_golpe2": (L[1] / L.sum(0)).round(3).tolist(), "varianza_golpe2": (V[1] / V.sum(0)).round(3).tolist(), "exacta_golpe2": (T[:, 1] / T.sum(1)).round(3).tolist()}
M = 60000
J["normales"] = reparto(r.normal(size=(M, H + 1, 2)), 2)
J["cauchy"] = [reparto(.1 * r.standard_cauchy((M, H + 1, 2)), 1) for _ in range(3)]
def proyecciones(cauchy, n=200, T=2000, hs=(0, 1, 2, 4, 6)):
    e = r.normal(size=(T, n, 2))
    if cauchy: e[:, :, 1] = .3 * r.standard_cauchy((T, n))
    x = np.zeros((T, n, 2))
    for t in range(1, T): x[t] = x[t - 1] @ A.T + e[t] @ B.T
    a = []; b = []
    for h in hs:
        d = x[1 + h:, :, 0] - x[:T - 1 - h, :, 0]; u = e[1:T - h, :, 0]; q = (u * u).sum(0); w = np.exp(1j * s * d); m = w.mean(0)
        a.append((u * d).sum(0) / q); b.append(((w * m.conj()).imag * u).sum(0) / (abs(m) ** 2 * q * s))
    v = psi[list(hs), 0][:, None]; f = lambda k: np.median(abs(np.array(k) - v), 1).round(3).tolist()
    return {"horizontes": list(hs), "error_minimos_cuadrados": f(a), "error_flecha": f(b)}
J["proyecciones_normales"] = proyecciones(False); J["proyecciones_cauchy_en_el_otro"] = proyecciones(True)
(Path(__file__).with_suffix(".json")).write_text(json.dumps(J, indent=1)); print(json.dumps(J))
