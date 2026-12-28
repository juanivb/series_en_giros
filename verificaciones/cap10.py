"""Los números del capítulo 10. Escribe cap10.json."""
import csv, json, math
from pathlib import Path
import numpy as np
Q = Path(__file__).resolve().parent; DA = Q.parent / "datos"; J = {}; g = np.random.default_rng(10102026)
lee = lambda a, c: np.array([float(f[c]) for f in csv.DictReader(open(DA / a))]); largo = lambda v, s: float(abs(np.exp(1j * s * v).mean()))
def ab(y, N, s): c = np.r_[0, np.cumsum(y)]; return -2 * math.log(largo(c[N:] - c[:-N], s)) / s**2
# 1. Cuánto pesa un golpe: al cuadrado en la varianza; 2(1 − cos(s·x))/s² en la flecha
S = .5; f = list(csv.DictReader(open(DA / "euro_diario.csv"))); e = 100 * np.diff(np.log([float(a["dolares_por_euro"]) for a in f])); x = e / e.std(); n = len(x); peso = lambda v: 2 * (1 - np.cos(S * v)) / S**2
o = np.argsort(-abs(x)); k = n // 100; J["peso"] = {"tope": 4 / S**2, "golpe_del_tope": round(math.pi / S, 1), "vuelta_entera": round(2 * math.pi / S, 1), "dia_mayor": [f[int(o[0]) + 1]["dia"], round(float(abs(x[o[0]])), 2), round(float(x[o[0]]**2)), round(float(peso(x[o[0]])))], "giro_dia_mayor": [round(math.degrees(S * abs(x[o[0]]))), round(360 - math.degrees(S * abs(x[o[0]])))], "sonda_mitad": [round(2 * (1 - math.cos(.25 * 12.6)) / .25**2), round(12.6**2)], "uno_por_ciento": [k, round(100 * float((x[o[:k]]**2).sum() / (x**2).sum())), round(100 * float(peso(x[o[:k]]).sum() / peso(x).sum()))]}
# 2. El mismo abanico con distintas sondas
J["barrido"] = {str(s): {"campana": round(math.exp(-s * s / 2), 2), "moneda": round(abs(math.cos(s)), 2), "euro": round(largo(x, s), 2)} for s in (.5, 1.5, 3.14)}
J["forma"] = {"quietos": [round(100 * float((abs(x) < .5).mean())), round(100 * math.erf(.5 / 2**.5))], "locos": [int((abs(x) > 4).sum()), round(n * math.erfc(4 / 2**.5), 2)]}
# 3. Las manchas del Sol: como fueron, al revés y mezcladas
m = lee("manchas.csv", "manchas"); d = np.diff(m); u = d.std(); y = d / u; r = -y[::-1]; L = range(1, 23)
J["manchas"] = {"suben": int((d > 0).sum()), "bajan": int((d < 0).sum()), "diferencia_al_reves": max(abs(ab(y, N, s) - ab(r, N, s)) for N in L for s in (.2, .4, .8)), "apertura": {N: [round(ab(y, N, .4), 1), round(float(np.median([ab(g.permutation(y), N, .4) for _ in range(500)])), 1)] for N in (1, 5, 11)}}
# 4. Barajar: cuánto se aparta cada largo de un paseo al azar, contra las barajadas
LS = range(2, 21); norma = lambda y: (y - y.mean()) / y.std()
def aparte(y, s=.3): y = norma(y); a = ab(y, 1, s); return np.array([math.log(ab(y, N, s) / N / a) for N in LS])
SER = {"pi": np.array([int(c) for c in json.loads((DA / "azar.json").read_text())["pi"]]) - 4.5, "nilo": np.diff(lee("nilo.csv", "caudal")), "pbi": 100 * np.diff(np.log(lee("pbi_eeuu.csv", "pbi_real"))), "manchas": d}; J["barajar"] = {}
for q, y in SER.items():
    T, B = aparte(y), np.array([aparte(g.permutation(y)) for _ in range(500)]); mu, sd = B.mean(0), B.std(0); t, tb = abs((T - mu) / sd), abs((B - mu) / sd); i = int(t.argmax())
    J["barajar"][q] = {"mas_llamativo": LS[i], "ese_largo": round(100 * float((tb[:, i] >= t[i]).mean()), 1), "buscando": round(100 * float((tb.max(1) >= t.max()).mean()), 1), "tres_pasos": round(100 * float((tb[:, 1] >= t[1]).mean()), 1)}
# 5. Buscar el largo más llamativo en series donde no hay nada
R = np.array([aparte(g.normal(size=300)) for _ in range(4000)]); t = abs((R - R.mean(0)) / R.std(0)); c = np.quantile(t, .95, axis=0)
J["buscar"] = {"un_largo": 5, "alguno_de_19": round(100 * float((t > c).any(1).mean())), "alguna_de_20_sueltas": round(100 * (1 - .95**20))}
Q.joinpath("cap10.json").write_text(json.dumps(J, indent=1, ensure_ascii=False))
for k, w in J.items(): print(k, json.dumps(w, ensure_ascii=False))
