"""Comprueba que el capítulo 7 diga los números que calculó cap07.py."""
import csv, json, math, re
from pathlib import Path
R = Path(__file__).resolve().parent; J = json.loads((R / "cap07.json").read_text()); D = R.parent / "datos"
T = re.sub(r"\s+", " ", (R.parent / "textos" / "07_antes_y_despues.md").read_text())
def n(x, d): return f"{x:.{d}f}".replace(".", ",").replace("-", "−")
B, C, P, M, G = J["libro"], J["pares"]["consumo_pbi"], J["pares"]["pbi_desempleo"], J["manchas"], J["comparacion"]
lenta = lambda p: .5 * sum((8 - h) * p ** h * math.sqrt(1 - p * p) for h in range(1, 8))
f = [f"terminan a {n(B['90'], 0)} grados uno del otro", f"Con dos giros de 20 grados, la diferencia es de {n(B['20'], 1)}. Con dos de 10, de {n(B['10'], 1)}", f"Con 45 terminan a {n(B['45'], 1)}",
    f"la altura es de {n(J['esfera']['1']['altura'], 2)} para un lado", f"el área es {n(lenta(.7), 1)} en tramos de 8 pasos", f"Pasa de {n(lenta(.7), 1)} a {n(lenta(.9), 1)} en tramos de 8",
    f"el área es {n(P['tal_cual']['area_8'], 2)} y el azar rara vez pasa de {n(P['tal_cual']['banda_8'], 2)}", f"queda en {n(P['limpias']['area_8'], 2)} y el azar llega hasta {n(P['limpias']['banda_8'], 2)}",
    f"Tal cual da {n(C['tal_cual']['area_8'], 2)}. Sin la memoria de cada una da {n(C['limpias']['area_8'], 2)}, y el azar llega hasta {n(C['limpias']['banda_8'], 2)}", f"en los {C['limpias']['ventanas_afuera']} largos de tramo que probamos",
    f"{n(M['sube'], 1)} años contra {n(M['baja'], 1)}", f"en {M['suben_mas_rapido']} de los {M['ciclos']} ciclos", f"llegó a los {n(M['diferencia'], 1)} años de las manchas"]
f += [f"| {t} | {G[k]['area']} | {G[k]['granger']} |" for t, k in (("0,1", "0.1"), ("0,2", "0.2"), ("0,3", "0.3"), ("0,3 para cada lado", "ida_y_vuelta"))]
mal = [x for x in f if x not in T]
def pide(ok, que):
    if not ok: mal.append(que)
pide(M["copias_max"] < M["diferencia"], "alguna copia llega a la diferencia de las manchas"); pide(P["limpias"]["ventanas_afuera"] == 0, "PBI y desempleo, limpias, salen de la franja en alguna ventana")
pide(C["granger_ida"] < .01 and C["granger_vuelta"] > .05, "Granger: consumo y PBI"); pide(max(P["granger_ida"], P["granger_vuelta"]) < .01, "Granger: PBI y desempleo")
pide(all(G[k]["granger"] > G[k]["area"] for k in G), "Granger no gana en todo")
c = [float(a["consumo_real"]) for a in csv.DictReader(open(D / "consumo_ingreso.csv"))]; y = [float(a["pbi_real"]) for a in csv.DictReader(open(D / "pbi_eeuu.csv"))]; q = sum(a / b for a, b in zip(c, y)) / len(c)
print("consumo sobre PBI, promedio:", n(q, 2)); pide(abs(q - 2 / 3) < .03, "el consumo no es dos tercios del PBI")
for x in mal: print("NO ESTÁ:", x)
print(f"{len(f) - len([x for x in mal if x in f])} de {len(f)} frases coinciden con lo calculado"); raise SystemExit(bool(mal))
