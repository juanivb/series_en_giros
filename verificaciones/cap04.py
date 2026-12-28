"""Los números del capítulo 4. Escribe cap04.json y datos/reloj.json (la regla de la volatilidad aprendida sólo con la primera mitad del euro)."""
import csv, json, math, warnings
from pathlib import Path
import numpy as np
from arch import arch_model
from scipy.stats import levene
from statsmodels.tsa.stattools import kpss
warnings.filterwarnings("ignore")
Q = Path(__file__).resolve().parent; DA = Q.parent / "datos"; J = {}; g = np.random.default_rng(4042026); K, S, E = 5, .3, 7
lee = lambda a, c: np.array([float(f[c]) for f in csv.DictReader(open(DA / a))])
ab = lambda d, s: float(-2 * np.log(abs(np.exp(1j * s * d).mean())) / s**2)
def filtro(y, w, a, b):
    h = [float((y * y).mean())]; [h.append(w + a * p * p + b * h[-1]) for p in y[:-1]]; return np.array(h)
def epocas(x, h):
    """Apertura de las ventanas que duran K unidades de reloj, por unidad, en cada una de las E épocas de igual cantidad de pasos."""
    X, tau, cor = np.r_[0, np.cumsum(x)], np.r_[0, np.cumsum(h)], [round(i * len(x) / E) for i in range(E + 1)]; fin = np.searchsorted(tau, tau + K - 1e-9); o = []
    for i in range(E): t = np.arange(cor[i], cor[i + 1]); t = t[fin[t] <= cor[i + 1]]; o.append(ab(X[fin[t]] - X[t], S) / (tau[fin[t]] - tau[t]).mean())
    return np.array(o)
razon = lambda v: float(v.max() / v.min())
# 1. Cambia sólo la memoria de los pasos: apertura exacta en N pasos con dispersión 1 por paso
J["memoria"] = {f"{f}": {N: round(N + 2 * sum((N - h) * f**h for h in range(1, N)), 1) for N in (1, 10)} for f in (0, .6)}
# 2. El CO2, de a un mes y de a un año (la serie arranca en marzo de 1958)
c = lee("co2.csv", "co2"); giro = lambda d: float(np.angle(np.exp(1j * S * d).mean()) / S); paso = lambda N, m: (lambda i: c[i + N] - c[i])(np.arange((m - 2) % 12, len(c) - N, 12))
J["co2"] = {N: [round(giro(paso(N, m)), 2) for m in range(12)] for N in (1, 12)}; d = c[12:] - c[:-12]; an = (np.arange(len(d)) + 2) // 12 + 1958
J["co2_decadas"] = {a: round(giro(d[(an >= a) & (an < b)]), 2) for a, b in ((1958, 1970), (1970, 1980), (1980, 1990), (1990, 2002))}
# 3. El euro: por días, por volatilidad, y por volatilidad con la regla aprendida en la primera mitad
f = list(csv.DictReader(open(DA / "euro_diario.csv"))); dia = [a["dia"] for a in f][1:]; e = 100 * np.diff(np.log([float(a["dolares_por_euro"]) for a in f])); x = e / e.std(); n = len(x); uno = np.ones(n)
R = json.loads((DA / "volatilidad.json").read_text())["regla"]; p = arch_model(x[:n // 2], mean="Zero", vol="GARCH", p=1, q=1).fit(disp="off").params; M = [round(float(p[k]), 5) for k in ("omega", "alpha[1]", "beta[1]")]; (DA / "reloj.json").write_text(json.dumps({"primera_mitad": M}))
h, hm = filtro(x, *R), filtro(x, *M); az = np.array([razon(epocas(g.normal(size=n), uno)) for _ in range(500)])
J["euro"] = {"epocas_desde": [dia[round(i * n / E)][:7] for i in range(E)], "dias_por_epoca": round(n / E), "mitad_en": dia[n // 2][:7], "reloj_min_max": [round(float(h.min()), 2), round(float(h.max()), 1), dia[int(h.argmax())][:7]]}
for k, w in (("dias", uno), ("volatilidad", h), ("primera_mitad", hm)): v = epocas(x, w); J["euro"][k] = {"aperturas": v.round(2).tolist(), "razon": round(razon(v), 2)}
J["euro"]["azar"] = {"razon_mitad": round(float(np.median(az)), 2), "razon_95": round(float(np.quantile(az, .95)), 2)}
# 4. Una regla que no cambia nunca (la del euro) contra golpes parejos: cuánto difieren las épocas y qué dice la prueba
m = 1000; z = g.normal(size=(m, n)); H = np.full(m, R[0] / (1 - R[1] - R[2])); Y = np.empty((m, n))
for t in range(n): Y[:, t] = np.sqrt(H) * z[:, t]; H = R[0] + R[1] * Y[:, t]**2 + R[2] * H
q = np.array([razon(epocas(y, uno)) for y in Y]); acusa = lambda A: round(100 * float(np.mean([levene(*np.array_split(y, 4)).pvalue < .05 for y in A])))
J["fija"] = {"razon_mitad": round(float(np.median(q)), 1), "razon_5_95": np.quantile(q, [.05, .95]).round(1).tolist(), "como_el_euro_o_mas": round(100 * float((q >= razon(epocas(x, uno))).mean())), "acusa_regla": acusa(Y), "acusa_parejos": acusa(z)}
# 5. El producto: ¿un reloj más lento?
b = np.log(lee("pbi_eeuu.csv", "pbi_real")) * 100; d = np.diff(b); a = 1959 + np.arange(1, len(b)) // 4; A, B = d[a <= 1983], d[(a >= 1984) & (a <= 2007)]
J["pbi"] = {"giro": [round(float(A.mean()), 2), round(float(B.mean()), 2)], "desvio": [round(float(A.std(ddof=1)), 2), round(float(B.std(ddof=1)), 2)], "varianzas": round(float(A.var(ddof=1) / B.var(ddof=1)), 1)}
# 6. Las pruebas clásicas: KPSS (el nivel) y Brown-Forsythe en cuatro tramos (la dispersión)
nivel = lambda y: round(float(kpss(y, regression="c", nlags="auto")[0]), 2); disp = lambda y: float(levene(*np.array_split(y, 4)).pvalue)
J["pruebas"] = {k: [nivel(y), round(disp(y), 6)] for k, y in (("nilo", lee("nilo.csv", "caudal")), ("pbi", b), ("pbi_pasos", d), ("euro_pasos", x), ("euro_reloj", x / np.sqrt(h)))}; J["kpss_limite"] = 0.463
Q.joinpath("cap04.json").write_text(json.dumps(J, indent=1, ensure_ascii=False))
for k, w in J.items(): print(k, json.dumps(w, ensure_ascii=False))
