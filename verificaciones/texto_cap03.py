"""Comprueba que el capítulo 3 diga los números que calculó cap03.py. Cada frase se arma con el valor calculado y tiene que estar en el texto."""
import json, math, re
from pathlib import Path
R = Path(__file__).resolve().parent
J = json.loads((R / "cap03.json").read_text())
T = re.sub(r"\s+", " ", (R.parent / "textos" / "03_memoria_y_raiz_unitaria.md").read_text())
def n(x, d): return f"{x:.{d}f}".replace(".", ",").replace("-", "−")
L, S, M, DF, NI, N9, P = J["largo_s02"], J["largo_estable_s1"], J["mitad"], J["df"], J["nilo"], J["nilo_desde_1899"], J["pbi"]
frases = []
for f in ("0.5", "0.8", "0.9", "0.95", "0.99"):
    v = J["vida_media"][f]; v = n(v, 0 if v == int(v) else 1)
    frases.append(f"| {f.replace('.', ',')} | {n(J['queda_a_10'][f], 1)} % | {v} paso{'' if v == '1' else 's'} |")
frases += [f"cada paso le saca un {n(100 * (1 - J['proporcion_por_paso_s02']), 0)} %",
    f"a los 10 pasos mide {n(L['1|10'], 2)}; a los 40, {n(L['1|40'], 2)}; a los 120, {n(L['1|120'], 2)}", f"llega a {n(L['0.8|120'], 2)} en unos pocos pasos",
    f"Para 0,8 eso da {n(1 / (1 - .64), 1)}", f"alrededor de {n(S['120'], 2)}", f"nunca baja mucho de {n(J['piso_120'], 2)}", f"al alejarse {n(J['vuelta_entera_s02'], 0)} unidades",
    f"se separan en {M['0.8']} pasos. Con 0,95 hacen falta {M['0.95']}; con 0,98, {M['0.98']}; con 0,99, {M['0.99']}",
    f"el {n(DF['100']['0.95'], 0)} % de las veces; con 250 datos, el {n(DF['250']['0.95'], 0)} %; con 500, el {n(DF['500']['0.95'], 0)} %",
    f"En uno de 8 años, {n(NI['8']['apertura'] / NI['1']['apertura'], 1)}. En uno de 16, {n(NI['16']['apertura'] / NI['1']['apertura'], 1)}",
    f"la apertura a los 20 años es {n(NI['20']['apertura'], 1)}; desde 1899, es {n(N9['20']['apertura'], 1)}",
    f"un promedio de {J['nilo_medias'][0]} a uno de {J['nilo_medias'][1]}", f"crece en promedio {n(J['pbi_paso']['media'], 2)} % por trimestre",
    f"a los 8 trimestres la apertura es {n(P['8']['apertura'] / P['1']['apertura'], 1)}",
    f"la estable se abrió {n((1 - .95**20) / (1 - .95**2), 1)} y el paseo, 10", f"se quedó en {n((1 - .95**240) / (1 - .95**2), 1)} y el paseo llegó a 120",
    f"6,28 / (0,2 × 60) = {n(2 * math.pi / 12, 2)}", f"Quedan {n(100 * .9**10, 1)}",
    f"las áreas son 1; {n(.8**2, 2)}; {n(.8**4, 2)}; {n(.8**6, 2)}", f"el total no pasa de {n(1 / (1 - .64), 1)}", f"= {n(1 / (1 - .25), 2)}. Con tres golpes ya va por {n(1 + .25 + .0625, 2)}"]
for k in ("adf_nilo", "adf_pbi", "adf_pasos_pbi"): frases.append(f"| {n(J[k]['estadistico'], 2)} | {n(J[k]['critico5'], 2)} |")
mal = [f for f in frases if f not in T]
U = json.loads((R / "cap02.json").read_text())["raiz_unitaria"]  # la prueba con datos anuales y mensuales
if "una de cada siete veces, sean datos anuales o mensuales" not in T or any(abs(U[k] / 100 - 1 / 7) > .015 for k in ("100x1", "100x12")): mal.append("la prueba no descarta una de cada siete veces")
for f in mal: print("NO ESTÁ:", f)
print(f"{len(frases) - len(mal)} de {len(frases)} frases coinciden con lo calculado")
raise SystemExit(bool(mal))
