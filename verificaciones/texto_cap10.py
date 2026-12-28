"""Comprueba que el capítulo 10 diga los números que calculó cap10.py."""
import json, math, re
from pathlib import Path
R = Path(__file__).resolve().parent; J = json.loads((R / "cap10.json").read_text())
T = re.sub(r"\s+", " ", (R.parent / "textos" / "10_donde_engana_el_dibujo.md").read_text())
def n(x, d=0): return f"{x:.{d}f}".replace(".", ",").replace("-", "−")
P, B, M, H, S = J["peso"], J["barrido"], J["manchas"], J["barajar"], J["buscar"]; d = P["dia_mayor"]
f = [f"19 de marzo de 2009: {n(d[1], 2)} veces un paso típico. Con una sonda de 0,5 son {P['giro_dia_mayor'][0]}° de giro. En el dibujo se ve igual que {P['giro_dia_mayor'][1]}° para el lado contrario",
    f"con sonda 0,5 es {n(P['tope'])}, y se llega con un golpe de {n(P['golpe_del_tope'], 1)} pasos", f"Uno de {n(P['vuelta_entera'], 1)} da la vuelta entera", f"pesa {d[2]} en la varianza y {d[3]} en la flecha",
    f"junta el {P['uno_por_ciento'][1]} % de la varianza y el {P['uno_por_ciento'][2]} % de lo que mide la flecha", f"Con sonda 0,5 las dos flechas miden {n(B['0.5']['moneda'], 2)}", f"{n(B['1.5']['moneda'], 2)} la moneda y {n(B['1.5']['campana'], 2)} la campana",
    f"Con sonda 1,5 mide {n(B['1.5']['euro'], 2)}", f"hubo {M['suben']} años de subida y {M['bajan']} de bajada", f"A los 11 años la apertura es {n(M['apertura']['11'][0], 1)} en las manchas y ronda los {n(M['apertura']['11'][1])} cuando", f"el {J['forma']['quietos'][0]} % de los días se mueve menos de medio paso típico, contra el {J['forma']['quietos'][1]} % de la campana, y {J['forma']['locos'][0]} días pasan los cuatro pasos",
    f"el largo más llamativo es {H['pi']['mas_llamativo']}: sólo {n(H['pi']['ese_largo'])} de cada 100", f"llegan a tanto {n(H['pi']['buscando'])} de cada 100", f"el azar te engaña {S['un_largo']} veces de cada 100. Eligiendo el mejor de diecinueve, {S['alguno_de_19']}.",
    f"en alguna es del {S['alguna_de_20_sueltas']} %", f"Pesa {P['sonda_mitad'][0]}: ahora da sólo media vuelta. En la varianza pesa {P['sonda_mitad'][1]}", f"El {S['alguno_de_19']} de cada 100 sale de 4000", f"menos que el {n(100 * (1 - .95**19))} que darían"]
mal = [x for x in f if x not in T]
if J["forma"]["locos"][1] >= .5: mal.append("la campana sí espera alguno")
if d[0] != "2009-03-19": mal.append("el día mayor es otro")
if B["0.5"]["moneda"] != B["0.5"]["campana"] or B["3.14"]["moneda"] != 1: mal.append("la moneda y la campana")
if M["diferencia_al_reves"] > 1e-9: mal.append("al revés no da lo mismo")
if any(H[k]["buscando"] > 0 for k in ("nilo", "pbi", "manchas")): mal.append("alguna barajada llega a tanto")
for x in mal: print("NO ESTÁ:", x)
print(f"{len(f) - len([x for x in mal if x in f])} de {len(f)} frases coinciden con lo calculado"); raise SystemExit(bool(mal))
