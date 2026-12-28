"""Pasa la serie diaria DEXUSEU de la Reserva Federal (dólares por euro) a euro_diario.csv y a euro.csv, con un valor por semana, el último. No baja nada.
Correr: python3 datos/euro.py ruta/a/DEXUSEU.csv"""
import sys
from pathlib import Path
import pandas as pd
d = pd.read_csv(sys.argv[1], parse_dates=[0], index_col=0).iloc[:, 0].dropna(); w = d.resample("W-FRI").last().dropna(); A = Path(__file__).resolve().parent
for nombre, col, x in (("euro_diario.csv", "dia", d), ("euro.csv", "semana", w)):
    (A / nombre).write_text(f"{col},dolares_por_euro\n" + "".join(f"{t:%Y-%m-%d},{v:.4f}\n" for t, v in x.items())); print(nombre, len(x))
