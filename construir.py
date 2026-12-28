"""Arma el sitio en docs/ a partir de textos/, sitio/ y datos/. Correr: python3 construir.py
Necesita mistune (para pasar de Markdown a HTML). El sitio no pide nada de afuera: abre con doble clic, sin internet."""
import csv, html, json, re, shutil
from pathlib import Path
import mistune

R = Path(__file__).resolve().parent; D = R / "docs"
IND = json.loads((R / "indice.json").read_text())
md = mistune.create_markdown(escape=False, plugins=["table"])

def pagina(titulo, cuerpo, scripts=(), clase=""):
    js = "".join(f'<script src="js/{s}"></script>\n' for s in scripts)
    return f"""<!doctype html>
<html lang="es-AR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>{html.escape(titulo)}</title><link rel="stylesheet" href="estilo.css"></head>
<body class="{clase}">
{cuerpo}
{js}</body></html>
"""

def capitulo(c, previo, siguiente):
    cuerpo = md((R / "textos" / f"{c['archivo']}.md").read_text())
    cuerpo = re.sub(r"(?<=\d) %", "\u202f%", cuerpo)  # que el % no quede solo en otro renglón
    cuerpo = cuerpo.replace("<table>", '<div class="tabla"><table>').replace("</table>", "</table></div>")
    def paso(x, rot):
        if not x: return "<span></span>"
        t = f"{x['n']}. {html.escape(x['titulo'])}"
        return f'<a href="{x["archivo"]}.html">{rot} {t}</a>' if x["archivo"] else f'<span class="falta">{rot} {t} (en preparación)</span>'
    return pagina(f"{c['titulo']} · {IND['titulo']}", f"""<header class="barra"><a href="index.html">{html.escape(IND['titulo'])}</a></header>
<main><p class="numero">Capítulo {c['n']}</p><h1>{html.escape(c['titulo'])}</h1>
{cuerpo}
<nav class="pasos" aria-label="Capítulos vecinos">{paso(previo, "Antes:")}{paso(siguiente, "Después:")}</nav></main>""", c.get("scripts", []))

def portada():
    filas = []
    for c in IND["capitulos"]:
        t = html.escape(c["titulo"]); v = html.escape(c["ve"])
        filas.append(f'<li><span class="n">{c["n"]}</span><div>' + (f'<a href="{c["archivo"]}.html">{t}</a>' if c["archivo"] else f'<span class="falta">{t}</span>')
                     + f'<p>{v}{"" if c["archivo"] else " <em>En preparación.</em>"}</p></div></li>')
    return pagina(IND["titulo"], f"""<main class="portada"><h1>{html.escape(IND['titulo'])}</h1><p class="bajada">{html.escape(IND['bajada'])}</p>
<div class="figura" data-figura="portada"></div>
<p>Los conceptos fundamentales de las series de tiempo se suelen enseñar por separado, cada uno con su fórmula y su prueba. Este libro los dibuja todos con el mismo objeto: una flecha
que gira con cada paso de la serie.</p>
<p>Cada capítulo empieza por algo que pasa en el mundo, sigue por el dibujo y pone al lado la definición de siempre. El dibujo es para entender. No mide mejor que las herramientas
clásicas, y cada capítulo dice dónde engaña.</p>
<h2>Capítulos</h2><ol class="indice">{''.join(filas)}</ol></main>""", ["nucleo.js", "dibujo.js", "portada.js"])

(D / "js").mkdir(parents=True, exist_ok=True)
for f in (R / "sitio" / "js").glob("*.js"): shutil.copy(f, D / "js" / f.name)
shutil.copy(R / "sitio" / "estilo.css", D / "estilo.css")
nilo = [(int(a["anio"]), int(a["caudal"])) for a in csv.DictReader(open(R / "datos" / "nilo.csv"))]
pbi = [float(a["pbi_real"]) for a in csv.DictReader(open(R / "datos" / "pbi_eeuu.csv"))]
ci = list(csv.DictReader(open(R / "datos" / "consumo_ingreso.csv"))); em = list(csv.DictReader(open(R / "datos" / "empresas.csv")))
(D / "js" / "datos.js").write_text("// Generado por construir.py desde datos/\nwindow.Datos = " + json.dumps(
    {"nilo": {"desde": nilo[0][0], "x": [v for _, v in nilo]}, "pbi": {"desde": 1959, "x": pbi}, "consumo": {"desde": 1959, "c": [float(a["consumo_real"]) for a in ci], "y": [float(a["ingreso_disponible_real"]) for a in ci], "corte": 90}, "co2": {"desde": 1958 + 2 / 12, "x": [float(a["co2"]) for a in csv.DictReader(open(R / "datos" / "co2.csv"))]}, "manchas": {"desde": 1700, "x": [float(a["manchas"]) for a in csv.DictReader(open(R / "datos" / "manchas.csv"))]}, "empresas": {"desde": 1935, "nombres": [a["empresa"] for a in em], "x": [[float(v) for k, v in a.items() if k != "empresa"] for a in em]}, "azar": json.loads((R / "datos" / "azar.json").read_text()), "orden": json.loads((R / "datos" / "orden.json").read_text()), "eeuu": json.loads((R / "datos" / "respuestas_eeuu.json").read_text())}) + ";\n")
dd = list(csv.DictReader(open(R / "datos" / "euro_diario.csv"))); meses = [[i, a["dia"][:7]] for i, a in enumerate(dd) if i == 0 or a["dia"][:7] != dd[i - 1]["dia"][:7]]
(D / "js" / "euro_diario.js").write_text("// Generado por construir.py: dólares por diez mil euros, por día hábil, y dónde empieza cada mes\nwindow.EuroDiario = " + json.dumps({"x": [round(1e4 * float(a["dolares_por_euro"])) for a in dd], "meses": meses, "regla": json.loads((R / "datos" / "volatilidad.json").read_text())["regla"], "mitad": json.loads((R / "datos" / "reloj.json").read_text())["primera_mitad"]}, separators=(",", ":")) + ";\n")
(D / "index.html").write_text(portada()); (D / ".nojekyll").write_text("")
C = IND["capitulos"]; hechos = 0
for i, c in enumerate(C):
    if c["archivo"]:
        (D / f"{c['archivo']}.html").write_text(capitulo(c, C[i - 1] if i else None, C[i + 1] if i + 1 < len(C) else None)); hechos += 1
print(f"docs/: portada y {hechos} de {len(C)} capítulos")
