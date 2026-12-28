"""Comprueba que el capítulo 8 diga los números que calculó cap08.py."""
import json, math, re
from pathlib import Path
R = Path(__file__).resolve().parent; J = json.loads((R / "cap08.json").read_text())
T = re.sub(r"\s+", " ", (R.parent / "textos" / "08_dos_series_y_cointegracion.md").read_text())
def n(x, d): return f"{x:.{d}f}".replace(".", ",").replace("-", "−")
A, S, E, H, F, V, C, P = J["apertura"]["recta"], J["sueltos"], J["eg"], J["hasta_1981"], J["completa"], J["ventanas"]["hasta_1981"], J["cortes"], J["parte_gastada"]
antes = {k: v for k, v in C.items() if int(k[:4]) < 1987}; desde = {k: v for k, v in C.items() if int(k[:4]) >= 1988}
largo = lambda g: math.exp(-.02 * apertura(g))
def apertura(g):
    c, s = math.cos(math.radians(g)), math.sin(math.radians(g)); t = 0
    for h in range(120): b = 1 - .8**h; t += (c + s * b) ** 2 + (s * .8**h) ** 2
    return t
f = [f"la apertura es {n(A['135']['10'], 1)} a los diez pasos y {n(A['135']['40'], 1)} a los cuarenta y a los ciento veinte", f"el {S['100'][0]} % tiene una correlación de más de 0,5", f"dice que sí en el {S['100'][1]} % de los casos",
    f"con 400 pasos dice que sí en el {S['400'][1]} %", f"en vez de {n(H['critico_resta_simple'], 1)}, el valor crítico está cerca de {n(H['critico'], 1)}",
    f"el consumo se abre {n(V['consumo']['16'], 1)} veces lo de uno; lo que lo separa del ingreso, {n(V['separacion']['16'], 1)}", f"da {n(H['eg'], 2)} y el valor crítico es {n(H['critico'], 2)}", f"La prueba da {n(F['eg'], 2)} y ya no descarta nada",
    f"Probamos {len(C)} cortes, desde fines de 1975. De los {len(antes)} que caen antes de 1987, {sum(antes.values())} dan atadas", f"del {n(P['1981T2'], 0)} % en 1981 al {n(P['2009T3'], 0)} % en 2009",
    f"por cada 1 % de ingreso, {n(H['pendiente'], 2)} % de consumo", f"la prueba da {n(H['adf_resta_simple'], 2)} y no alcanza", f"se corrige en {n(J['media_vida_correa_0.2'], 1)} pasos", f"Unos {n(J['media_vida_correa_0.1'], 1)} pasos",
    f"corrige el 30 % de la distancia, la prueba lo reconoce el {E['100']['0.3']} % de las veces. Con el 20 %, el {E['100']['0.2']} %. Con el 10 %, el {E['100']['0.1']} %, y con el 5 %, el {E['100']['0.05']} %", f"Con 250 datos, el 10 % ya se reconoce el {E['250']['0.1']} % de las veces",
    f"A 135 mide {n(largo(135), 2)}"]
mal = [x for x in f if x not in T]
if any(desde.values()): mal.append("hay cortes desde 1988 que sí dan atadas")
if J["pasos_sueltos_corr_mayor_0.5"] > 0: mal.append("alguna pareja de pasos supera 0,5")
print("largos a 125 y 145 grados:", n(largo(125), 2), n(largo(145), 2))
for x in mal: print("NO ESTÁ:", x)
print(f"{len(f) - len([x for x in mal if x in f])} de {len(f)} frases coinciden con lo calculado"); raise SystemExit(bool(mal))
