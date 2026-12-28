"""Comprueba que el capítulo 1 diga los números que calculó cap01.py."""
import json, math, re
from pathlib import Path
R = Path(__file__).resolve().parent; J = json.loads((R / "cap01.json").read_text())
T = re.sub(r"\s+", " ", (R.parent / "textos" / "01_una_serie_es_un_camino.md").read_text())
def n(x, d): return f"{x:.{d}f}".replace(".", ",").replace("-", "−")
L, G, V, S = J["largo"], J["giro_en_ppm"], J["vueltas"], J["seis_meses"]
def prom(g, k=13): a = [math.radians(g * ((i + .5) / k - .5)) for i in range(k)]; return math.hypot(sum(map(math.cos, a)), sum(map(math.sin, a))) / k
f = [f"en 43 años gira {n(V['0.02'], 1)} vueltas. Con 0,5 da {n(V['0.5'], 1)} vueltas", f"Sonda: 0,3, o sea {J['grados_por_unidad_0.3']} grados por unidad", f"el {S['suben']} % sube y el resto baja, y la flecha promedio mide {n(L['6'], 2)}",
    f"el {J['doce_meses_suben']} % sube, y casi todos en la misma medida. La flecha mide {n(L['12'], 2)}", f"se abre otra vez, hasta {n(L['18'], 2)}", f"su giro equivale a {n(G['12'], 1)} unidades", f"A los 24 meses equivale a {n(G['24'], 1)}, y a los 36, a {n(G['36'], 1)}: siempre {n(J['por_anio'], 1)} por año",
    f"Entre mayo y octubre baja {n(J['baja_de_mayo_a_octubre'], 1)} unidades", f"Faltaban {J['interpolados']} de los {J['meses']} meses", f"Con 180, {n(prom(180), 2)}. Con 360, {n(prom(360), 0)}"]
mal = [x for x in f if x not in T]
if J["primero"][0] != "1958-03": mal.append("la serie no empieza en marzo de 1958")
for x in mal: print("NO ESTÁ:", x)
print(f"{len(f) - len([x for x in mal if x in f])} de {len(f)} frases coinciden con lo calculado"); raise SystemExit(bool(mal))
