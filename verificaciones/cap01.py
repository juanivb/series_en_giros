"""Los números del capítulo 1. Escribe cap01.json y datos/co2.csv."""
import json
from pathlib import Path
import numpy as np
import statsmodels.api as sm
Q = Path(__file__).resolve().parent; J = {}
x = sm.datasets.co2.load_pandas().data.co2.resample("MS").mean(); falta = x.isna(); x = x.interpolate().round(2); v = x.values
(Q.parent / "datos" / "co2.csv").write_text("mes,co2,interpolado\n" + "".join(f"{t:%Y-%m},{a},{int(f)}\n" for t, a, f in zip(x.index, v, falta)))
J["meses"], J["interpolados"], J["primero"], J["ultimo"] = len(v), int(falta.sum()), [f"{x.index[0]:%Y-%m}", float(v[0])], [f"{x.index[-1]:%Y-%m}", float(v[-1])]
J["por_anio"] = round(float((v[-1] - v[0]) / (len(v) - 1) * 12), 2)
z = lambda N, s=.3: np.exp(1j * s * (v[N:] - v[:-N])).mean()
J["largo"] = {N: round(float(abs(z(N))), 2) for N in (1, 6, 12, 18, 24, 36)}; J["giro_en_ppm"] = {N: round(float(np.angle(z(N)) / .3), 1) for N in (12, 24, 36)}
J["seis_meses"] = {"suben": round(100 * float((v[6:] > v[:-6]).mean())), "min": round(float((v[6:] - v[:-6]).min()), 1), "max": round(float((v[6:] - v[:-6]).max()), 1)}; J["doce_meses_suben"] = round(100 * float((v[12:] > v[:-12]).mean()))
a = x["1959":"2001"]; g = a.groupby(a.index.year); J["mes_maximo"] = g.idxmax().dt.month.value_counts().to_dict(); J["mes_minimo_despues"] = {}; m = [a[f"{y}-05":f"{y}-12"].idxmin().month for y in range(1959, 2002)]; J["mes_minimo_despues"] = {k: m.count(k) for k in sorted(set(m))}
J["baja_de_mayo_a_octubre"] = round(float(np.mean([a[f"{y}-05"].iloc[0] - a[f"{y}-10"].iloc[0] for y in range(1959, 2002)])), 1)
J["vueltas"] = {s: round(float((v[-1] - v[0]) * s / (2 * np.pi)), 1) for s in (.02, .1, .5)}; J["grados_por_unidad_0.3"] = round(float(np.degrees(.3)))
Q.joinpath("cap01.json").write_text(json.dumps(J, indent=1, ensure_ascii=False))
for k, w in J.items(): print(k, json.dumps(w, ensure_ascii=False))
