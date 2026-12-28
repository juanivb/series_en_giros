"""Comprueba que el capítulo 5 diga los números que calculó cap05.py."""
import json, re
from pathlib import Path
R = Path(__file__).resolve().parent; J = json.loads((R / "cap05.json").read_text())
T = re.sub(r"\s+", " ", (R.parent / "textos" / "05_ergodicidad.md").read_text())
def n(x, d): return f"{x:.{d}f}".replace(".", ",").replace("-", "−")
F, V, X, A, D = J["flechas"], J["vale_1000"], J["reales"], J["apuesta"], J["disfraz"]; N, P, M = J["empresas"]["nivel"], J["empresas"]["pasos"], J["empresas"]["promedio"]; k = J["empresas"]["nombres"]; mil = lambda x: f"{x:,}".replace(",", ".")
f = [f"la flecha de cada uno mide {n(F['uno'], 2)}. Si la regla es la misma, la de todos juntos también mide {n(F['todos_igual'], 2)}. Si cada uno tiene la suya, mide {n(F['todos_distintos'], 2)}", f"una apertura de {F['aperturas'][0]}. Entre personas hay otra, de {n(F['aperturas'][1], 2)}", f"**{n(F['aperturas'][2], 2)} = lo que cambia",
    f"1000 datos con memoria 0,9 informan lo mismo que {n(V['0.9'], 0)} datos sueltos. Con memoria 0,99, lo mismo que {n(V['0.99'], 1)}",
    f"| los decimales de π | {X['pi']['datos']} | ninguna | mil | {n(X['pi']['media'], 1)} ± {n(X['pi']['margen'], 1)} |", f"| el caudal del Nilo | {X['nilo']['datos']} años | {n(X['nilo']['memoria'], 2)} | {X['nilo']['vale']} | {n(X['nilo']['media'], 0)} ± {n(X['nilo']['margen'], 0)} |",
    f"| el desempleo de EE. UU. | {X['desempleo']['datos']} trimestres | {n(X['desempleo']['memoria'], 2)} | {X['desempleo']['vale']} | {n(X['desempleo']['media'], 1)} ± {n(X['desempleo']['margen'], 1)} |",
    f"General Motors invirtió unos {n(M['General Motors'], 0)} millones por año, en promedio; Diamond Match, {n(M['Diamond Match'], 0)}", f"de {n(min(N['largo_cada_una']), 2)} para arriba", f"van de {n(min(N['angulos']), 0)}° a {n(max(N['angulos']), 0)}°", f"el {n(N['entre'], 0)} % es diferencia entre empresas. Si repartiéramos los mismos números al azar, sería el {N['azar']} %",
    f"entre {n(min(P['angulos']), 0)}° y {n(max(P['angulos']), 0)}°, y la diferencia entre empresas es el {n(P['entre'], 1)} %, menos de lo que da el azar", f"American Steel tiene la flecha más corta, {n(P['largo_cada_una'][k.index('American Steel')], 2)}",
    f"el promedio de todas las historias posibles es de {mil(A['promedio'])} pesos. El jugador del medio tiene {round(100 * A['del_medio'])} centavos. Sólo el {A['ganan']} % termina", f"se pierde un {n(A['por_ronda'], 1)} % por ronda", f"de unos {A['promedio_de_200']} pesos",
    f"la flecha de cada uno mide {n(D['100'], 2)} en promedio, contra {n(F['todos_igual'], 2)} de la multitud", f"Con 1000 días baja a {n(D['1000'], 2)}"]
mal = [x for x in f if x not in T]
if min(P["largo_cada_una"]) != P["largo_cada_una"][k.index("American Steel")]: mal.append("American Steel no es la más corta")
if P["entre"] > P["azar"]: mal.append("en los pasos hay más diferencia que la del azar")
if A["mas_rico"] <= 50: mal.append("el más rico no tiene más de la mitad")
if not 900 < X["pi"]["vale"] < 1100: mal.append("π no vale por mil")
# Kelly en esta apuesta: p/pérdida − q/ganancia, con todo puesto = 1
if abs(.5 / .4 - .5 / .5 - .25) > 1e-12 or abs((1 + .25 * .5) * (1 - .25 * .4) - 1.0125) > 1e-12: mal.append("la cuenta de Kelly")
for x in mal: print("NO ESTÁ:", x)
print(f"{len(f) - len([x for x in mal if x in f])} de {len(f)} frases coinciden con lo calculado"); raise SystemExit(bool(mal))
