"""Comprueba que el capítulo 9 diga los números que calcularon cap09.py y cap09_robustas.py."""
import json, re
from pathlib import Path
R = Path(__file__).resolve().parent
J = json.loads((R / "cap09.json").read_text()); E = json.loads((R / "cap09_robustas_primera.json").read_text()); E2 = json.loads((R / "cap09_robustas.json").read_text())
D = json.loads((R.parent / "datos" / "respuestas_eeuu.json").read_text())
T = re.sub(r"\s+", " ", (R.parent / "textos" / "09_golpes_y_respuestas.md").read_text())
def n(x, d): return f"{x + 0:.{d}f}".replace(".", ",")
N, P, A, U, S = J["respuesta_nafta"], J["parte_nafta"], J["atadas"], J["eeuu"], J["eeuu_parte_del_golpe_consumo"]
pc, pp, cc = U["producto"]["golpe_consumo"], U["producto"]["golpe_producto"], U["consumo"]["golpe_consumo"]; t = J["tandas_enormes"]
f = [f"Al día siguiente giró {n(N['1'], 2)} por unidad; a los tres días, {n(N['3'], 2)}, que es el máximo; a los ocho, {n(N['8'], 2)}",
    f"A dos días explica el {n(P['2'], 0)} %; a ocho, el {n(P['8'], 0)} %; a la larga, el {n(P['400'], 0)} %",
    f"fue de {n(t['varianza_p5_p95'][0], 0)} % a {n(t['varianza_p5_p95'][1], 0)} %", f"entre {n(t['flecha_p5_p95'][0], 0)} % y {n(t['flecha_p5_p95'][1], 0)} %, alrededor del valor exacto, {n(J['parte_nafta_enormes_8'], 0)} %",
    f"sube {n(pc['0'][0], 2)} % ese trimestre, llega a {n(pc['8'][0], 2)} % a los dos años y sigue en {n(pc['24'][0], 2)} % a los seis", f"sube {n(pp['0'][0], 2)} % ese trimestre y a los dos años no queda casi nada: {n(pp['8'][0], 2)} %",
    f"explica el {S['producto']['1'][0]} % a un trimestre, el {S['producto']['4'][0]} % a un año y el {S['producto']['25'][0]} % a unos seis años (con un margen de {S['producto']['25'][1]} % a {S['producto']['25'][2]} %)",
    f"queda {n(D['modelo'][24][1][0], 2)} y la proyección local, {n(D['proyeccion'][24][1][0], 2)}", f"{n(cc['24'][0], 2)} % en el consumo y {n(pc['24'][0], 2)} % en el producto",
    f"termina en {n(A['destino_golpe_A'][0], 2)} para los dos precios y el de B, en {n(A['destino_golpe_B'][0], 2)}", f"cuarenta pasos van por {n(A['parte_de_A_en_A']['40'], 0)} % y {n(A['parte_de_A_en_B']['40'], 0)} %. A la larga explica lo mismo en los dos, el {n(A['parte_de_A_en_A']['4000'], 0)} %",
    f"{n(A['apertura_A']['10'], 1)} a los diez pasos, {n(A['apertura_A']['20'], 1)} a los veinte, {n(A['apertura_A']['40'], 1)} a los cuarenta. La diferencia se frena en {n(A['apertura_diferencia']['40'], 1)}",
    f"ella explica el {n(J['identificacion_12']['lo comun es de la nafta'], 0)} % del pan a doce días. Si se le atribuye al pan, el {n(J['identificacion_12']['lo comun es del pan'], 0)} %",
    f"queda {n(J['respuesta_pan']['2'], 2)} de un golpe del pan y ya llegó {n(N['2'], 2)}", f"con {J['rezagos_aic']} rezagos (criterio de Akaike)"]
s = [v[2] for v in J["eeuu_sensibilidad_24"].values()]; f.append(f"entre el {min(s)} % y el {max(s)} % del producto a 25 trimestres")
for g, nom in (("normal", "parejos"), ("t3", "algo pesados (t de 3 grados)"), ("cauchy", "enormes (Cauchy)"), ("contaminado", "uno de cada veinte, diez veces mayor"), ("asimetrico", "para un solo lado")):
    e = E["error"][g]; f.append(f"| {nom} | " + " | ".join(n(e[k][-1], 3) for k in ("minimos_cuadrados", "medianas", "huber", "flecha")) + " |")
q = [v[1] for v in E["flecha_sobre_mejor_rival"].values()]; f.append(f"entre {n(100 * (1 - min(q)), 0)} % mejor y {n(100 * (max(q) - 1), 0)} % peor")
mal = [x for x in f if x not in T]
if not (E["veredicto"] == E2["veredicto"] == "empate"): mal.append("el veredicto ya no es empate")
for x in mal: print("NO ESTÁ:", x)
print(f"{len(f) - len(mal)} de {len(f)} frases coinciden con lo calculado"); raise SystemExit(bool(mal))
