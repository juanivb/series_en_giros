"""Exporta a CSV las series reales del libro. Vienen con statsmodels, que las declara de dominio público. No baja nada.
Correr: python3 datos/exportar.py"""
from pathlib import Path
import numpy as np
import statsmodels.api as sm

AQUI = Path(__file__).resolve().parent
nilo = sm.datasets.nile.load_pandas().data
(AQUI / "nilo.csv").write_text("anio,caudal\n" + "\n".join(f"{int(a)},{int(v)}" for a, v in zip(nilo["year"], nilo["volume"])) + "\n")
m = sm.datasets.macrodata.load_pandas().data
(AQUI / "pbi_eeuu.csv").write_text("fecha,pbi_real\n" + "\n".join(
    f"{int(a)}T{int(q)},{v:.3f}" for a, q, v in zip(m["year"], m["quarter"], m["realgdp"])) + "\n")
print("nilo:", len(nilo), "años; pbi:", len(m), "trimestres")
