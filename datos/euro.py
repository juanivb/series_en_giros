"""Pasa la serie diaria DEXUSEU de la Reserva Federal (dólares por euro) a un valor por semana, el último. No baja nada.
Correr: python3 datos/euro.py ruta/a/DEXUSEU.csv"""
import sys
from pathlib import Path
import pandas as pd
w = pd.read_csv(sys.argv[1], parse_dates=[0], index_col=0).iloc[:, 0].dropna().resample("W-FRI").last().dropna()
(Path(__file__).resolve().parent / "euro.csv").write_text("semana,dolares_por_euro\n" + "".join(f"{t:%Y-%m-%d},{v:.4f}\n" for t, v in w.items()))
print(len(w), "semanas")
