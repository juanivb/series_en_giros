"""Comprueba que el capítulo 4 diga los números que calculó cap04.py."""
import json, re
from pathlib import Path
R = Path(__file__).resolve().parent; J = json.loads((R / "cap04.json").read_text())
T = re.sub(r"\s+", " ", (R.parent / "textos" / "04_estacionariedad_y_relojes.md").read_text())
def n(x, d): return f"{x:.{d}f}".replace(".", ",").replace("-", "−")
U, F, P, X, C, G = J["euro"], J["fija"], J["pbi"], J["pruebas"], J["co2"], J["co2_decadas"]; a = lambda k: U[k]["aperturas"]
p = lambda x: "menos de 0,0001: cambia" if x < 5e-5 else n(x, 2) + (": en el borde" if .04 < x < .06 else ": no se ve" if x > .05 else ": cambia"); k = lambda x: n(x, 2) + (": cambia" if x > J["kpss_limite"] else ": no se ve")
f = [f"entran {n(34 / 6, 1)} veces más páginas", f"A los 10 pasos la apertura es {n(J['memoria']['0']['10'], 0)} en una mitad y {n(J['memoria']['0.6']['10'], 1)} en la otra", f"{30 * 6} de las {30 * 40}",
    f"De julio a agosto el aire pierde {n(-C['1'][6], 2)} unidades; de noviembre a diciembre gana {n(C['1'][10], 2)}", f"gana entre {n(min(C['12']), 2)} y {n(max(C['12']), 2)}",
    f"Hasta 1969 el aire ganaba {n(G['1958'], 2)} por año; en los setenta, {n(G['1970'], 2)}; en los ochenta, {n(G['1980'], 2)}; desde 1990, {n(G['1990'], 2)}",
    f"en diciembre de 2008, vale por {n(U['reloj_min_max'][1], 1)}; el más calmo, por {n(U['reloj_min_max'][0], 2)}", f"siete épocas de {U['dias_por_epoca']} días hábiles",
    f"la apertura va de {n(min(a('dias')), 2)} a {n(max(a('dias')), 2)}: entre la época más cerrada y la más abierta hay {n(U['dias']['razon'], 1)} veces", f"la apertura va de {n(min(a('volatilidad')), 2)} a {n(max(a('volatilidad')), 2)}, o sea {n(U['volatilidad']['razon'], 1)} veces",
    f"da {n(U['azar']['razon_mitad'], 2)} la mitad de las veces y puede llegar a {n(U['azar']['razon_95'], 2)}", f"La diferencia entre épocas queda en {n(U['primera_mitad']['razon'], 2)}: está en el borde", f"el {n(U['azar']['razon_95'], 2)} es el valor",
    f"su varianza es {n(P['varianzas'], 1)} veces menor", f"de crecer {n(P['giro'][0], 2)} % por trimestre a {n(P['giro'][1], 2)} %", f"hubo más de {n(F['razon_mitad'], 1)} veces", f"El {F['como_el_euro_o_mas']} % de las veces", f"el {F['acusa_regla']} % de las veces. Con golpes parejos se equivoca el {F['acusa_parejos']} %",
    f"| el Nilo | {k(X['nilo'][0])} | {p(X['nilo'][1])} |", f"| los pasos del producto | {k(X['pbi_pasos'][0])} | {p(X['pbi_pasos'][1])} |", f"| los pasos del euro, por día | {k(X['euro_pasos'][0])} | {p(X['euro_pasos'][1])} |", f"| los del euro, divididos por su volatilidad | {k(X['euro_reloj'][0])} | {p(X['euro_reloj'][1])} |"]
mal = [x for x in f if x not in T]
if U["reloj_min_max"][2] != "2008-12" or U["mitad_en"] != "2012-11": mal.append("fechas del día más agitado y de la mitad")
if C["1"][6] != min(C["1"]) or C["1"][10] != max(C["1"]): mal.append("los meses que más bajan y más suben")
if U["volatilidad"]["razon"] > U["azar"]["razon_95"] or U["primera_mitad"]["razon"] > U["azar"]["razon_95"]: mal.append("queda más diferencia que la del azar")
for x in mal: print("NO ESTÁ:", x)
print(f"{len(f) - len([x for x in mal if x in f])} de {len(f)} frases coinciden con lo calculado"); raise SystemExit(bool(mal))
