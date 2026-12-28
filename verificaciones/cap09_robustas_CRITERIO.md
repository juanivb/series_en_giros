# Proyección local con la flecha contra las robustas: criterio fijado antes de correr (28/12/2026)

**Pregunta.** ¿La respuesta estimada con la flecha se equivoca menos que las proyecciones locales robustas que ya existen?

**La versión con la flecha.** Se elige el giro por unidad de golpe (y los controles) que, al deshacerlo, deja la flecha promedio lo más larga posible. Es maximizar el promedio de cos(s·residuo).
Escrito así, es una regresión robusta de la familia de Andrews (1974). Expectativa: empate con Huber y con medianas.

**Diseño.** Pan y nafta: pan = 0,6 pan(-1) + 0,3 nafta(-1) + golpe propio; nafta = 0,8 nafta(-1) + golpe. T = 200, 400 tandas, horizontes 0, 1, 2, 4, 8.
Todas con los mismos controles: constante y dos rezagos de las dos series. Golpe de la nafta observado.
Métodos: mínimos cuadrados, medianas, Huber (1,345) y flecha con s = 1/(1,339·escala), que es el ajuste usual de Andrews. La escala sale de los residuos de medianas, y también el punto de partida.

**Cinco situaciones** para el golpe propio del pan: normal; t de 3 grados; Cauchy (0,3); normal con 5 % de golpes diez veces mayores; asimétrico (exponencial centrada).

**Medida.** Mediana del error absoluto por horizonte, promediada en los cinco horizontes. Se compara con el MEJOR rival de cada situación.

**Veredicto.** Gana si el error es al menos 10 % menor que el del mejor rival en 3 o más de las 5. Pierde si es al menos 10 % mayor en 3 o más. Si no, empate.
