"""Compara proyecciones locales: mínimos cuadrados, medianas, Huber y la flecha. Criterio previo en cap09_robustas_CRITERIO.md.
Cada situación corre en su proceso, con su semilla. La primera corrida (una sola semilla para todas) está en cap09_robustas_primera.json; ésta es la repetición."""
import json, os, sys
os.environ.setdefault("OMP_NUM_THREADS", "1"); os.environ.setdefault("VECLIB_MAXIMUM_THREADS", "1")
from multiprocessing import Pool
from pathlib import Path
import numpy as np
r = np.random.default_rng(20261228); R, T, HS = 400, 200, (0, 1, 2, 4, 8)
A = np.array([[.6, .3], [0., .8]])
def respuesta(h): return np.linalg.matrix_power(A, h)[0, 1]
GOLPES = {"normal": lambda f: r.normal(size=f), "t3": lambda f: r.standard_t(3, f), "cauchy": lambda f: .3 * r.standard_cauchy(f),
          "contaminado": lambda f: r.normal(size=f) * np.where(r.random(f) < .05, 10, 1), "asimetrico": lambda f: r.exponential(size=f) - 1}
def pesos(X, y, w):                      # mínimos cuadrados con pesos, por tanda
    Xw = X * w[..., None]; return np.linalg.solve(np.einsum("rti,rtj->rij", Xw, X) + 1e-10 * np.eye(X.shape[2]), np.einsum("rti,rt->ri", Xw, y)[..., None])[..., 0]
def res(X, y, b): return y - np.einsum("rti,ri->rt", X, b)
def ajustar(X, y):
    mc = pesos(X, y, np.ones_like(y)); b = mc
    for _ in range(80): e = np.abs(res(X, y, b)); b = pesos(X, y, 1 / np.maximum(e, 1e-4 * np.median(e, 1, keepdims=True)))
    med = b; e = res(X, y, med); esc = 1.4826 * np.median(np.abs(e - np.median(e, 1, keepdims=True)), 1, keepdims=True)
    for _ in range(40): e = np.abs(res(X, y, b)) / esc; b = pesos(X, y, np.where(e <= 1.345, 1, 1.345 / np.maximum(e, 1e-12)))
    hub = b; b = med; s = 1 / (1.339 * esc)
    for _ in range(60):                  # alargar la flecha promedio: pesos sen(s·e)/(s·e), sin pesos negativos fuera de media vuelta
        e = s * res(X, y, b); b = pesos(X, y, np.where(np.abs(e) < np.pi, np.sinc(e / np.pi), 0))
    return {"minimos_cuadrados": mc, "medianas": med, "huber": hub, "flecha": b}
def una(golpe):
    global r; r = np.random.default_rng([20261229, list(GOLPES).index(golpe)])
    n = T + 100 + max(HS) + 3; u = r.normal(size=(R, n)); v = GOLPES[golpe]((R, n)); x = np.zeros((R, n)); z = np.zeros((R, n))
    for t in range(1, n): x[:, t] = .6 * x[:, t-1] + .3 * z[:, t-1] + v[:, t]; z[:, t] = .8 * z[:, t-1] + u[:, t]
    t = np.arange(102, 102 + T); o = {}
    X = np.stack([u[:, t], np.ones((R, T)), x[:, t-1], x[:, t-2], z[:, t-1], z[:, t-2]], 2)
    for h in HS:
        for k, b in ajustar(X, x[:, t+h]).items(): o.setdefault(k, []).append(float(np.median(np.abs(b[:, 0] - respuesta(h)))))
    return {k: [round(q, 4) for q in v] + [round(float(np.mean(v)), 4)] for k, v in o.items()}
if __name__ == "__main__":
    with Pool(5) as p: E = dict(zip(GOLPES, p.map(una, GOLPES)))
    J = {"horizontes": HS, "error": E}; gana = pierde = 0; J["flecha_sobre_mejor_rival"] = {}
    for g, o in J["error"].items():
        riv = min((k for k in o if k != "flecha"), key=lambda k: o[k][-1]); q = o["flecha"][-1] / o[riv][-1]; gana += q <= .9; pierde += q >= 1.1
        J["flecha_sobre_mejor_rival"][g] = [riv, round(q, 3)]; print(g, {k: v[-1] for k, v in o.items()}, "| flecha/mejor rival", riv, round(q, 3))
    J["veredicto"] = "gana" if gana >= 3 else "pierde" if pierde >= 3 else "empate"; print("VEREDICTO:", J["veredicto"])
    Path(__file__).with_suffix(".json").write_text(json.dumps(J, indent=1))
