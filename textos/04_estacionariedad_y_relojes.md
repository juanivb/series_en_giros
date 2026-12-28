<p class="pregunta">¿Qué tiene que quedar igual para que el pasado sirva de algo?</p>

Estás leyendo una novela. Los días de trabajo leés seis páginas; en vacaciones, treinta y cuatro. Contada por noches, la historia avanza a los tirones: primero casi no pasa nada y después pasa de todo. Contada por páginas, avanza pareja.

**El libro no cambió. Cambió el reloj.**

<div class="figura" data-figura="novela"></div>

<p class="pie">Una historia simulada de 1200 páginas: treinta noches de seis y treinta de treinta y cuatro. Arriba, cuánto se movió la historia cada vez. Abajo, el abanico de cada mitad. La primera novela está elegida para que las dos mitades den casi igual por páginas; con treinta flechas, lo común es que difieran un poco.</p>

Por noches, el abanico de la segunda mitad está mucho más abierto: cada noche entran 5,7 veces más páginas. Apretá «Contar por páginas» y los dos abanicos se parecen.

Este capítulo trata de esas dos cosas juntas: qué quiere decir que una serie sea pareja, y según qué reloj.

## Qué quiere decir pareja

Para aprender del pasado, algo no tiene que haber cambiado. Si la serie seguía antes otra regla, sus datos viejos hablan de otra cosa.

No hace falta que la serie esté quieta. Un paseo al azar se va lejos y no vuelve, pero cada paso sale siempre de la misma moneda. Lo que no tiene que cambiar es **la regla de los pasos**.

¿Cómo se ve? Partimos la serie por la mitad. Con cada mitad armamos un abanico de tramos del mismo largo, como en el [capítulo 1](01_una_serie_es_un_camino.html). Si la regla no cambió, los dos abanicos se parecen.

<div class="figura" data-figura="mitades"></div>

<p class="pie">Una serie simulada de 3000 pasos y el abanico de cada mitad. Se dibujan 90 flechas de cada una; la flecha promedio usa todas. Cuando es muy corta no se dice cuánto gira, porque es azar.</p>

Empezá con «nada». El camino sube y baja, y uno juraría que hubo varias épocas. No hubo ninguna. Los dos abanicos se parecen, aunque nunca dan idénticos: son muestras.

Ahora probá los otros tres cambios, con tramos de 1 paso y con tramos de 10.

| qué cambia | tramos de 1 paso | tramos de 10 pasos |
|---|---|---|
| la tendencia | un abanico gira apenas más | gira muchísimo más |
| la dispersión | un abanico se abre más | se abre más |
| la memoria de los pasos | **se ven iguales** | uno se abre mucho más |

La última fila es la más traicionera. De a un paso, las dos mitades son idénticas: los mismos tamaños y la misma tendencia. Pero en la segunda los pasos se empujan unos a otros, y eso se nota recién en tramos largos. A los 10 pasos la apertura es 10 en una mitad y 32,5 en la otra. Por eso hay que mirar **tramos de todos los largos**.

<div class="definicion">
<p><strong>Con la cuenta.</strong> Una serie tiene pasos estacionarios si las probabilidades de varios pasos seguidos no dependen de la fecha en que empiezan, sean cuantos sean.</p>
<p><strong>Con el dibujo.</strong> El abanico de los tramos de N pasos es el mismo empiece donde empiece, para todo N.</p>
</div>

En la práctica se suele pedir menos: que no cambien el promedio, la varianza y las correlaciones. Eso se llama estacionariedad **débil**, y la de arriba, **estricta**.

Hay además dos escalones. Si lo que no cambia es la regla de los pasos, los estacionarios son los pasos. Si tampoco cambia la de los valores, la serie entera es estacionaria, y entonces su abanico se frena. Es la que en el [capítulo 3](03_memoria_y_raiz_unitaria.html) llamamos estable. Un paseo al azar cumple lo primero y no lo segundo.

## Un reloj que ya conocés

Volvamos al dióxido de carbono del capítulo 1. Ésta es la pregunta: ¿da lo mismo en qué mes arranque el tramo?

<div class="figura" data-figura="co2"></div>

<p class="pie">A la izquierda, una flecha por año, siempre arrancando en el mismo mes. A la derecha, cuánto gira el promedio según el mes, en partes por millón.</p>

De a un mes, no da lo mismo para nada. De julio a agosto el aire pierde 1,92 unidades; de noviembre a diciembre gana 1,25. La regla depende de la fecha, así que por mes la serie no es estacionaria.

Elegí «un año». Arranque donde arranque, gana entre 1,26 y 1,31. **Lo que era desparejo por meses es parejo por años.** A las series así se las llama *cicloestacionarias*: la regla cambia, pero vuelve.

Ojo, que el reloj de un año arregla las estaciones y no la tendencia. Hasta 1969 el aire ganaba 0,87 por año; en los setenta, 1,29; en los ochenta, 1,55; desde 1990, 1,52. Ahí la regla cambió de verdad.

## Un reloj que no está en la pared

El euro tiene épocas calmas y épocas agitadas, como las rachas del [capítulo 2](02_ruido_blanco_y_paseo_al_azar.html). En una semana de crisis pasan más cosas que en un mes tranquilo. ¿Y si la contamos como si durara más?

La idea es vieja: la propusieron Mandelbrot y Taylor en 1967 y Clark en 1973. Cada día avanza el reloj según lo movido que se esperaba que fuera. A lo movida que está una serie en cada momento se la llama **volatilidad**, y hay una regla para anticiparla, que vamos a ver en el [capítulo 6](06_volatilidad.html). Por ahora alcanza con esto: después de días movidos, espera otro día movido.

La unidad es un día típico. El día más agitado, en diciembre de 2008, vale por 6,4; el más calmo, por 0,22.

<div class="figura" data-figura="euro"></div>

<p class="pie">El euro desde 1999, en siete épocas de 995 días hábiles. Arriba, el camino, con la época elegida en gris. Abajo, el abanico de esa época y la apertura de las siete. La línea de trazos es la apertura típica.</p>

Con el reloj de los días, la apertura va de 0,55 a 1,40: entre la época más cerrada y la más abierta hay 2,6 veces.

Pasá a «la volatilidad» y mirá primero el eje de arriba: 2008 se estira y los años calmos se encogen. Ahora la apertura va de 0,86 a 1,13, o sea 1,3 veces. ¿Es mucho? Una serie de golpes parejos, igual de larga, da 1,25 la mitad de las veces y puede llegar a 1,40 por pura casualidad. **Lo que queda es del tamaño del azar.**

Es la novela otra vez: el mismo abanico, medido con otro reloj.

## Un reloj a medida no prueba nada

Acá hay una trampa. Si elegís el reloj mirando la misma serie, siempre la podés emparejar: donde se movió mucho, decís que pasó mucho tiempo, y listo. Dubins y Schwarz lo demostraron en 1965: toda serie sin saltos ni tendencia es un paseo al azar, vista con el reloj adecuado.

Entonces, que una serie quede pareja no dice nada si el reloj se hizo a su medida. El reloj tiene que venir de otro lado:

- **del calendario**, como el año para el dióxido de carbono;
- **de algo que se cuenta aparte**, como las páginas de la novela o la cantidad de operaciones en un mercado;
- **de una regla aprendida antes**, con otros datos.

Con el euro se puede probar lo tercero. Aprendimos la regla sólo con la primera mitad, hasta noviembre de 2012, y la usamos en toda la serie. Es la tercera opción de la figura. La diferencia entre épocas queda en 1,38: está en el borde de lo que da el azar, pero lejos de las 2,6 veces del calendario. El reloj funciona con años que nunca había visto.

## Qué arregla un reloj y qué no

Si el reloj corre el doble de rápido, en el mismo rato entran el doble de pasos. Entonces se duplican **las dos cosas**: el giro y la apertura. Si cambió una sola, no hay reloj que lo arregle.

El producto de Estados Unidos es un buen ejemplo. Desde 1984 su varianza es 4,5 veces menor. ¿La economía empezó a ir más lento? Si fuera eso, también habría crecido 4,5 veces menos. Pero pasó de crecer 0,86 % por trimestre a 0,78 %, casi lo mismo. **No fue un reloj más lento. Fueron sacudidas más chicas.**

¿Y el euro? Casi no tiene tendencia, así que su giro no ayuda. Con estos datos no se puede saber si en 2008 hubo más pasos o pasos más grandes: el abanico es el mismo.

## Parecer distinta sin haber cambiado

Falta la sorpresa. Dijimos que, por días, el euro tiene épocas muy distintas. ¿Eso prueba que su regla cambió?

<div class="figura" data-figura="fija"></div>

<p class="pie">Series simuladas, tan largas como la del euro. La primera opción usa una regla de volatilidad como la del euro, siempre la misma, del primer día al último.</p>

Apretá «Otra historia» varias veces. La regla no cambia nunca, y las épocas dan distintas igual. En mil simulaciones, la mitad de las veces hubo más de 2,5 veces entre la más cerrada y la más abierta. El 46 % de las veces la diferencia fue como la del euro, o mayor.

Así que el euro **puede ser estacionario incluso por días**. Es como el tiempo y el clima. Que ayer lloviera y hoy no, no quiere decir que haya cambiado el clima. Estacionario no es que todo dé siempre igual: es que la regla con que cambia es siempre la misma.

## Las pruebas de siempre

En el capítulo 3 usamos la prueba de Dickey y Fuller, que arranca suponiendo que hay raíz unitaria. La que se conoce por las siglas **KPSS** (1992) arranca al revés: supone que el nivel es estacionario y busca evidencia en contra. Si da más de 0,46, lo descarta.

Para la dispersión hay otra: se parte la serie en cuatro y se comparan los tamaños. Ésa da una probabilidad, y si es chica, algo cambió.

| | el nivel (KPSS) | la dispersión en cuatro partes |
|---|---|---|
| el Nilo | 0,87: cambia | 0,10: no se ve |
| los pasos del producto | 0,32: no se ve | menos de 0,0001: cambia |
| los pasos del euro, por día | 0,08: no se ve | menos de 0,0001: cambia |
| los del euro, divididos por su volatilidad | 0,17: no se ve | 0,05: en el borde |

**Cada una mira una sola cosa.** La primera nota que el Nilo bajó un escalón en 1899, y ni se entera de que el producto se calmó.

Y la segunda acusa de más. Se la aplicamos a las mil series de la figura anterior, donde la regla no cambió nunca: dijo que había un cambio el 99 % de las veces. Con golpes parejos se equivoca el 5 %, como corresponde. Está pensada para pasos sin memoria, y las rachas la confunden.

## Dónde engaña el dibujo

**Las dos mitades nunca dan iguales.** Siempre hay una diferencia. La pregunta es si es más grande que la que da el azar, y con rachas el azar da mucha.

**El corte importa.** Si el cambio fue al principio, partir por la mitad mezcla las dos reglas. Y si elegís la fecha después de mirar la serie, vas a encontrar diferencias aunque no haya ninguna.

**Parejo no es previsible.** Una moneda es lo más estacionario que hay, y no sirve para adivinar el próximo tiro. Lo que sí podés aprender del pasado es la regla.

**Tampoco promete que una sola historia alcance.** Una serie puede tener una regla fija y no mostrártela nunca entera. De eso trata el [capítulo 5](05_ergodicidad.html).

## En resumen

| | con la cuenta | con el dibujo |
|---|---|---|
| pasos estacionarios | las probabilidades no dependen de la fecha | el mismo abanico, empiece donde empiece |
| serie estacionaria | tampoco las de los valores | el mismo abanico, y además se frena |
| cicloestacionaria | la regla cambia y vuelve | el mismo abanico, si arrancás en el mismo mes |
| cambiar de reloj | medir los tramos con otra unidad | se estira el eje, y los abanicos se emparejan |
| lo que el reloj no arregla | cambió la media o la varianza, pero no las dos por igual | cambió el giro o la apertura, pero no los dos por igual |
| ¿cómo se decide? | KPSS para el nivel; con rachas, cuidado con la dispersión | no alcanza: es para entender |

## Para probar

1. En la novela, ¿cuántas páginas leíste en la primera mitad de las noches?
2. En la figura de las dos mitades elegí «la memoria de los pasos» y subí el largo de a uno. ¿Desde dónde se nota?
3. La temperatura de tu ciudad, hora por hora: ¿es estacionaria? ¿Con qué reloj se empareja?
4. Una serie tenía pasos de media 1 y varianza 4. Ahora tienen media 2 y varianza 8. ¿Puede ser el mismo proceso con otro reloj? ¿Y si la varianza fuera 16?
5. Alguien te muestra un reloj con el que la Bolsa queda perfectamente pareja. ¿Qué le preguntás?

<details>
<summary>Ver las respuestas</summary>

1. 180 de las 1200. La mitad de las noches no es la mitad del libro.
2. Depende de la serie que te tocó, pero ya con dos o tres pasos se empieza a ver, y con cinco no quedan dudas.
3. No: depende de la hora y de la época del año. Se empareja comparando la misma hora del mismo mes. Si el clima se calienta, ni así.
4. Con varianza 8, sí: se duplicaron las dos, así que el reloj puede ir el doble de rápido. Con 16, no: ahí los pasos son el doble de grandes.
5. De dónde sacó el reloj. Si salió de la misma serie, no probó nada.

</details>

<div class="nota">
<p><strong>Nota técnica.</strong> En las figuras de las mitades, del dióxido de carbono y del euro la sonda es 0,3; en la de la novela, 0,7. En el euro cada paso está en unidades del paso típico y los tramos duran cinco unidades de reloj. Como un tramo no puede terminar en la mitad de un día, casi todos se pasan un poco; por eso la apertura está dividida por lo que duraron de verdad.</p>
<p>El reloj de la volatilidad suma las varianzas que da la regla del capítulo 6. Para cada día usa sólo lo anterior, pero los tres números de la regla salen de toda la muestra; con la regla de la primera mitad, no. Lo que da el azar sale de 500 series de golpes parejos: el 1,40 es el valor que se supera el 5 % de las veces.</p>
<p>Con golpes normales, más pasos y pasos más grandes dan el mismo abanico cuando no hay tendencia. Con otros golpes no, y en teoría se podrían separar. Jones, Kaul y Lipson (1994) lo miraron con datos de operaciones: en las acciones que estudiaron, la volatilidad venía sobre todo de la cantidad de operaciones y no de su tamaño.</p>
<p>El abanico de los tramos ve las sumas de pasos seguidos. Para la estacionariedad estricta hacen falta todas las combinaciones de pasos, con cualquier peso. Hong, Wang y Wang (2017) arman una prueba con esa idea. La de la dispersión es la de Brown y Forsythe (1974).</p>
</div>

## Para seguir leyendo

- A. Khintchine (1934), «Korrelationstheorie der stationären stochastischen Prozesse», *Mathematische Annalen* 109. De ahí viene la definición débil.
- L. E. Dubins y G. Schwarz (1965), «On Continuous Martingales», *Proceedings of the National Academy of Sciences* 53.
- B. Mandelbrot y H. M. Taylor (1967), «On the Distribution of Stock Price Differences», *Operations Research* 15.
- P. K. Clark (1973), «A Subordinated Stochastic Process Model with Finite Variance for Speculative Prices», *Econometrica* 41.
- M. B. Brown y A. B. Forsythe (1974), «Robust Tests for the Equality of Variances», *Journal of the American Statistical Association* 69.
- J. H. Stock (1987), «Measuring Business Cycle Time», *Journal of Political Economy* 95. El ciclo económico con su propio reloj.
- D. Kwiatkowski, P. C. B. Phillips, P. Schmidt e Y. Shin (1992), «Testing the null hypothesis of stationarity against the alternative of a unit root», *Journal of Econometrics* 54.
- C. M. Jones, G. Kaul y M. L. Lipson (1994), «Transactions, Volume, and Volatility», *Review of Financial Studies* 7.
- T. Ané y H. Geman (2000), «Order Flow, Transaction Clock, and Normality of Asset Returns», *The Journal of Finance* 55. El reloj de las operaciones.
- W. A. Gardner, A. Napolitano y L. Paura (2006), «Cyclostationarity: Half a century of research», *Signal Processing* 86.
- Y. Hong, X. Wang y S. Wang (2017), «Testing Strict Stationarity with Applications to Macroeconomic Time Series», *International Economic Review* 58.

**Los datos.** El dióxido de carbono de Mauna Loa (C. D. Keeling y T. P. Whorf, 2004), el Nilo y el producto de Estados Unidos vienen con la librería statsmodels, que los declara de dominio público. Los dólares por euro son de la Reserva Federal de Estados Unidos (informe H.10).
