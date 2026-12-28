# Series de tiempo en giros

Un libro introductorio de series de tiempo, en forma de sitio web. Dibuja los conceptos fundamentales con un mismo objeto: una flecha que gira con cada paso de la serie (z).

**Estado:** está completo. Los capítulos son 1 (Una serie es un camino), 2 (Ruido blanco y paseo al azar), 3 (Memoria y raíz unitaria, el modelo para los demás), 4 (Estacionariedad y relojes), 5 (Ergodicidad), 6 (Volatilidad), 7 (Antes y después), 8 (Dos series y cointegración), 9 (Golpes y respuestas) y 10 (Dónde engaña el dibujo). Son los diez que tenía el plan.

## Ver el sitio

Abrir `docs/index.html` con doble clic. No necesita internet ni servidor.

## Cambiar algo

1. El texto de cada capítulo está en `textos/`, en Markdown. Las figuras se ponen con `<div class="figura" data-figura="nombre"></div>`.
2. Las figuras están en `sitio/js/capNN.js`; las cuentas, en `sitio/js/nucleo.js`; las ayudas de dibujo, en `sitio/js/dibujo.js`.
3. `python3 construir.py` rearma `docs/`. No editar `docs/` a mano. Necesita la librería `mistune`. Las verificaciones usan además `numpy`, `scipy`, `statsmodels`, `mpmath` y `arch`.

Para agregar un capítulo: escribir el texto, completar `archivo` y `scripts` en `indice.json` y reconstruir.

## Verificar

```
node verificaciones/prueba_nucleo.js
python3 verificaciones/cap03.py
python3 verificaciones/texto_cap03.py
python3 verificaciones/cap01.py
python3 verificaciones/texto_cap01.py
python3 verificaciones/cap02.py
python3 verificaciones/texto_cap02.py
python3 verificaciones/cap04.py
python3 verificaciones/texto_cap04.py
python3 verificaciones/cap05.py
python3 verificaciones/texto_cap05.py
python3 verificaciones/cap06.py
python3 verificaciones/texto_cap06.py
python3 verificaciones/cap07.py
python3 verificaciones/texto_cap07.py
python3 verificaciones/cap08.py
python3 verificaciones/texto_cap08.py
python3 verificaciones/cap09.py
python3 verificaciones/cap09_robustas.py
python3 verificaciones/texto_cap09.py
python3 verificaciones/cap10.py
python3 verificaciones/texto_cap10.py
```

El primero compara las cuentas de las figuras con las fórmulas. El segundo calcula los números del capítulo (`cap03.json`). El tercero comprueba que el texto diga esos números. Los demás hacen lo mismo para los capítulos 1, 2, 4, 5, 6, 7, 8, 9 y 10. `cap04.py` usa la regla que deja `cap06.py` en `datos/volatilidad.json`. `cap09_robustas.py` compara la flecha con las regresiones robustas, con el criterio fijado antes en `cap09_robustas_CRITERIO.md`; dio empate.

`verificaciones/cap09_base.py` es la primera cuenta que se hizo para el capítulo 9. Quedó como antecedente: ahí el rival era débil.

## Datos

Los dólares por euro (`datos/euro.csv` y `datos/euro_diario.csv`) son de la serie DEXUSEU de la Reserva Federal de Estados Unidos (informe H.10), de dominio público con pedido de cita; `datos/euro.py` arma los dos archivos. Los decimales de π los calcula `cap02.py`. Todo lo demás de `datos/` sale de la librería statsmodels (`datos/exportar.py` y los scripts `cap01.py`, `cap05.py`, `cap07.py`, `cap08.py` y `cap09.py`), que declara esas series de dominio público.

La manera de escribir y dibujar está en `GUIA_DE_ESTILO.md`.
