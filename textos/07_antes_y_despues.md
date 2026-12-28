<p class="pregunta">Dos cosas se mueven juntas. ¿Cuál se mueve primero?</p>

A la comida le podés poner la sal y después la pimienta, o al revés: queda igual. Con las medias y los zapatos no pasa lo mismo. Hay cosas en las que el orden no importa y cosas en las que sí.

Hasta acá usamos una flecha que gira sobre un círculo, y en un círculo el orden no importa. Girar 30 grados y después 50 es lo mismo que girar 50 y después 30. Por eso una flecha sola dice cuánto se movió la serie, y no qué paso vino antes.

Para verlo hay que salir del círculo.

## Un libro que se da vuelta

Agarrá un libro. Giralo un cuarto de vuelta hacia adelante y después un cuarto de vuelta al costado. Ahora empezá de nuevo y hacé los mismos dos giros en el otro orden.

<div class="figura" data-figura="libro"></div>

<p class="pie">El mismo libro y los mismos dos giros. Sólo cambia cuál se hace primero.</p>

No quedan igual: terminan a 120 grados uno del otro.

Ahora hacé giros más chicos. Con dos giros de 20 grados, la diferencia es de 6,9. Con dos de 10, de 1,7. A la mitad de giro, la cuarta parte de diferencia. **El orden deja una huella, pero chica**: su tamaño
sale de multiplicar los dos giros. Para que se note, hay que juntar muchos.

## Un camino que se dobla

Volvamos a las series. Tenemos dos, una violeta y una verde, y las dos suben. Si una se mueve antes que la otra, ¿dónde se ve?

Dibujemos las dos a la vez: la violeta hacia la derecha y la verde hacia arriba. Queda un camino en el plano.

<div class="figura" data-figura="camino"></div>

<p class="pie">A la izquierda, las dos series en el tiempo. A la derecha, el camino que hacen juntas. El área pintada lleva el color de la que va antes. Series inventadas.</p>

Si van juntas, el camino es una recta. Si la violeta va antes, el camino primero va a la derecha y después sube: se hace una panza por debajo. Si va antes la verde, la panza queda arriba.

Fijate en que las puntas son siempre las mismas. Las dos series suben lo mismo en todos los casos. Lo único que cambia es la panza, y **el tamaño de la panza es el orden**. Tiene nombre: área de Lévy.

Elegí «suben y bajan». El camino se cierra y da una vuelta. Para un lado si va antes la violeta, para el otro si va antes la verde.

La cuenta es una lista de comparaciones. Se toma cada paso de la violeta con cada paso de la verde, y se multiplican. Si el de la violeta vino antes, suma; si vino después, resta:

<div class="formula">área = ½ · (parejas con la violeta antes − parejas con la verde antes)</div>

## Del círculo a la esfera

Ahora juntemos las dos ideas. Una flecha que puede girar hacia dos lados, como el libro. Los pasos de la violeta la giran alrededor de un eje; los de la verde, alrededor de otro.

Si una de las dos series no se mueve, la flecha gira siempre alrededor del mismo eje y volvemos al círculo del [capítulo 1](01_una_serie_es_un_camino.html). Si se mueven las dos, aparece una tercera dirección que
no es de ninguna: la **altura**. Ahí queda anotado el orden.

<div class="figura" data-figura="esfera"></div>

<p class="pie">Cada punto es el final de una historia; hay 150 a la vista. La flecha gruesa es el promedio de 2.000. Los ejes de color son los de cada serie, y el punteado es la altura. Cuando una va antes, la otra la copia un paso
más tarde. Series simuladas.</p>

Cada historia termina en cualquier parte: algunas arriba, otras abajo. Pero mirá el promedio. Cuando la violeta va antes, sube. Cuando va antes la verde, baja. Si van juntas, se queda en el piso. A los 12
pasos la altura es de 0,25 para un lado o para el otro.

Cambiá «Mirar desde»: el piso da vueltas, y la altura no cambia.

<div class="definicion">
<p><strong>Con la cuenta.</strong> La violeta va antes si sus pasos se parecen más a los pasos de la verde que vienen después que a los que vinieron antes.</p>
<p><strong>Con el dibujo.</strong> La violeta va antes si la flecha promedio se despega del piso hacia arriba.</p>
</div>

La definición con la cuenta usa una herramienta conocida, la **correlación corrida**: se corre una de las series uno, dos, tres pasos, y se mira cuánto se parecen en cada caso. El área junta todo eso en un número: lo que
se parecen con la violeta antes, menos lo que se parecen con la verde antes.

## La que llega tarde y la que es lenta

Acá hay una trampa, y es la más importante del capítulo.

Imaginá que el mismo golpe les llega a las dos series **en el mismo momento**. La violeta lo muestra y listo. La verde es lenta: lo va soltando de a poco, como en el capítulo 3.

<div class="figura" data-figura="lenta"></div>

<p class="pie">A la izquierda, la correlación corrida: las barras violetas comparan a la violeta con lo que la verde hace después, y las verdes, al revés. A la derecha, el área promedio según el largo del tramo. Calculado con la fórmula, sin simular.</p>

El dibujo dice que la violeta va antes: el área es 4,0 en tramos de 8 pasos. Pero ninguna fue antes. Lo que vemos es la memoria de la verde, que sigue mostrando un golpe viejo.

La solución es sacarle a cada serie su propia memoria **antes** de compararlas. Se ajusta un modelo a cada una por separado y nos quedamos con lo que el modelo no pudo prever: los golpes. Probá con «sin la memoria de cada una»:
la falsa ventaja desaparece. Y si la verde de verdad llega tarde, la ventaja queda.

Es un consejo viejo, de Haugh (1976), y se saltea seguido.

## Con datos reales

Tomemos el consumo, el producto y el desempleo de Estados Unidos, por trimestre, desde 1959 hasta 2009. Usamos los cambios de un trimestre al otro. Al desempleo le cambiamos el signo, para que suba cuando la economía mejora.

<div class="figura" data-figura="reales"></div>

<p class="pie">La franja gris es lo que da el azar 95 de cada 100 veces: se mezclan las fechas, siempre las mismas para las dos series, y se vuelve a medir.</p>

Empezá por el producto y el desempleo. Tal cual, parece un caso de libro: el área es 2,58 y el azar rara vez pasa de 0,85. El producto iría antes. Ahora sacales la memoria: queda en 0,38 y el azar llega hasta 1,02. **La ventaja se fue.** El desempleo es
lento, y eso era casi todo.

Ahora el consumo y el producto. Tal cual da 1,72. Sin la memoria de cada una da 1,77, y el azar llega hasta 0,98. Acá la ventaja **resiste**, en los 11 largos de tramo que probamos. Va en línea con algo
conocido: Cochrane (1994) mostró que mirar el consumo ayuda a pronosticar el producto.

¿El consumo empuja al producto? No necesariamente. El consumo es dos tercios del producto, así que no son dos cosas separadas. Y además la gente gasta según lo que espera ganar: puede ir antes porque ve venir algo, no porque lo cause.

## La película al revés

Hasta acá comparamos dos series. ¿Y una sola? ¿Tiene un antes y un después?

Pensá en una película. Si ves un vaso que se rompe, sabés si la están pasando al revés. Si ves olas en el mar, quizás no. Con las series pasa igual. Ésta es la cantidad de manchas del Sol, que sube y baja cada once años.

<div class="figura" data-figura="pelicula"></div>

<p class="pie">Los últimos 150 años, hasta 2008. Una de las dos está al revés. La copia pareja es una serie inventada que tiene los mismos valores y las mismas correlaciones que las manchas.</p>

Las manchas suben rápido y bajan despacio: 4,3 años contra 6,6, en promedio. Pasó así en 20 de los 26 ciclos. Al revés sería lo contrario, y se nota.

Con la copia pareja no hay forma de saberlo. ¿Y no será casualidad lo de las manchas? Hicimos 500 copias. En ninguna la diferencia entre subir y bajar llegó a los 2,3 años de las manchas.

La copia tiene las mismas correlaciones, así que **las correlaciones de una serie sola no saben para dónde corre el tiempo**. Tampoco el largo de la flecha en el círculo: son los mismos giros, recorridos hacia atrás.

Con dos series es distinto. Si pasás al revés la película de las dos, el camino se recorre hacia atrás y el área cambia de signo. La que iba antes pasa a ir después.

## ¿Y para decidir?

La prueba clásica es la de **Granger** (1969). Pregunta algo muy concreto: si ya conozco el pasado de la verde, ¿conocer el de la violeta me ayuda a pronosticarla? Como usa el pasado de cada una, ya tiene en cuenta la memoria.

Comparamos las dos cosas con historias simuladas de 200 pasos, donde la violeta va un paso antes y ninguna tiene memoria propia. Cuántas veces de cada 100 lo reconoce cada una:

| cuánto se parecen | el área | Granger |
|---|---|---|
| 0,1 | 10 | 23 |
| 0,2 | 22 | 74 |
| 0,3 | 41 | 98 |
| 0,3 para cada lado | 4 | 97 |

Granger gana en todo. El área suma muchas demoras posibles, y casi todas son ruido. La última fila es peor: cuando cada una empuja a la otra, el área **no ve nada**, porque es un saldo y los dos lados se cancelan.

Pasa con los datos reales. Para el producto y el desempleo, la prueba de Granger dice que cada uno ayuda a pronosticar al otro. Para el consumo y el producto dice que el consumo ayuda y el producto no, lo mismo que el dibujo.

Entonces: el dibujo sirve para entender qué es ir antes. Para decidir, Granger.

## Dónde engaña el dibujo

**Ir antes no es causar.** El relámpago va antes que el trueno, y no lo causa. A los dos los causa el rayo. Esto engaña al dibujo y también a la prueba de Granger, que a pesar de su fama mide si algo ayuda a pronosticar.

**La lenta parece ir atrás.** Ya lo vimos. Hay que sacar primero la memoria de cada una.

**Es un saldo.** Un área en cero puede querer decir que no hay orden, o que hay dos y se cancelan. Mirá las barras, no sólo el total.

**Lo que pasa entre dos mediciones no se ve.** Si medís por trimestre y una serie va un mes antes, para el dibujo van juntas.

**La altura no es la flecha del tiempo.** Dice cómo se ordenan dos series, una respecto de la otra. Que una serie sola se vea distinta al revés es otra pregunta.

## En resumen

| la pregunta | con la cuenta | con el dibujo |
|---|---|---|
| ¿importa el orden? | multiplicar en el otro orden da otra cosa | el libro no queda igual |
| ¿quién va antes? | correlación corrida, de un lado y del otro | la panza del camino; la altura en la esfera |
| ¿llega tarde o es lenta? | sacar la memoria de cada una | la altura resiste o desaparece |
| ¿ayuda a pronosticar? | prueba de Granger | no lo decide |
| ¿se nota la película al revés? | subidas contra bajadas | dos series: el área cambia de signo |

## Para probar

1. En la figura del libro, buscá con qué giro los dos libros terminan a unos 30 grados uno del otro.
2. En la figura del camino, con «suben y bajan», poné la demora en 5 y después en −5. ¿Qué cambia y qué no?
3. En la figura de la lenta, subí la memoria a 0,9. ¿Qué le pasa al área? ¿Y sin la memoria?
4. Las ventas de paraguas van antes que los accidentes de tránsito. ¿Los paraguas causan accidentes?
5. Alguien midió que el área entre dos series da cero. ¿Alcanza para decir que ninguna sigue a la otra?

<details>
<summary>Ver las respuestas</summary>

1. Entre 40 y 45 grados. Con 45 terminan a 33,7.
2. Cambian el lado y el signo: antes iba primero la violeta y ahora la verde. El tamaño es el mismo.
3. Pasa de 4,0 a 4,5 en tramos de 8. Sin la memoria da cero, igual que antes.
4. No. Los dos vienen de la lluvia: la gente mira el pronóstico y compra antes. Es el relámpago y el trueno.
5. No. Puede que cada una siga a la otra y se cancelen. Hay que mirar las barras o usar la prueba de Granger.

</details>

<div class="nota">
<p><strong>Nota técnica.</strong> La flecha con dos ejes es un cuaternión de largo 1: cada paso multiplica por exp(<em>s</em>·(<em>u</em> i + <em>v</em> j)), con <em>u</em> y <em>v</em> los pasos de las dos series. Vive en una esfera
de cuatro dimensiones; el dibujo muestra tres de sus coordenadas, y la altura es la de k = i·j. Un cuerpo gira el doble que su cuaternión, y por eso <em>s</em> es medio giro. Con <em>s</em> chico, la altura es
2<em>s</em>² por el área; con giros grandes se queda corta y se mezcla con el resto.</p>
<p>El área promedio en tramos de <em>N</em> pasos es ½·Σ (<em>N</em> − <em>h</em>)·[<em>r</em>(<em>h</em>) − <em>r</em>(−<em>h</em>)], con <em>r</em> la correlación corrida. Es una identidad: el área no agrega información a esas correlaciones, la ordena.
Como resumen de caminos se usa en el método de las firmas (Chevyrev y Kormilitzin).</p>
<p>Una serie lineal con golpes normales es igual al derecho y al revés (Weiss, 1975). Para ver el sentido del tiempo de una serie sola hay que mirar más que correlaciones; por ejemplo, compararla con su propio cuadrado, que es la
idea de la prueba de Ramsey y Rothman (1996).</p>
<p>La memoria de cada serie se sacó con un modelo autorregresivo con los rezagos que elige el criterio de Akaike. Los pasos se miden en desvíos de cada serie. La franja sale de 1.000 mezclas de fechas; la prueba de Granger usa dos rezagos. En la comparación, los
valores críticos se simularon para que las dos se equivoquen el 5 % de las veces cuando no hay nada, y el área usa tramos de 8.</p>
</div>

## Para seguir leyendo

- C. W. J. Granger (1969), «Investigating Causal Relations by Econometric Models and Cross-spectral Methods», *Econometrica* 37.
- L. D. Haugh (1976), «Checking the Independence of Two Covariance-Stationary Time Series», *Journal of the American Statistical Association* 71.
- J. H. Cochrane (1994), «Permanent and Transitory Components of GNP and Stock Prices», *Quarterly Journal of Economics* 109.
- G. Weiss (1975), «Time-reversibility of linear stochastic processes», *Journal of Applied Probability* 12.
- J. B. Ramsey y P. Rothman (1996), «Time Irreversibility and Business Cycle Asymmetry», *Journal of Money, Credit and Banking* 28.
- I. Chevyrev y A. Kormilitzin, «A Primer on the Signature Method in Machine Learning».

**Los datos.** Consumo, producto y desempleo de Estados Unidos (1959 a 2009) y manchas solares (1700 a 2008), de la librería statsmodels, que los declara de dominio público.
