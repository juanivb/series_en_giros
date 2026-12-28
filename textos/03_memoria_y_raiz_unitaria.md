<p class="pregunta">Cuando una serie recibe un golpe, ¿se lo olvida o lo arrastra para siempre?</p>

Abrís la ventana en invierno. La pieza se enfría, cerrás, y al rato el termostato la dejó como estaba. El golpe se olvidó.

Ahora depositás mil pesos en una cuenta. Mañana el saldo tiene mil pesos más, y dentro de un año también: todos los saldos que siguen cargan con ese depósito. El
golpe quedó.

Las dos cosas se pueden anotar como una lista de números en el tiempo, y a simple vista a veces se parecen mucho. Este capítulo trata de cómo distinguirlas. Es una de las
primeras preguntas que se le hacen a cualquier serie, porque de la respuesta depende casi todo lo que viene después.

## El golpe

Una manera sencilla de escribir las dos situaciones es ésta:

<div class="formula">x<sub>t</sub> = φ · x<sub>t−1</sub> + e<sub>t</sub></div>

El valor de hoy es una parte del valor de ayer más un golpe nuevo, e<sub>t</sub>. El número φ (se lee «fi») es la **memoria**: qué parte de ayer pasa a hoy.

Si hoy entra un golpe de tamaño 1, mañana queda φ, pasado queda φ², y a los *h* pasos queda φ<sup>h</sup>. Con φ menor que 1, eso se va achicando. Con φ = 1 no se achica
nunca.

<div class="figura" data-figura="golpe"></div>

<p class="pie">Dos series con exactamente los mismos golpes, salvo uno: la de color recibe un golpe extra en el paso 20. Abajo, lo que queda de ese golpe. Movés la memoria
y ves cuánto tarda en olvidarse.</p>

| memoria φ | queda a los 10 pasos | la mitad se olvida en |
|---|---|---|
| 0,5 | 0,1 % | 1 paso |
| 0,8 | 10,7 % | 3,1 pasos |
| 0,9 | 34,9 % | 6,6 pasos |
| 0,95 | 59,9 % | 13,5 pasos |
| 0,99 | 90,4 % | 69 pasos |
| 1 | 100 % | nunca |

Mirá el salto entre las dos últimas filas. De 0,95 a 0,99 la memoria se alarga mucho; de 0,99 a 1 cambia de clase. Eso es una **raíz unitaria**: la memoria vale
exactamente 1 y ningún golpe se olvida. Un paseo al azar es el caso más simple.

La curva de abajo en la figura, lo que queda del golpe a medida que pasan los pasos, tiene nombre: es la **función de impulso-respuesta**. Acá vale φ<sup>h</sup> y la
sabemos porque la serie la fabricamos nosotros. Con datos reales hay que estimarla, y de eso se ocupa el [capítulo 9](09_golpes_y_respuestas.html).

## Del camino a la flecha

Una serie se dibuja casi siempre como un camino que sube y baja. Vamos a dibujarla como en el
[capítulo 1](01_una_serie_es_un_camino.html): como una flecha que gira. Si empezaste por acá, esto alcanza.

La regla es una sola. La flecha arranca apuntando a la derecha. Cada vez que la serie se aleja una unidad de donde empezó, la flecha gira un poco; si vuelve, la flecha
vuelve. Cuánto gira por unidad lo elegimos nosotros, y lo vamos a llamar la **sonda**, *s*.

<div class="figura" data-figura="flecha"></div>

<p class="pie">Una serie y su flecha. Arrastrá el tiempo y mirá las dos a la vez: la flecha gira hacia arriba cuando la serie sube y hacia abajo cuando baja.</p>

Parece un cambio de ropa, y con una sola serie lo es. Pero la flecha tiene algo que el camino no tiene: **siempre mide lo mismo**. Por grande que sea un golpe, la flecha
sólo puede girar; no puede irse de la hoja. Eso va a importar cuando pongamos muchas juntas.

## El abanico

Imaginá que la misma historia se repite 120 veces: mismo punto de partida, mismas reglas, otros golpes. Son 120 caminos, y por lo tanto 120 flechas.

Ahora promediamos las flechas. Si todas apuntan parecido, el promedio es una flecha larga, casi de largo 1. Si apuntan para cualquier lado, se cancelan y el promedio es
una flecha corta. Esa flecha promedio es **z**, y su largo mide cuán cerrado está el abanico.

<div class="figura" data-figura="abanicos"></div>

<p class="pie">A la izquierda, series que olvidan; a la derecha, raíz unitaria. Las dos usan los mismos golpes. Abajo, el largo de cada flecha promedio paso a paso; la línea
de puntos es lo que predice la cuenta.</p>

Apretá «Avanzar» y mirá los dos abanicos.

- **El de la izquierda se abre un poco y se frena.** Los golpes nuevos empujan, pero los viejos se olvidan. Llega un momento en que entra tanto como sale, y la flecha
  promedio deja de acortarse.
- **El de la derecha no se frena nunca.** Ningún golpe se va, así que el abanico se sigue abriendo hasta que las flechas apuntan a cualquier lado.

Ahí está la definición, dibujada:

<div class="definicion">
<p><strong>Con la cuenta.</strong> Una serie tiene raíz unitaria si su memoria vale 1. Entonces la serie no tiene un nivel al que volver, pero sus pasos,
x<sub>t</sub> − x<sub>t−1</sub>, sí son estables.</p>
<p><strong>Con el dibujo.</strong> Una serie tiene raíz unitaria si su abanico no deja de abrirse.</p>
</div>

En el paseo al azar la flecha promedio se acorta **siempre en la misma proporción**: con la sonda en 0,2, cada paso le saca un 2 %. Según la cuenta, a los 10 pasos mide 0,82; a los 40, 0,45;
a los 120, 0,09. La de memoria 0,8, en cambio, llega a 0,95 en unos pocos pasos y se queda ahí. Con 120 series vas a ver valores que tiemblan alrededor de ésos.

### De dónde sale ese número

Con golpes parejos (la campana de siempre) hay una fórmula corta:

<div class="formula">largo de z = e<sup>−s² · V / 2</sup></div>

*V* es la varianza de cuánto se alejaron las series: qué tan desparramados están los caminos. En el paseo, V crece sin parar, un poco por cada paso: V = N. Con
memoria φ menor que 1, V se frena en 1/(1 − φ²). Para 0,8 eso da 2,8.

Se puede dar vuelta la fórmula y despejar V a partir del largo. A ese número lo vamos a llamar la **apertura** del abanico. Con golpes parejos, la apertura *es* la varianza.

### La respuesta y el abanico cuentan lo mismo

¿Por qué V se frena en un caso y en el otro no? Porque en cada paso entra un golpe nuevo y los viejos siguen ahí, cada uno con lo que le queda: el de hoy, entero; el de ayer, φ;
el de anteayer, φ². Esa lista es la función de impulso-respuesta. Y cada golpe abre el abanico según **el cuadrado de lo que le queda**.

<div class="figura" data-figura="cuadrados"></div>

<p class="pie">Un cuadrado por golpe, del más nuevo al más viejo. El lado es lo que queda del golpe: la respuesta. El área es lo que ese golpe abre el abanico. El área total es
la apertura.</p>

Con memoria 0,8 las áreas son 1; 0,64; 0,41; 0,26, y se van a nada: por más golpes que agregues, el total no pasa de 2,8. Con memoria 1 los cuadrados son todos iguales, y el
total crece de a uno, sin techo.

O sea: **si la respuesta se apaga, el abanico se frena; si no se apaga nunca, no para de abrirse**. En una serie como ésta alcanza con que φ sea menor que 1. En otras, la
respuesta puede apagarse tan despacio que las áreas igual suman sin límite.

El área total tiene además otro uso: es la varianza del error que cometés si pronosticás a N pasos. Con dos clases de golpes, cada una tendría sus cuadrados. Repartir el total
entre las dos se llama **descomposición de varianza**, y también está en el [capítulo 9](09_golpes_y_respuestas.html).

### Cuando hay golpes enormes

Volvé a la figura de los dos abanicos y cambiá los golpes a «enormes». Son golpes casi siempre chicos y, cada tanto, descomunales. Hay cosas que se
parecen a eso: la energía de los terremotos, las pérdidas de algunos seguros.

Con esos golpes la varianza no existe. Podés calcularla con las 120 series y te da un número, pero ese número salta de una tanda a otra sin acercarse a nada: probá con «Otras
series» y mirá el desvío. La flecha promedio, en cambio, sigue tranquila sobre su línea de puntos. Como cada flecha mide 1, ninguna serie
pesa más que las otras en el promedio, aunque haya recibido un golpe gigante.

La definición dibujada sigue sirviendo sin tocarle nada: una se frena, la otra no. (En los cuadrados cambia una cosa: con estos golpes se suman los lados, no las áreas.) La raíz unitaria no necesita que exista la varianza.

## Girar no es abrirse

Hay otra manera de que una serie se vaya lejos sin volver, y no tiene nada que ver con la memoria: que tenga una **tendencia**. Un chico crece todos los años. Nadie diría
que cada centímetro es un golpe que quedó acumulado por azar.

En el camino, una tendencia y una raíz unitaria se confunden: las dos se van. En el abanico, no.

<div class="figura" data-figura="tendencia"></div>

<p class="pie">Subí la tendencia. El rastro es el recorrido de la punta de la flecha promedio: a la izquierda da vueltas por un círculo; a la derecha, cae en espiral hacia el
centro.</p>

La tendencia empuja a las 120 series por igual, así que **todo el abanico gira junto y no se abre**. La raíz unitaria las separa, así que el abanico se abre aunque no gire.
Una sola flecha contesta las dos preguntas:

| | no se abre | se abre sin parar |
|---|---|---|
| **no gira** | serie estable | paseo al azar |
| **gira** | tendencia más ruido | paseo con deriva |

Un golpe que reciben todas por igual también hace girar el abanico entero. Si las series lo olvidan, el abanico gira y vuelve; si no, se queda girado. Es otra vez la función de
impulso-respuesta, vista como un giro.

El **ángulo** de z es la tendencia. El **largo** de z es la dispersión. No hay que elegir una herramienta para cada cosa: están las dos en el mismo dibujo.
(Vale si los golpes empujan parejo para arriba y para abajo. Si no, el ángulo también se corre un poco.)

La diferencia tiene consecuencias. Si hay tendencia y nada más, después de una mala racha la serie vuelve a su línea, y para estudiarla se le resta esa línea. Si hay
raíz unitaria, la mala racha corrió la línea para siempre, y lo que se estudia son los pasos. Usar un remedio en lugar del otro arruina el análisis. En 1982, Nelson y Plosser
mostraron que muchas series económicas que se trataban del primer modo parecían del segundo, y la discusión todavía sigue.

## Con una sola serie

Hasta acá hicimos trampa: tuvimos 120 repeticiones de la misma historia. En la vida real hay una sola. No hay 120 economías argentinas ni 120 Nilos.

El recurso es viejo y bueno: **cortar la única serie en ventanas**. (Cuándo se puede es el tema del [capítulo 5](05_ergodicidad.html).) Tomás todos los tramos de N pasos, y cada tramo te da una flecha: cuánto se alejó la serie en ese tramo.
Ésas son las repeticiones. Después agrandás N y mirás si el abanico se sigue abriendo.

<div class="figura" data-figura="ventanas"></div>

<p class="pie">Arriba, la serie, con una ventana marcada. Abajo a la izquierda, las flechas de todas las ventanas de ese largo. A la derecha, la apertura medida contra la de un
solo paso; la recta es un paseo al azar puro.</p>

Elegí las dos series reales.

**El Nilo.** Es el caudal anual en Asuán, de 1871 a 1970. En un tramo de 1 año el abanico tiene una apertura de 1, por definición. En uno de 8 años, 1,3. En uno de 16,
1,5. Casi no se abre: el río tiene años buenos y malos, pero no los acumula.

**El producto de Estados Unidos,** por trimestre, de 1959 a 2009 (en logaritmos, para que un paso sea un porcentaje). Acá pasan las dos cosas. El abanico **gira**, porque
la economía crece en promedio 0,78 % por trimestre. Y **se abre**: a los 8 trimestres la apertura es 15,5. Es más que las 8 de un paseo puro, porque los buenos trimestres suelen
venir seguidos. La punta de la curva hay que mirarla con cuidado: en 203 trimestres sólo entran diez tramos de 20 que no se pisen.

### La prueba de siempre

Para *decidir* si hay raíz unitaria existe una prueba clásica, la de Dickey y Fuller (1979). Pregunta si el nivel de hoy ayuda a anticipar el próximo paso: si una serie
que está alta tiende a bajar, es que tiene un lugar al que volver. El resultado es un número. Si queda por debajo de un valor crítico, se descarta la raíz unitaria.
La tabla usa la versión que descuenta la memoria de los pasos.

| serie | resultado | valor crítico (5 %) | ¿se descarta? |
|---|---|---|---|
| el Nilo | −4,05 | −2,89 | sí |
| producto de EE. UU., con tendencia | −2,38 | −3,43 | no |
| pasos del producto | −6,97 | −2,88 | sí |

La prueba y el abanico cuentan lo mismo. La tercera fila es la otra mitad de la definición: el producto no es estable, pero sus pasos sí.

Y la apertura dividida por N tampoco es un invento nuestro: con golpes parejos es la **razón de varianzas**, que usaron Lo y MacKinlay (1988) para ver si las acciones se
mueven como un paseo al azar.

## Dónde engaña el dibujo

**Una flecha corta no es una raíz unitaria.** Volvé al abanico, dejá la memoria en 0,8 y subí la sonda a 1. La flecha promedio de la serie estable queda cortísima: tiembla
alrededor de 0,25. Pero es lo mismo a los 10 pasos, a los 40 y a los 120. Lo que importa no es cuánto mide, sino **si sigue cayendo**.

**Las vueltas de más.** Una flecha que dio una vuelta entera apunta igual que una que no se movió. Con la sonda en 0,2 eso pasa al alejarse 31 unidades. Con una sonda más
grande pasa enseguida, y el abanico deja de decir algo claro. Conviene empezar con una sonda chica.

**El piso.** Con 120 flechas, el promedio nunca baja mucho de 0,08, aunque apunten a cualquier lado: es el azar de tener pocas. Cuando la flecha llega a ese piso, dejó de
informar.

**Casi uno se parece mucho a uno.** Ésta es la difícil, y no es culpa del dibujo.

<div class="figura" data-figura="casi_uno"></div>

<p class="pie">La apertura de una serie que olvida contra la del paseo al azar. La marca señala cuándo la primera ya se abrió la mitad que la segunda.</p>

Con memoria 0,8 las dos curvas se separan en 5 pasos. Con 0,95 hacen falta 17; con 0,98, 41; con 0,99, 81. Con pocos datos, ninguna herramienta las distingue bien. En una
simulación nuestra con 100 datos y memoria 0,95, la prueba de Dickey y Fuller sólo descarta la raíz unitaria el 13 % de las veces; con 250 datos, el 48 %; con 500, el 97 %.
Cuando una prueba «no descarta» la raíz unitaria, eso no quiere decir que la haya.

**Un escalón se disfraza.** En 1899 el Nilo bajó de golpe: pasó de un promedio de 1098 a uno de 850. Una serie estable con un escalón en el medio tiene un golpe que no se
olvidó, y su abanico se abre un poco más de lo que debería. Con el Nilo entero, la apertura a los 20 años es 1,6; desde 1899, es 1,0. Perron (1989) mostró que ignorar un
escalón así puede hacer ver raíces unitarias donde no las hay.

**Entender no es decidir.** El abanico sirve para ver qué es una raíz unitaria y para mirar una serie con esa idea en la cabeza. No ve más que las pruebas clásicas. Si
hay que decidir, se usa una prueba, y mejor si son dos.

## En resumen

| la pregunta | con la cuenta | con el dibujo |
|---|---|---|
| ¿se olvida un golpe? | φ menor que 1 | el abanico se frena |
| ¿queda para siempre? | φ = 1, raíz unitaria | el abanico no para de abrirse |
| ¿cuánto queda de un golpe? | función de impulso-respuesta, φ<sup>h</sup> | el lado de cada cuadrado |
| ¿hay tendencia? | se le ajusta una recta | el abanico gira entero |
| ¿y si hay golpes enormes? | la varianza no existe | la flecha sigue midiendo lo mismo |
| ¿cómo se decide? | Dickey y Fuller | no alcanza: es para entender |

## Para probar

1. En el abanico, poné la memoria en 0,95 y avanzá sólo hasta 10. ¿Se distinguen las dos figuras? ¿Y en 120?
2. Una serie tiene memoria 0,9 y hoy recibe un golpe de 100. ¿Cuánto queda dentro de 10 pasos? ¿Cuándo queda menos de la mitad?
3. En la figura de la tendencia, buscá una tendencia que haga que la flecha de la izquierda dé una vuelta entera justo en 60 pasos. (Ahí la sonda vale 0,2.)
4. Un amigo te muestra la serie de la altura de un árbol, medida todos los años, y dice que tiene raíz unitaria «porque nunca vuelve». ¿Qué le contestás?
5. En la figura de los cuadrados, poné la memoria en 0,5. ¿Hasta dónde llega el área total? ¿Con cuántos golpes ya casi llegó?

<details>
<summary>Ver las respuestas</summary>

1. En 10 casi no: la estable se abrió 6,6 y el paseo, 10. En 120 sí: la estable se quedó en 10,3 y el paseo llegó a 120.
2. Quedan 34,9. Queda menos de la mitad a partir del séptimo paso (la mitad exacta cae en 6,6).
3. Una vuelta entera son 6,28 radianes. Con la sonda en 0,2 y 60 pasos hace falta una tendencia de 6,28 / (0,2 × 60) = 0,52 por paso.
4. Que «no volver» no alcanza. Si el árbol crece parejo, es una tendencia: con muchos árboles iguales, el abanico giraría sin abrirse. Sería raíz unitaria si un año malo lo
   dejara más bajo que los demás para siempre. Y podría tener las dos cosas.
5. Hasta 1/(1 − 0,25) = 1,33. Con tres golpes ya va por 1,31.

</details>

<div class="nota">
<p><strong>Nota técnica.</strong> La flecha de una serie es e<sup>i·s·(x<sub>N</sub> − x<sub>0</sub>)</sup>, y z es su promedio: la función característica del
desplazamiento, un objeto conocido desde hace un siglo. En el resto del libro cada paso va a ser un cuaternión que gira medio ángulo, así que esta sonda <em>s</em> es la mitad
de la <em>ξ</em> de otros textos. Acá no se nota, porque sobre un círculo el orden de los giros no importa. En el <a href="07_antes_y_despues.html">capítulo 7</a> va a importar, y ahí vamos a necesitar la esfera.</p>
<p>La fórmula del largo supone golpes independientes, con distribución normal de varianza 1, y series que arrancan todas en cero. Los golpes «enormes» son de Cauchy con
escala 0,1. En ese caso el largo es e<sup>−s·E</sup>, donde E es 0,1·N en el paseo y se frena en 0,1/(1 − φ) en la serie que olvida.</p>
<p>Las dos series simuladas de la figura de las ventanas se eligieron entre 300 por ser las que más se parecen a lo que predice la cuenta. Con una sola serie de 200 pasos, lo común es apartarse un cuarto o un tercio.</p>
</div>

## Para seguir leyendo

- D. A. Dickey y W. A. Fuller (1979), «Distribution of the Estimators for Autoregressive Time Series with a Unit Root», *Journal of the American Statistical Association* 74.
- C. R. Nelson y C. I. Plosser (1982), «Trends and Random Walks in Macroeconomic Time Series», *Journal of Monetary Economics* 10.
- A. W. Lo y A. C. MacKinlay (1988), «Stock Market Prices Do Not Follow Random Walks», *Review of Financial Studies* 1.
- P. Perron (1989), «The Great Crash, the Oil Price Shock, and the Unit Root Hypothesis», *Econometrica* 57.
- G. W. Cobb (1978), «The Problem of the Nile», *Biometrika* 65. De ahí viene el escalón del Nilo.

**Los datos.** El caudal del Nilo y el producto de Estados Unidos (Reserva Federal de San Luis) vienen con la librería statsmodels, que los declara de dominio público.
