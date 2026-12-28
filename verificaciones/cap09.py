"""Los números del capítulo 9. Escribe cap09.json (texto) y datos/respuestas_eeuu.json (figura de datos reales)."""
import json, os
os.environ.setdefault("OMP_NUM_THREADS", "1"); os.environ.setdefault("VECLIB_MAXIMUM_THREADS", "1")
from pathlib import Path
import numpy as np
import statsmodels.api as sm
from statsmodels.tsa.stattools import adfuller
from cap09_robustas import ajustar
Q = Path(__file__).resolve().parent; r = np.random.default_rng(9); J = {}
# 1. pan y nafta
A = np.array([[.6, .3], [0., .8]]); psi = np.array([np.linalg.matrix_power(A, h)[0] for h in range(400)])   # columnas: golpe del pan, golpe de la nafta
J["respuesta_nafta"] = {h: round(float(psi[h, 1]), 2) for h in (0, 1, 2, 3, 4, 6, 8, 12)}; J["respuesta_pan"] = {h: round(float(psi[h, 0]), 2) for h in (0, 1, 2, 3, 4, 8)}
C = np.cumsum(psi ** 2, 0); J["parte_nafta"] = {n: round(100 * float(C[n-1, 1] / C[n-1].sum()), 1) for n in (1, 2, 4, 8, 12, 400)}
S = np.cumsum(abs(psi), 0); J["parte_nafta_enormes_8"] = round(100 * float(S[7, 1] / S[7].sum()), 1)
def partes(M, tipo, n=8, s=.2):
    v = []; L = []
    for j in (0, 1):
        e = r.normal(size=(M, n)) if tipo == "parejos" else .1 * r.standard_cauchy((M, n)); d = e @ psi[:n, j]; v.append(d.var()); L.append(-np.log(abs(np.exp(1j * s * d).mean())))
    return 100 * v[1] / sum(v), 100 * L[1] / sum(L)
for t in ("parejos", "enormes"):
    k = np.array([partes(2000, t) for _ in range(500)]); J[f"tandas_{t}"] = {"varianza_p5_p95": np.percentile(k[:, 0], [5, 95]).round(0).tolist(), "flecha_p5_p95": np.percentile(k[:, 1], [5, 95]).round(0).tolist()}
# 2. qué golpe es cuál: si los dos golpes del mismo día vienen correlacionados 0,5, el reparto depende de a quién se le atribuye lo común
rho = .5; O = {}
for nom, B in (("lo comun es de la nafta", np.array([[np.sqrt(1 - rho**2), rho], [0, 1]])), ("lo comun es del pan", np.array([[1, 0], [rho, np.sqrt(1 - rho**2)]]))):
    c = np.cumsum((psi[:12] @ B) ** 2, 0)[-1]; O[nom] = round(100 * float(c[1] / c.sum()), 0)
J["identificacion_12"] = O
# 3. dos series atadas: A corrige a, B corrige b
def atadas(a, b, H=400):
    M = np.array([[1 - a, a], [b, 1 - b]]); return np.array([np.linalg.matrix_power(M, h) for h in range(H)])      # [h, serie, golpe]
P = atadas(.3, .1, 4000); V = np.cumsum(P ** 2, 0); G = np.cumsum((P[:, 0] - P[:, 1]) ** 2, 0).sum(1)
J["atadas"] = {"destino_golpe_A": P[-1, :, 0].round(3).tolist(), "destino_golpe_B": P[-1, :, 1].round(3).tolist(), "parte_de_A_en_A": {n: round(100 * float(V[n-1, 0, 0] / V[n-1, 0].sum()), 0) for n in (1, 5, 20, 40, 4000)},
    "parte_de_A_en_B": {n: round(100 * float(V[n-1, 1, 0] / V[n-1, 1].sum()), 0) for n in (1, 5, 20, 40, 4000)}, "apertura_A": {n: round(float(V[n-1, 0].sum()), 1) for n in (10, 20, 40)}, "apertura_diferencia": {n: round(float(G[n-1]), 2) for n in (1, 10, 20, 40)}}
# 4. consumo y producto de EE. UU.
d = sm.datasets.macrodata.load_pandas().data; X = 100 * np.log(d[["realcons", "realgdp"]].values); H = 24
a = adfuller(X[:, 0] - X[:, 1]); J["adf_razon"] = [round(a[0], 2), round(a[4]["5%"], 2)]
def var(x, p):
    Y = x[p:]; Z = np.column_stack([np.ones(len(Y))] + [x[p-k:len(x)-k] for k in range(1, p + 1)]); b = np.linalg.lstsq(Z, Y, rcond=None)[0]; e = Y - Z @ b; return b, e, np.linalg.cholesky(e.T @ e / (len(Y) - Z.shape[1]))
def resp(b, L, p):
    R = [L]; Bs = [b[1+2*k:3+2*k].T for k in range(p)]; Ph = [np.eye(2)]
    for h in range(1, H + 1): Ph.append(sum(Bs[k] @ Ph[h-1-k] for k in range(min(p, h)))); R.append(Ph[h] @ L)
    return np.array(R)                                     # [h, serie (consumo, producto), golpe]
def aic(p): _, e, _ = var(X[6-p:], p); return np.log(np.linalg.det(e.T @ e / len(e))) + 2 * 4 * p / len(e)
p = min(range(1, 7), key=aic); J["rezagos_aic"] = p
b, e, L = var(X, p); R = resp(b, L, p); ec = e - e.mean(0); bo = []
for _ in range(500):
    u = ec[r.integers(0, len(ec), len(ec))]; x = [*X[:p]]
    for t in range(len(u)): x.append(b[0] + sum(b[1+2*k:3+2*k].T @ x[-1-k] for k in range(p)) + u[t])
    bb, _, LL = var(np.array(x), p); bo.append(resp(bb, LL, p))
bo = np.array(bo); B5, B95 = np.percentile(bo, [5, 95], 0); parte = lambda q: 100 * np.cumsum(q ** 2, -3)[..., 0] / np.cumsum(q ** 2, -3).sum(-1)
F = parte(R); FB = np.percentile(parte(bo), [5, 95], 0)
LPm = {k: np.zeros_like(R) for k in ("minimos_cuadrados", "flecha")}
for h in range(H + 1):                                     # proyecciones: el golpe es el valor de hoy, descontado el pasado (y, para el producto, el consumo de hoy)
    t = np.arange(p, len(X) - h); past = [np.ones(len(t))] + [X[t-k, i] for k in range(1, p + 1) for i in (0, 1)]
    for j, cab in ((0, [X[t, 0]]), (1, [X[t, 1], X[t, 0]])):
        Z = np.column_stack(cab + past); m, sd = Z.mean(0), Z.std(0); m[len(cab)], sd[len(cab)] = 0, 1; Zn = (Z - m) / sd
        for i in (0, 1):
            y = X[t+h, i]; f = ajustar(Zn[None], ((y - y.mean()))[None])
            exacto = np.std(y - y.mean() - Zn @ f["minimos_cuadrados"][0]) < 1e-6      # a plazo 0 una serie se explica a sí misma: no hay residuo ni escala
            for k in LPm: LPm[k][h, i, j] = f["minimos_cuadrados" if exacto else k][0, 0] / sd[0] * L[j, j]
J["eeuu"] = {q: {g: {h: [round(float(R[h, i, j]), 2), round(float(B5[h, i, j]), 2), round(float(B95[h, i, j]), 2)] for h in (0, 4, 8, 24)} for j, g in enumerate(("golpe_consumo", "golpe_producto"))} for i, q in enumerate(("consumo", "producto"))}
J["eeuu_parte_del_golpe_consumo"] = {q: {n: [round(float(F[n-1, i])), round(float(FB[0, n-1, i])), round(float(FB[1, n-1, i]))] for n in (1, 4, 8, 25)} for i, q in enumerate(("consumo", "producto"))}
J["eeuu_sensibilidad_24"] = {}
for q in (2, 3, 4, 6): bq, _, Lq = var(X, q); Rq = resp(bq, Lq, q); J["eeuu_sensibilidad_24"][q] = [round(float(Rq[24, 1, 0]), 2), round(float(Rq[24, 1, 1]), 2), round(float(parte(Rq)[24, 1]))]
J["proyecciones_24"] = {k: v[24].round(2).tolist() for k, v in LPm.items()}
(Q.parent / "datos" / "respuestas_eeuu.json").write_text(json.dumps({"modelo": R.round(3).tolist(), "bajo": B5.round(3).tolist(), "alto": B95.round(3).tolist(), "proyeccion": LPm["minimos_cuadrados"].round(3).tolist(), "flecha": LPm["flecha"].round(3).tolist()}))
Q.joinpath("cap09.json").write_text(json.dumps(J, indent=1, ensure_ascii=False)); print(json.dumps(J, ensure_ascii=False))
