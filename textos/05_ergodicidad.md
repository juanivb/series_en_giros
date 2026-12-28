<p class="pregunta">¿Alcanza con una sola historia para conocer la regla?</p>

Preguntales a cien personas con qué mano escriben. Unas diez van a decir que con la izquierda. Ahora preguntale lo mismo a una sola persona, cien días seguidos. Te va a contestar cien veces lo mismo.

Con una moneda no pasa. Da igual que cien personas la tiren una vez o que una persona la tire cien veces: sale cara más o menos la mitad.

<div class="figura" data-figura="manos"></div>

<p class="pie">Respuestas simuladas. Cada círculo es una respuesta; los llenos son «con la izquierda» o «cara». En la mano, cada persona tiene una chance en diez de ser zurda, y lo es para siempre.</p>

**Muchas historias cortas y una sola larga no siempre cuentan lo mismo.** Cuando sí, la serie se llama **ergódica**.

Parece un tema de filósofos, y es de lo más práctico. En el [capítulo 3](03_memoria_y_raiz_unitaria.html) teníamos una sola serie. La cortamos en ventanas y usamos cada una como si fuera otra historia. ¿Con qué derecho?

## Estacionaria no alcanza

En el [capítulo 4](04_estacionariedad_y_relojes.html) pedimos que la regla no cambiara con la fecha. La mano cumple de sobra: la de hoy es la de ayer. El problema es otro. La regla no cambia con el tiempo, pero **cada uno tiene la suya**.

Y eso no se ve desde adentro. Si conocieras a una sola persona, y fuera diestra, jurarías que nadie escribe con la izquierda.

## La flecha de uno y la de todos

Tomemos 120 personas y sigamos algo que les cambia todos los días. Hay dos maneras de hacer un abanico: con todas las personas en un mismo día, o con todos los días de una misma persona.

<div class="figura" data-figura="flechas"></div>

<p class="pie">Personas simuladas. A la izquierda, una flecha por persona, el último día. A la derecha, cada punto violeta es la punta de la flecha promedio de una persona, con toda su historia. La verde es el promedio de las violetas. La sonda es 0,7.</p>

Dejá «la misma para todos» y apretá «Avanzar». El primer día cada flecha violeta es larga y apunta para cualquier lado, porque un solo día no dice mucho. A medida que la historia se alarga, los puntos se juntan. Terminan todos en el mismo lugar, que es la flecha de la multitud. **Cualquiera de ellos te cuenta la regla entera.**

Ahora elegí «cada uno la suya» y volvé a avanzar. Los puntos también se aquietan, pero cada uno en su lugar. Por más que alargues la historia, no se juntan más.

Mirá los dos números. Con mucha historia, la flecha de cada uno mide 0,78. Si la regla es la misma, la de todos juntos también mide 0,78. Si cada uno tiene la suya, mide 0,45: las flechas apuntan para lados distintos, y al promediarlas se acortan.

<div class="definicion">
<p><strong>Con la cuenta.</strong> Una serie estacionaria es ergódica si el promedio de una sola historia, cada vez más larga, llega al promedio de todas las historias posibles. Y no sólo el de la serie: el de cualquier cosa que midas en ella.</p>
<p><strong>Con el dibujo.</strong> La flecha promedio de una sola historia larga termina siendo la de la multitud.</p>
</div>

George Birkhoff y John von Neumann demostraron hace casi un siglo que, si la serie es estacionaria, el promedio de cada historia siempre se aquieta en algún lado. Lo que nadie promete es que sea el mismo lugar para todas.

La diferencia se puede contar con la apertura. En la figura, cada persona tiene una apertura de 1. Entre personas hay otra, de 2,25. La de la multitud es la suma: **3,25 = lo que cambia cada uno + lo que difieren entre sí**. En una serie ergódica lo segundo es cero.

## ¿Cuánto es largo?

Que una serie sea ergódica dice que con una historia *suficientemente* larga alcanza. No dice que alcance con la tuya.

Volvé a la figura y elegí «la misma para todos» con memoria 0,99. A los 100 días los puntos siguen desparramados, igual que si cada uno tuviera su regla. No la tienen. Es que una serie con mucha memoria repite hoy lo que dijo ayer, y tarda en contar algo nuevo.

<div class="figura" data-figura="cuanto"></div>

<p class="pie">Doce historias simuladas de la misma regla. Cada línea es el promedio de una de ellas hasta ese día. Entre las líneas de trazos tienen que caer unas 95 de cada 100.</p>

Con más memoria, el promedio tarda más en llegar a su lugar. Se puede medir: 1000 datos con memoria 0,9 informan lo mismo que 53 datos sueltos. Con memoria 0,99, lo mismo que 5,6. Si la memoria es 1, el paseo al azar del capítulo 3, el promedio no llega nunca a ningún lado.

| | datos | memoria | valen por | promedio |
|---|---|---|---|---|
| los decimales de π | 1000 | ninguna | mil | 4,5 ± 0,2 |
| el caudal del Nilo | 100 años | 0,51 | 33 | 919 ± 59 |
| el desempleo de EE. UU. | 203 trimestres | 0,97 | 11 | 5,9 ± 0,9 |

Cincuenta años de desempleo, medidos cada tres meses, valen por once datos. **Una serie puede ser larga y contar poco.**

## Con datos reales: once empresas

Con una sola serie no hay contra qué comparar. Con varias, sí. En su tesis de 1958, Yehuda Grunfeld juntó la inversión de once empresas de Estados Unidos, año por año, de 1935 a 1954. Todavía hoy se usa para enseñar.

<div class="figura" data-figura="empresas"></div>

<p class="pie">A la izquierda, la empresa elegida contra las otras diez; en millones de dólares de 1947. A la derecha, la flecha promedio de cada empresa con sus años, y en verde la de todas juntas.</p>

**Cuánto invierten: cada una la suya.** General Motors invirtió unos 608 millones por año, en promedio; Diamond Match, 3. Las flechas son larguísimas, de 0,97 para arriba, porque cada empresa cambia poco. Pero van de −77° a 63°. De todo lo que varía la tabla, el 92 % es diferencia entre empresas. Si repartiéramos los mismos números al azar, sería el 5 %. Veinte años de una no te dicen cuánto invierte otra.

**Cuánto cambian: casi la misma para todas.** Elegí «cuánto cambia de un año al otro». Ahora las once apuntan para el mismo lado, entre −5° y 7°, y la diferencia entre empresas es el 0,7 %, menos de lo que da el azar. Para saber cómo suele cambiar la inversión de una empresa, sirven los años de cualquier otra.

No coinciden en todo. American Steel tiene la flecha más corta, 0,53: sus saltos son más grandes que los del resto. **Comparten el giro, y no del todo la apertura.**

Los economistas usan esto a diario. Cuando tienen muchas empresas o muchas personas, le restan a cada una su propio promedio y trabajan con lo que queda. Lo llaman *efectos fijos*.

## Una apuesta buena para todos y mala para cada uno

Te ofrezco un juego. Empezás con 100 pesos y tirás una moneda. Si sale cara, tu plata sube 50 %; si sale ceca, baja 40 %. Se juegan cien rondas, siempre con todo. ¿Entrás?

La cuenta del promedio dice que sí: en cada ronda se gana, en promedio, un 5 %.

<div class="figura" data-figura="apuesta"></div>

<p class="pie">Doscientos jugadores simulados. En violeta, el del medio: la mitad tiene más que él y la mitad, menos. En trazos verdes, el promedio de todas las historias posibles. Cada raya del eje multiplica por cien.</p>

Después de cien rondas, el promedio de todas las historias posibles es de 13.150 pesos. El jugador del medio tiene 52 centavos. Sólo el 14 % termina con más de lo que puso.

¿Cómo puede ser? Una cara y una ceca te dejan 1,5 × 0,6 = 0,9: **cada dos rondas perdés un 10 %**. El promedio lo sostienen unos pocos con una suerte enorme. Entre 200 jugadores, el más rico suele quedarse con más de la mitad de toda la plata. Vos vas a vivir una sola historia, y lo más probable es que no sea ésa.

La plata no es ergódica. Los pasos sí, si se los mide en proporción: ahí el promedio de uno a lo largo del tiempo y el de muchos en una ronda dicen lo mismo, que se pierde un 5,1 % por ronda. Otra vez, **hay que saber de qué hacer el promedio**.

El ejemplo es de Ole Peters (2019), que piensa que buena parte de la economía confundió los dos promedios. Doctor, Wakker y Wang (2020) le contestaron que no, que la economía tiene herramientas para esto desde hace mucho. La cuenta no la discute nadie.

## Dónde engaña el dibujo

**Con una sola historia no se puede saber.** Es el límite más serio de todo el libro. Si cada uno tiene su regla, tu serie se ve perfectamente normal, y no hay prueba que te avise. Hacen falta otras historias, o una buena razón para creer que serían iguales.

**La memoria larga se disfraza.** Con memoria 0,99 y 100 días, la flecha de cada uno mide 0,94 en promedio, contra 0,78 de la multitud. Parecen reglas distintas y es una sola. Con 1000 días baja a 0,82, y todavía no llegó.

**Que coincidan las flechas no alcanza.** Dos personas pueden tener la misma flecha de un día y pasos en distinto orden. Hay que comparar tramos de varios largos, como en el capítulo 4.

**La multitud no es nadie.** Lo que vale para el promedio de mucha gente puede no valer para ninguna persona en particular. En psicología y medicina es un problema concreto: se mide entre muchas personas y se usa para aconsejar a una (Fisher, Medaglia y Jeronimus, 2018).

## En resumen

| | con la cuenta | con el dibujo |
|---|---|---|
| ergódica | el promedio en el tiempo llega al de todas las historias | la flecha de uno termina siendo la de todos |
| no ergódica | llega, pero a un lugar distinto en cada historia | cada flecha se aquieta en su lugar |
| la diferencia | varianza entre + varianza dentro | la de la multitud es más corta |
| cuánto es largo | los datos con memoria valen por menos | los puntos tardan en juntarse |
| niveles y pasos | se le resta a cada uno su promedio | en los pasos las flechas se juntan |
| ¿cómo se decide? | con una sola serie, no se puede | tampoco |

## Para probar

1. ¿Ergódico o no? La temperatura del cuerpo de una persona sana; el resultado de un dado; el equipo de fútbol del que sos hincha.
2. En la segunda figura, con un solo día de historia, ¿por qué todas las flechas violetas miden 1?
3. Una serie tiene 1000 datos y memoria 0,99. ¿Qué te conviene más: medirla el doble de seguido o el doble de tiempo?
4. En la apuesta, ¿qué cambia si en cada ronda ponés sólo una parte de tu plata?
5. Un estudio dice que quienes toman más café duermen menos. ¿Se sigue que si vos tomás más café vas a dormir menos?

<details>
<summary>Ver las respuestas</summary>

1. La temperatura, casi: cada uno tiene un promedio apenas distinto. El dado, sí. El equipo, no: cada uno tiene el suyo y no lo cambia.
2. Porque es el promedio de una sola flecha, y toda flecha mide 1. Se acorta recién cuando hay días que no coinciden.
3. El doble de tiempo. Midiendo más seguido, cada dato se parece todavía más al anterior y agrega poco.
4. Con una parte chica, la apuesta te conviene también a vos. Poniendo la cuarta parte, una cara y una ceca dejan 1,125 × 0,9 = 1,0125. Kelly calculó en 1956 cuánto conviene poner; acá da justo eso, la cuarta parte.
5. No. El estudio compara personas distintas. Para saber qué te pasa a vos habría que mirarte a vos, con más café y con menos.

</details>

<div class="nota">
<p><strong>Nota técnica.</strong> En la segunda figura el valor de cada día es <em>m</em> + <em>u</em>, con <em>u</em> autorregresivo de varianza 1 y <em>m</em> propio de cada persona, de desvío 1,5 (o cero, si la regla es la misma). Con golpes normales el largo de cada uno tiende a exp(−<em>s</em>²/2) = 0,78, y el de la multitud es exp(−<em>s</em>²·3,25/2) = 0,45.</p>
<p>Toda serie estacionaria es una mezcla de series ergódicas: es como si al empezar se sorteara una regla y después se la siguiera para siempre. Se llama <em>descomposición ergódica</em>. La flecha de la multitud es el promedio de las flechas de esas reglas.</p>
<p>Los datos sueltos equivalentes salen de comparar la varianza del promedio con la que tendría si no hubiera memoria (Bayley y Hammersley, 1946). Para el Nilo se usó un rezago y para el desempleo, dos; con memorias tan altas, el 11 es una aproximación. El margen es de dos errores estándar. Parte de la memoria del Nilo viene del escalón de 1899.</p>
<p>En las empresas se usan logaritmos, medidos en desvíos de toda la tabla. Son once empresas grandes, elegidas y no sorteadas, y veinte años son pocos: con mucho más tiempo, los niveles quizás se mezclarían algo. Domowitz y El-Gamal (2001) proponen una prueba de ergodicidad, para series que dependen sólo del último valor.</p>
<p>En la apuesta los números de «todas las historias» son exactos. El promedio que se ve entre 200 jugadores suele ser mucho más bajo, de unos 1100 pesos: los que sostienen el de 13.150 son tan raros que casi nunca aparecen.</p>
</div>

## Para seguir leyendo

- G. D. Birkhoff (1931), «Proof of the Ergodic Theorem», *Proceedings of the National Academy of Sciences* 17.
- J. von Neumann (1932), «Proof of the Quasi-Ergodic Hypothesis», *Proceedings of the National Academy of Sciences* 18.
- G. V. Bayley y J. M. Hammersley (1946), «The "Effective" Number of Independent Observations in an Autocorrelated Time Series», *Supplement to the Journal of the Royal Statistical Society* 8.
- J. L. Kelly (1956), «A New Interpretation of Information Rate», *Bell System Technical Journal* 35. Cuánto conviene apostar.
- Y. Mundlak (1978), «On the Pooling of Time Series and Cross Section Data», *Econometrica* 46.
- I. Domowitz y M. A. El-Gamal (2001), «A consistent nonparametric test of ergodicity for time series with applications», *Journal of Econometrics* 102.
- C. Kleiber y A. Zeileis (2010), «The Grunfeld Data at 50», *German Economic Review* 11. La historia de los datos de las once empresas.
- A. J. Fisher, J. D. Medaglia y B. F. Jeronimus (2018), «Lack of group-to-individual generalizability is a threat to human subjects research», *Proceedings of the National Academy of Sciences* 115.
- O. Peters (2019), «The ergodicity problem in economics», *Nature Physics* 15.
- J. N. Doctor, P. P. Wakker y T. V. Wang (2020), «Economists' views on the ergodicity problem», *Nature Physics* 16.
- M. Papadatou-Pastou y otros (2020), «Human handedness: A meta-analysis», *Psychological Bulletin* 146. Cuántos zurdos hay.

**Los datos.** La inversión de las once empresas, el desempleo de Estados Unidos (Reserva Federal de San Luis) y el caudal del Nilo vienen con la librería statsmodels, que los declara de dominio público.
