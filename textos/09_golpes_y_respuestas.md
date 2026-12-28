<p class="pregunta">Sube la nafta. ¿Cuánto sube el pan, y cuándo?</p>

Un lunes aumenta la nafta. Ese día el pan vale lo mismo. A los pocos días el panadero paga más caro el flete y sube el precio. Después, de a poco, todo se acomoda.

En esa historia hay tres preguntas distintas, y cada una tiene su herramienta:

| la pregunta | la herramienta |
|---|---|
| ¿Cuánto se mueve el pan, y cuántos días después? | función de impulso-respuesta |
| De todo lo que se mueve el pan, ¿qué parte viene de la nafta? | descomposición de varianza |
| Si sólo tengo los datos, ¿cómo mido la respuesta? | proyecciones locales |

Se suelen enseñar por separado. Acá las vamos a poner sobre el mismo abanico, el del [capítulo 3](03_memoria_y_raiz_unitaria.html). Y al final vamos a ver una situación en la que las tres
dicen exactamente lo mismo.

## Una historia inventada

Para entender una herramienta conviene usarla donde ya sabemos la respuesta. Así que inventamos los números:

<div class="formula">pan<sub>t</sub> = 0,6 · pan<sub>t−1</sub> + 0,3 · nafta<sub>t−1</sub> + golpe del pan</div>
<div class="formula">nafta<sub>t</sub> = 0,8 · nafta<sub>t−1</sub> + golpe de la nafta</div>

Cada cantidad dice cuánto se aparta ese precio de lo habitual. Las dos olvidan, porque sus memorias son menores que 1. Lo nuevo es el 0,3: la nafta de ayer empuja al pan de
hoy. Un modelo así, donde cada serie depende del pasado de todas, se llama **VAR**. Lo popularizó Sims en 1980.

## Un golpe hace girar el abanico

Tomamos 120 historias de pan y nafta. Después las repetimos con los mismos golpes, más uno: el primer día, en todas, la nafta sube de más. Y comparamos los dos abanicos.

<div class="figura" data-figura="giro"></div>

<p class="pie">A la izquierda, las 120 flechas del pan con el golpe de más. La flecha oscura es el promedio sin ese golpe; la de color, con él. A la derecha, lo que giró por cada unidad de
golpe, día por día. Series simuladas.</p>

Mové los días. El día del golpe el pan no se entera. Al día siguiente giró 0,30 por unidad; a los tres días, 0,44, que es el máximo; a los ocho, 0,23. Esa curva es la **función de
impulso-respuesta** del pan a la nafta.

Como el golpe de más es igual para las 120, el abanico gira entero y no se abre ni se cierra. Es lo mismo que hacía la tendencia en el capítulo 3.

<div class="definicion">
<p><strong>Con la cuenta.</strong> La función de impulso-respuesta dice cuánto cambia la serie, <em>h</em> pasos después, por cada unidad de un golpe.</p>
<p><strong>Con el dibujo.</strong> Es cuánto gira el abanico, <em>h</em> pasos después, por cada unidad de un golpe.</p>
</div>

## Cada golpe lo abre un poco

Ahora sacamos el golpe de más y dejamos los de todos los días. Ésos son distintos en cada historia, así que no hacen girar el abanico: lo abren.

En el capítulo 3 cada golpe era un cuadrado. El lado era la respuesta; el área, lo que ese golpe abría. Con dos clases de golpes hay dos filas de cuadrados.

<div class="figura" data-figura="reparto"></div>

<p class="pie">Arriba, los golpes del propio pan; abajo, los de la nafta. La barra reparte el área total entre los dos.</p>

A un día, la nafta no explica nada de lo que se mueve el pan, porque todavía no llegó. A dos días explica el 6 %; a ocho, el 38 %; a la larga, el 42 %. Eso es la **descomposición de
varianza**: qué parte del área total pone cada golpe. Depende del plazo, y por eso siempre hay que decir a cuántos pasos.

En la flecha promedio se ve igual de fácil. Si los golpes son independientes, los largos **se multiplican**: el largo con los dos golpes es el largo que daría el pan solo por el que daría la nafta
sola. Cada golpe acorta la flecha en su propia proporción.

### Cuando hay golpes enormes

Si los golpes son descomunales cada tanto, la varianza no existe, y repartirla no tiene sentido. La flecha promedio sí se puede repartir.

<div class="figura" data-figura="tandas"></div>

<p class="pie">Ocho tandas de 2.000 series simuladas, a ocho días. Cada fila es una tanda: qué parte se le atribuye a la nafta midiendo con la varianza y midiendo con las flechas.</p>

Repetimos la prueba con 500 tandas de golpes enormes. Dejando afuera las más extremas, una de cada diez, el reparto con la varianza fue de 1 % a 100 %: cualquier cosa. Con las flechas quedó entre 46 % y 57 %, alrededor del valor exacto, 51 %. (Ese valor
no es el 38 % de antes porque con estos golpes se suman los lados, no las áreas.)

Conviene decir el tamaño de esa ventaja. Es contra la varianza, no contra todo: otras medidas de dispersión que aguantan golpes grandes también darían un reparto estable. Y con golpes parejos los dos
repartos dan lo mismo.

## Medirlo sin conocer la fórmula

Hasta acá hicimos trampa, porque sabíamos la fórmula. Con datos hay dos caminos.

El primero es suponer un modelo como el de arriba, estimar sus números y calcular la respuesta. El segundo es no suponer casi nada: para cada plazo *h*, se mira qué pasó con el pan *h* días
después de cada golpe de la nafta, y se traza una recta. La pendiente es la respuesta. Son las **proyecciones locales**, que propuso Jordà en 2005: una recta por cada plazo.

En el abanico es un juego: **deshacer el giro**. Cada día trajo un golpe distinto, así que cada flecha giró distinto. Si a cada una le devolvemos lo que giró por culpa de la nafta, el abanico
queda lo más cerrado posible. La respuesta es el giro que hay que deshacer para que la flecha promedio sea **lo más larga posible**.

<div class="figura" data-figura="proyeccion"></div>

<p class="pie">Una sola historia de 600 días, simulada. Arriba, un punto por día. Abajo a la izquierda, las flechas después de deshacer el giro que elegiste; a la derecha, el largo de la flecha
promedio para cada giro posible.</p>

Buscá la cima de la curva. Con 600 días cae cerca de la respuesta verdadera, no justo encima: es el error de tener pocos datos, y ninguna de las dos maneras se salva. Ahora poné «algunos
enormes» en los golpes del pan y compará la recta con la cima.

Los dos caminos, el modelo y las proyecciones, apuntan al mismo lugar. Plagborg-Møller y Wolf (2021) probaron que con datos de sobra y suficientes rezagos dan la misma respuesta. Con pocos datos no: el
modelo suele ser más parejo, y las proyecciones, menos sensibles a haber elegido mal la fórmula.

### ¿Se mide mejor con la flecha?

No. Lo probamos con el criterio escrito de antemano: 400 historias de 200 días, cinco clases de golpes, y como rivales no sólo la recta de siempre sino también dos versiones pensadas para aguantar
golpes grandes. La tabla muestra el error típico; más chico es mejor.

| golpes del pan | recta de siempre | medianas | Huber | la flecha |
|---|---|---|---|---|
| parejos | 0,062 | 0,077 | 0,064 | 0,064 |
| algo pesados (t de 3 grados) | 0,096 | 0,097 | 0,085 | 0,085 |
| enormes (Cauchy) | 0,285 | 0,059 | 0,062 | 0,056 |
| uno de cada veinte, diez veces mayor | 0,129 | 0,087 | 0,078 | 0,075 |
| para un solo lado | 0,064 | 0,067 | 0,057 | 0,058 |

Contra la recta de siempre, la flecha gana lejos cuando hay golpes enormes. Contra la mejor versión robusta de cada caso, **empata**: entre 5 % mejor y 3 % peor. Lo repetimos con otras semillas y volvió
a empatar.

Tiene su explicación. Buscar la flecha más larga es una regresión robusta de una familia conocida, la que propuso Andrews en 1974. El dibujo no inventó una herramienta: nos llevó a una que ya existía, y muestra
por qué funciona.

## Con datos reales

Otra vez el producto de Estados Unidos, ahora con el consumo de las familias al lado. Son trimestres, de 1959 a 2009.

La idea es de Cochrane (1994), el del [capítulo 7](07_antes_y_despues.html). La gente gasta según lo que espera ganar a la larga. Entonces, si un trimestre el producto sube y el consumo **no se mueve**, es que la gente cree que la suba va a pasar.
Así se separan dos golpes: uno que mueve al consumo, y otro que mueve sólo al producto.

<div class="figura" data-figura="eeuu"></div>

<p class="pie">Respuesta a un golpe de tamaño típico, en por ciento, con tres maneras de medirla. La franja es el margen de error del modelo: 90 de cada 100 veces.</p>

- **El golpe que mueve al consumo queda.** El producto sube 0,45 % ese trimestre, llega a 1,25 % a los dos años y sigue en 1,14 % a los seis.
- **El otro se olvida.** El producto sube 0,58 % ese trimestre y a los dos años no queda casi nada: 0,01 %.

El reparto cuenta lo mismo. Del movimiento del producto, el primer golpe explica el 38 % a un trimestre, el 77 % a un año y el 97 % a unos seis años (con un margen de 79 % a 98 %).

Las tres mediciones se parecen en los primeros trimestres y se separan lejos. A los seis años, el modelo dice que del primer golpe queda 1,14 y la proyección local, 0,62. Con 203 datos, los plazos largos se miden
mal, y un gráfico con una sola línea lo esconde.

## Dos series atadas

Tenemos tres herramientas sobre un dibujo. ¿Hay alguna situación en la que las tres muestren un mismo hecho? Sí, y es la del
[capítulo 8](08_dos_series_y_cointegracion.html): dos series **cointegradas**, que se van lejos pero nunca una de la otra.

Pensá en el dólar en dos casas de cambio, A y B. Cada una tiene sus golpes. Si se separan, alguien compra en la barata y vende en la cara, y la diferencia se achica. Cada día A corrige una
parte de la diferencia y B corrige otra.

<div class="figura" data-figura="atadas"></div>

<p class="pie">A la izquierda, el plano de los dos precios: a dónde lleva cada golpe, paso a paso. La recta de guiones es donde los dos precios son iguales. A la derecha, las aperturas y el
reparto.</p>

Un golpe que nace en A arranca moviendo sólo a A. Uno que nace en B, sólo a B. Salen de lugares distintos y **terminan los dos sobre la misma recta**. Con las correcciones en 0,3 y 0,1, el de A termina en 0,25
para los dos precios y el de B, en 0,75.

Eso se ve en cada herramienta:

- **En las respuestas:** a la larga, los dos precios responden igual a cualquier golpe.
- **En el reparto:** empiezan opuestos. El golpe de A explica el 100 % del precio de A y nada del de B. Con el tiempo se acercan, despacio: a los
  cuarenta pasos van por 17 % y 9 %. A la larga explica lo mismo en los dos, el 10 %.
- **En el abanico:** cada precio por su cuenta no para de abrirse: 6,1 a los diez pasos, 12,4 a los veinte, 24,9 a los cuarenta. La diferencia se frena en 3,1.

Son tres maneras de ver un solo hecho: el lugar donde terminan los golpes. Y ese lugar es el punto, la recta o el plano del capítulo 8. Allá era la forma de la nube; acá se ve de dónde sale:

| las respuestas terminan… | las series son… | el abanico… |
|---|---|---|
| en un **punto**, el cero | estables las dos | se frena en todas las direcciones |
| sobre una **recta** | cointegradas | se frena en una sola: la que cruza la recta |
| en todo el **plano** | dos raíces unitarias sueltas | no se frena en ninguna |

<div class="definicion">
<p><strong>Con la cuenta.</strong> Dos series con raíz unitaria están cointegradas si alguna mezcla de las dos es estable.</p>
<p><strong>Con el dibujo.</strong> Están cointegradas si, venga de donde venga el golpe, su efecto termina siempre sobre una misma recta.</p>
</div>

No es un hallazgo del dibujo. Es un teorema de Granger, publicado con Engle en 1987, y Stock y Watson (1988) lo contaron como tendencias comunes: la dimensión del lugar donde terminan los golpes es la cantidad de
tendencias que comparten las series. Con tres series habría punto, recta, plano y espacio.

El reparto a la larga también tiene nombre y uso. Hasbrouck (1995) lo llamó **participación en la información**: cuando algo se vende en dos mercados, dice en cuál se forma el precio. En la figura manda B, porque
corrige menos.

Mirá de nuevo los datos reales con esta idea. El golpe del consumo termina casi igual en las dos series, 1,19 % en el consumo y 1,14 % en el producto: sobre la recta. El otro termina cerca de cero en las dos. Es la forma
que tendrían dos series atadas. Pero los márgenes a ese plazo son anchos, y la prueba clásica no descarta que la distancia entre las dos tenga raíz unitaria: en esos años el consumo fue ganando peso en el producto. Lo
dejamos en «se parece».

## Dónde engaña el dibujo, y también las demás

**Qué golpe es cuál.** Es lo más difícil, y no lo arregla ningún dibujo. Supongamos que los golpes del pan y de la nafta suelen llegar el mismo día (una correlación de 0,5). ¿Quién empujó a quién? Si lo común se le atribuye a la nafta,
ella explica el 63 % del pan a doce días. Si se le atribuye al pan, el 26 %. Los datos son los mismos. La diferencia la pone quien analiza, y hay que decirla. Nosotros lo hicimos recién, al suponer que el consumo delata lo
que va a durar.

**La sonda importa si los golpes son de distinta clase.** Si uno es parejo y el otro enorme, el reparto con las flechas cambia según la sonda. Hay que probar con varias.

**Las vueltas.** Un giro de más de media vuelta se confunde con uno para el otro lado. Con golpes grandes, sonda chica.

**La proporción.** Todo el capítulo supone que un golpe el doble de grande hace el doble de efecto, y que uno para abajo es el espejo de uno para arriba. Con el precio del pan es dudoso.

## En resumen

| herramienta | en el abanico | cuándo usarla | con qué cuidado |
|---|---|---|---|
| impulso-respuesta | cuánto gira | para saber cuánto y cuándo | hay que separar los golpes |
| descomposición de varianza | cuánto lo abre cada golpe | para saber qué importa más, a cada plazo | con golpes enormes no sirve |
| proyecciones locales | el giro que hay que deshacer | cuando no se confía en el modelo | lejos es ruidosa |
| la flecha | las tres juntas | para entender cómo se relacionan | no mide mejor que las robustas |

## Para probar

1. En la primera figura, compará los dos golpes. ¿Desde qué día pesa más en el pan un golpe de la nafta que uno del pan?
2. ¿Por qué a un día la nafta explica el 0 % del pan, si es una de las causas?
3. En las dos casas de cambio, poné la corrección de A en 0 y la de B en 0,2. ¿Dónde termina cada golpe? ¿Quién manda?
4. Ahora poné las dos en 0. ¿Qué pasa con la recta?
5. Alguien publica que «la nafta explica el 63 % del precio del pan». ¿Qué dos cosas le preguntás?

<details>
<summary>Ver las respuestas</summary>

1. Desde el segundo: ahí queda 0,36 de un golpe del pan y ya llegó 0,42 de uno de la nafta.
2. Porque tarda un día en llegar. El reparto a un día sólo ve lo que actúa ese mismo día.
3. El golpe de A termina en 1 para los dos precios, y el de B, en 0. Manda A: como no corrige nunca, es B el que lo sigue.
4. Los golpes se quedan donde nacieron, cada uno en su eje, y ya no hay recta. Son dos paseos sueltos: la diferencia tampoco se frena.
5. A cuántos días, y cómo separó los golpes que llegaron juntos.

</details>

<div class="nota">
<p><strong>Nota técnica.</strong> Si ψ<sub>h,j</sub> es la respuesta al golpe <em>j</em>, el logaritmo de z a N pasos es la suma, sobre los golpes y sobre <em>h</em>, de los logaritmos de las funciones características evaluadas en
s·ψ<sub>h,j</sub>. Un golpe común δ agrega el ángulo s·ψ<sub>h,j</sub>·δ. Con golpes normales de varianza 1, la parte de cada <em>j</em> es Σψ²; con golpes de Cauchy de igual escala, Σ|ψ|.</p>
<p>La estimación con la flecha maximiza el promedio de cos(s·residuo). La comparación usa la misma información para todas: constante y dos rezagos de cada serie, con s = 1/(1,339·escala). Con datos reales, un VAR en logaritmos con
5 rezagos (criterio de Akaike) y el consumo primero; con 2, 3, 4 o 6 rezagos, el primer golpe explica entre el 90 % y el 97 % del producto a 25 trimestres. La franja sale de 500 repeticiones con los residuos sorteados.</p>
<p>«Punto, recta, plano» es el rango de la matriz de respuestas de largo plazo: 0, 1 o 2.</p>
</div>

## Para seguir leyendo

- C. A. Sims (1980), «Macroeconomics and Reality», *Econometrica* 48.
- Ò. Jordà (2005), «Estimation and Inference of Impulse Responses by Local Projections», *American Economic Review* 95.
- M. Plagborg-Møller y C. K. Wolf (2021), «Local Projections and VARs Estimate the Same Impulse Responses», *Econometrica* 89.
- D. F. Andrews (1974), «A Robust Method for Multiple Linear Regression», *Technometrics* 16.
- J. H. Cochrane (1994), «Permanent and Transitory Components of GNP and Stock Prices», *Quarterly Journal of Economics* 109.
- R. F. Engle y C. W. J. Granger (1987), «Co-Integration and Error Correction: Representation, Estimation, and Testing», *Econometrica* 55.
- J. H. Stock y M. W. Watson (1988), «Testing for Common Trends», *Journal of the American Statistical Association* 83.
- J. Hasbrouck (1995), «One Security, Many Markets: Determining the Contributions to Price Discovery», *Journal of Finance* 50.

**Los datos.** Consumo y producto de Estados Unidos (Reserva Federal de San Luis), de la librería statsmodels, que los declara de dominio público. El pan, la nafta y las casas de cambio son inventados.
