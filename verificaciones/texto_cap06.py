"""Comprueba que el capítulo 6 diga los números que calculó cap06.py."""
import json, math, re
from pathlib import Path
R = Path(__file__).resolve().parent; J = json.loads((R / "cap06.json").read_text())
T = re.sub(r"\s+", " ", (R.parent / "textos" / "06_volatilidad.md").read_text())
def n(x, d): return f"{x:.{d}f}".replace(".", ",").replace("-", "−")
E, G, V, P, X, M = J["euro"], J["regla"], J["ventana"], J["pbi"], J["pruebas"], J["mitad"]
p = lambda x: "menos de 0,0001" if x < 5e-5 else n(x, 2)
f = [f"Desde 1999 hay {E['dias']}, y el típico es de {n(E['paso_tipico'], 2)} % por día", f"la volatilidad llegó a {n(E['mas_agitado'][1], 1)} veces la típica. El más tranquilo, junio de 2014, con {n(E['mas_calmo'][1], 2)}",
    f"| veinte días calmos | {n(E['calma']['grandes'], 1)} % de las veces | {E['calma']['suben']} % |", f"| veinte días agitados | {n(E['agitado']['grandes'], 1)} % de las veces | {E['agitado']['suben']} % |",
    f"En los pasos, {E['pasos_fuera_60']} de las 60 pasan el límite", f"En los tamaños pasan **las {E['tamanos_fuera_60']}**", f"a los 100 días queda {n(E['tamanos']['100'], 2)}",
    f"| los decimales de π | {p(X['pi']['pasos'])} | {p(X['pi']['tamanos'])} |", f"| el euro, por día | {p(X['euro']['pasos'])} | {p(X['euro']['tamanos'])} |", f"| el euro, dividido por su volatilidad | {p(X['euro_dividido']['pasos'])} | {p(X['euro_dividido']['tamanos'])} |",
    f"De las 60 correlaciones pasan el límite {G['fuera_60_despues']}, cuando", f"hay {G['tres_o_mas'][0]} que se mueven más de tres pasos típicos; después quedan {G['tres_o_mas'][1]}, y con la campana serían {G['tres_o_mas'][2]}", f"una memoria de {n(G['memoria'], 3)}, o sea que tardaría {G['mitad_en_dias']} días hábiles", f"α = {n(G['hoy'], 3)} y β = {n(G['antes'], 3)}",
    f"el desvío es de {n(P['antes'][1], 2)} % por trimestre; desde 1984 hasta 2007, de {n(P['despues'][1], 2)} %", f"da {n(X['pbi']['tamanos'], 3)}. Pero si la hacés por separado en cada época, da {n(X['pbi_antes']['tamanos'], 2)} y {n(X['pbi_despues']['tamanos'], 2)}",
    f"Con 0,8, la mitad de lo que dejó un golpe se olvida en {n(M['0.8'], 1)} días; con 0,95, en {n(M['0.95'], 1)}; con 0,99, en {n(M['0.99'], 0)}", f"la época movida da más de {n(V['epoca']['flecha'], 1)} y el día loco más de {n(V['loco']['flecha'], 1)}; la mediana de los tamaños da {n(V['epoca']['mediana'], 1)} y {n(V['loco']['mediana'], 1)}",
    f"entre {n(J['loco_segun_donde_cae'][0], 1)} y {n(J['loco_segun_donde_cae'][1], 1)}", f"unos {n(math.sqrt(math.pi / 80), 1)}. Con esta sonda, eso equivale a una volatilidad de {n(math.sqrt(-2 * math.log(math.sqrt(math.pi / 80))) / .5, 1)}", f"Un golpe de {n(2 * math.pi / .5, 1)} pasos", f"un paso normal gira {round(math.degrees(.5))} grados", f"veinte veces: el {round(100 * .9**20)} %"]
mal = [x for x in f if x not in T]
if E["mas_agitado"][0][:7] != "2008-12" or E["mas_calmo"][0][:7] != "2014-06": mal.append("fechas del más agitado y del más calmo")
if abs(E["tamanos"]["200"]) > E["limite"]: mal.append("a los 200 días todavía queda algo")
if not 9.5 < E["agitado"]["grandes"] / E["calma"]["grandes"] < 10.5: mal.append("no son diez veces más días grandes")
for x in mal: print("NO ESTÁ:", x)
print(f"{len(f) - len([x for x in mal if x in f])} de {len(f)} frases coinciden con lo calculado"); raise SystemExit(bool(mal))
