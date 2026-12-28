"""Comprueba que el capítulo 2 diga los números que calculó cap02.py."""
import json, math, re
from pathlib import Path
R = Path(__file__).resolve().parent; J = json.loads((R / "cap02.json").read_text())
T = re.sub(r"\s+", " ", (R.parent / "textos" / "02_ruido_blanco_y_paseo_al_azar.md").read_text())
def n(x, d): return f"{x:.{d}f}".replace(".", ",").replace("-", "−")
P, X, S, D, U, F = J["proporcion"], J["reales"], J["seguido"], J["distancia_tipica"], J["raiz_unitaria"], J["la_forma_se_borra"]
f = [f"el {J['adivinar_20_entre_6_y_14']} % de las veces se aciertan entre 6 y 14", f"cada tirada deja el {n(100 * J['queda_por_paso'], 1)} % de lo que había. Después de 20, la flecha mide {n(P['moneda']['a_20'], 2)}",
    f"a los 20 pasos la flecha mide {n(P['envion']['a_20'], 2)} en lugar de {n(P['envion']['parejo_20'], 2)}", f"a los 20 mide {n(P['rebote']['a_20'], 2)}", f"a los 20 pasos mide {n(P['rachas']['a_20'], 2)}",
    f"a las 10 semanas mide {n(X['euro']['z']['10'], 2)}, y sin memoria mediría {n(X['euro']['parejo']['10'], 2)}", f"A los 8 trimestres mide {n(X['pbi']['z']['8'], 2)}, y sin memoria mediría {n(X['pbi']['parejo']['8'], 2)}", f"a los 12 meses vuelve a {n(X['co2']['z']['12'], 2)}",
    f"el error típico de la apertura es {n(S['1x13']['apertura'][1], 2)}; midiendo todos los días, {n(S['1x364']['apertura'][1], 2)}", f"El error de la tendencia es {n(S['1x13']['tendencia'], 2)} en los dos casos", f"con 16, el error baja a {n(S['16x364']['tendencia'], 2)}", f"Con 500 años, {U['500x1']} de cada 100",
    f"deja la flecha en {n(F['1'], 3)}", f"queda en {n(F['4'], 3)}; con 16, en {n(F['16'], 3)}; con 364, en {n(F['364'], 3)}. La campana de siempre da {n(J['campana'], 3)}", f"el {J['racha_de_6']} % de las veces hay una racha de seis iguales o más", f"en {J['90_del_mismo_lado']} de cada 100 tandas",
    f"pasa el límite sólo el {J['memoria_chica_vista']} % de las veces", f"Con {n(math.pi / 2, 2)}, que es un cuarto de vuelta", f"miden 0,3 o {n(math.sqrt(2 - .09), 2)}"]
for k, r in (("pi", "los decimales de π"), ("euro", "el euro"), ("pbi", "el producto de EE. UU."), ("co2", "el dióxido de carbono")):
    x = X[k]; p = x["p"]; f.append(f"| {r} | {n(x['correlacion'], 2)} | {n(x['limite'], 2)} | {'menos de 0,0001' if p < 5e-5 else n(p, 4 if p < .001 else 2)} | {'sí' if p < .05 else 'no se ve'} |")
mal = [x for x in f if x not in T]
if S["1x13"]["tendencia"] != S["1x364"]["tendencia"]: mal.append("la tendencia no da igual con 13 y con 364 mediciones")
if any(abs(U[k] / 100 - 1 / 7) > .015 for k in ("100x1", "100x12")): mal.append("la prueba no descarta una de cada siete veces")
if X["pi"]["afuera"] or X["euro"]["afuera"]: mal.append("π o el euro salen de la franja")
if abs(D["25"] - 5) > .15 or abs(D["100"] - 10) > .15: mal.append("distancia típica distinta de 5 y 10")
if P["rachas"]["correlacion"] or P["moneda"]["correlacion"]: mal.append("la correlación de las rachas o de la moneda no es cero")
for x in mal: print("NO ESTÁ:", x)
print(f"{len(f) - len([x for x in mal if x in f])} de {len(f)} frases coinciden con lo calculado"); raise SystemExit(bool(mal))
