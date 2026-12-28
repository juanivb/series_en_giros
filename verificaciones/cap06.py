"""Los números del capítulo 6. Escribe cap06.json y datos/volatilidad.json (la regla ajustada al euro)."""
import csv, json, math, warnings
from pathlib import Path
import numpy as np
from arch import arch_model
from statsmodels.stats.diagnostic import acorr_ljungbox, het_arch
warnings.filterwarnings("ignore")
Q = Path(__file__).resolve().parent; DA = Q.parent / "datos"; J = {}; g = np.random.default_rng(6062026); S, W = .5, 20
filas = list(csv.DictReader(open(DA / "euro_diario.csv"))); dia = np.array([a["dia"] for a in filas])[1:]; e = 100 * np.diff(np.log([float(a["dolares_por_euro"]) for a in filas])); u = float(e.std()); x = e / u; n = len(x)
def vent(y, f): return np.array([f(y[t - W:t]) for t in range(W, len(y) + 1)])          # valor en t: los W pasos terminados en t
flecha = lambda w: math.sqrt(-2 * math.log(abs(np.exp(1j * S * w).mean()))) / S; desvio = lambda w: math.sqrt((w * w).mean()); mediana = lambda w: float(np.median(abs(w))) / .6745
ac = lambda y, h: float(((y[h:] - y.mean()) * (y[:-h] - y.mean())).sum() / ((y - y.mean()) ** 2).sum())
# 1. El euro por día: para dónde y cuánto
v = vent(x, flecha); antes, sig = v[:-1], x[W:]; q = np.quantile(antes, [.2, .8]); a = abs(x)
J["euro"] = {"dias": n, "paso_tipico": round(u, 2), "limite": round(2 / n**.5, 3), "pasos": {h: round(ac(x, h), 3) for h in (1, 5, 20, 60)}, "tamanos": {h: round(ac(a, h), 3) for h in (1, 5, 20, 60, 100, 200)}, "pasos_fuera_60": sum(abs(ac(x, h)) > 2 / n**.5 for h in range(1, 61)), "tamanos_fuera_60": sum(abs(ac(a, h)) > 2 / n**.5 for h in range(1, 61))}
for k, m in (("calma", antes <= q[0]), ("agitado", antes >= q[1])): J["euro"][k] = {"dias": int(m.sum()), "grandes": round(100 * float((abs(sig[m]) > 2).mean()), 1), "suben": round(100 * float((sig[m] > 0).mean())), "tamano": round(float(abs(sig[m]).mean()), 2)}
i = int(np.argmax(v)); k = int(np.argmin(v)); J["euro"]["mas_agitado"] = [dia[i + W - 1], round(float(v[i]), 2)]; J["euro"]["mas_calmo"] = [dia[k + W - 1], round(float(v[k]), 2)]; J["euro"]["flecha_y_desvio"] = round(float(np.corrcoef(v, vent(x, desvio))[0, 1]), 2)
# 2. La regla (GARCH) ajustada al euro, y dividir por ella
r = arch_model(x, mean="Zero", vol="GARCH", p=1, q=1).fit(disp="off"); w0, al, be = (float(r.params[c]) for c in ("omega", "alpha[1]", "beta[1]"))
def filtro(y, w0, al, be): h = [float((y * y).mean())]; [h.append(w0 + al * p * p + be * h[-1]) for p in y[:-1]]; return np.sqrt(h)
w0, al, be = round(w0, 5), round(al, 4), round(be, 4); vol = filtro(x, w0, al, be); d = x / vol; d = d / d.std(); m = al + be
J["regla"] = {"fijo": w0, "hoy": al, "antes": be, "memoria": round(m, 4), "mitad_en_dias": round(math.log(.5) / math.log(m)), "tres_o_mas": [int((a > 3).sum()), int((abs(d) > 3).sum()), round(n * math.erfc(3 / 2**.5))], "tamanos_antes_despues": [round(ac(a, h), 3) for h in (1, 5, 20)] + [round(ac(abs(d), h), 3) for h in (1, 5, 20)], "fuera_60_despues": sum(abs(ac(abs(d), h)) > 2 / n**.5 for h in range(1, 61))}
(DA / "volatilidad.json").write_text(json.dumps({"regla": [w0, al, be]}))
J["mitad"] = {p: round(math.log(.5) / math.log(p), 1) for p in (.5, .8, .9, .95, .99)}
# 3. Una época movida o un solo día loco: ventanas de 20 pasos con el mismo desvío, 3
R = 20000; c = g.normal(size=(R, W)); epo = 3 * c; loco = g.normal(size=(R, W)); loco[:, 10] = 0; loco[:, 10] = np.sqrt(np.maximum((epo**2).sum(1) - (loco**2).sum(1), 0)); med = lambda M, f: [round(float(np.median([f(w) for w in M[:4000]])), 1)][0]
J["ventana"] = {k: {"desvio": med(M, desvio), "flecha": med(M, flecha), "mediana": med(M, mediana)} for k, M in (("epoca", epo), ("loco", loco))}
z = 19 / 20 * math.exp(-S * S / 2); J["loco_segun_donde_cae"] = [round(math.sqrt(-2 * math.log(z + b / 20)) / S, 1) for b in (1, -1)]
# 4. El producto de EE. UU.: rachas o un solo cambio
f = list(csv.DictReader(open(DA / "pbi_eeuu.csv"))); p = 100 * np.diff(np.log([float(b["pbi_real"]) for b in f])); anio = np.array([int(b["fecha"][:4]) for b in f])[1:]; A, B = anio <= 1983, (anio >= 1984) & (anio <= 2007)
def sin_memoria(y): X = np.column_stack([np.ones(len(y) - 1), y[:-1]]); return y[1:] - X @ np.linalg.lstsq(X, y[1:], rcond=None)[0]
J["pbi"] = {"antes": [int(A.sum()), round(float(p[A].std(ddof=1)), 2)], "despues": [int(B.sum()), round(float(p[B].std(ddof=1)), 2)], "caidas": [int((p[A] < 0).sum()), int((p[B] < 0).sum())]}
prueba = lambda y: {"pasos": round(float(acorr_ljungbox(y, lags=[10]).lb_pvalue.iloc[0]), 4), "tamanos": round(float(acorr_ljungbox((y - y.mean()) ** 2, lags=[10]).lb_pvalue.iloc[0]), 4), "engle": round(float(het_arch(y - y.mean(), nlags=10)[1]), 4)}
t = p[anio <= 2007]; res = sin_memoria(t); J["pruebas"] = {"pi": prueba(np.array([int(c) for c in json.loads((DA / "azar.json").read_text())["pi"]]) - 4.5), "euro": prueba(x), "euro_dividido": prueba(d), "pbi": prueba(res), "pbi_antes": prueba(sin_memoria(p[A])), "pbi_despues": prueba(sin_memoria(p[B]))}
Q.joinpath("cap06.json").write_text(json.dumps(J, indent=1, ensure_ascii=False))
for k, w in J.items(): print(k, json.dumps(w, ensure_ascii=False))
