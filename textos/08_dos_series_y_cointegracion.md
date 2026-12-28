<p class="pregunta">Dos series se van lejos, y siempre andan cerca una de la otra. ¿Están atadas o es casualidad?</p>

Alguien sale de un bar bastante borracho, con su perro. Camina para cualquier lado: es un paseo al azar, y no hay manera de saber dónde va a estar dentro de una hora. El perro también anda a su antojo, pero cada
tanto lo busca y se acerca.

Si te preguntan dónde está el perro, no sabés. Si te preguntan dónde está el perro **y ya encontraste al dueño**, sabés bastante: cerca. La comparación es de Murray (1994), y es la mejor que
conocemos para lo que viene.

## Dos flechas

Cada uno tiene su camino, y por lo tanto su flecha, como en el [capítulo 3](03_memoria_y_raiz_unitaria.html): gira para un lado cuando se aleja y para el otro cuando vuelve.

<div class="figura" data-figura="paseo"></div>

<p class="pie">A la izquierda, los dos caminos. A la derecha, las dos flechas; el arco es la distancia entre ellos. La correa dice qué parte de esa distancia corrige el perro en cada paso.
Series simuladas.</p>

Apretá «Avanzar» y mirá el arco. Las dos flechas dan vueltas sin rumbo, pero el ángulo entre ellas no crece: giran juntas. Ahora poné la correa en 0 y avanzá de nuevo. Cada una se va
por su lado.

Eso es estar **cointegradas**: cada serie, sola, tiene raíz unitaria; la distancia entre las dos, no.

## Punto, recta o plano

Repitamos la historia 200 veces. En cada una anotamos dónde terminó el dueño y dónde terminó el perro, y ponemos un punto en un plano. Queda una nube. La pregunta es qué forma toma cuando pasa el
tiempo.

<div class="figura" data-figura="nubes"></div>

<p class="pie">Cada punto es una historia: el dueño en el eje horizontal, el perro en el vertical. Las tres nubes usan los mismos golpes. Las barras marcan los dos anchos de cada nube, con dos
desvíos para cada lado.</p>

- **Estables las dos.** La nube crece un poco y se queda quieta. Vista de lejos, es un **punto**.
- **Atadas.** Se estira sin parar a lo largo, pero de ancho no crece. Vista de lejos, es una **recta**.
- **Dos paseos sueltos.** Crece para todos lados. Vista de lejos, llena el **plano**.

Con series como éstas no hay más casos. Dos series pueden perderse en dos direcciones, en una o en ninguna. Los estadísticos cuentan lo mismo de otra manera: cuántas **tendencias comunes** hay. En el punto, cero; en la recta,
una sola, que arrastra a las dos; en el plano, dos.

## La dirección en que el abanico se frena

Con dos series se puede hacer algo que con una no: **mezclarlas**. Tomo una parte del dueño y una parte del perro, las sumo, y miro el abanico de esa mezcla. Cada mezcla es una dirección en el plano: 0 grados es
el dueño solo, 90 es el perro solo, y 135 es el perro menos el dueño, o sea la distancia.

<div class="figura" data-figura="direccion"></div>

<p class="pie">A la izquierda, el abanico de la mezcla que elegiste. A la derecha, el largo de la flecha promedio en cada dirección posible, a 10, 40 y 120 pasos.</p>

Recorré las direcciones con la pareja atada. En casi todas pasa lo de siempre: cuantos más pasos, más corta la flecha. Pero **a los 135 grados las tres curvas se tocan**. En esa dirección el abanico se
frena: la apertura es 2,7 a los diez pasos y 2,8 a los cuarenta y a los ciento veinte. Diez grados más allá ya no.

Cambiá la pareja. Con dos series estables, las curvas se tocan en todas las direcciones. Con dos paseos sueltos, en ninguna.

<div class="definicion">
<p><strong>Con la cuenta.</strong> Dos series con raíz unitaria están cointegradas si hay una mezcla de las dos que es estable.</p>
<p><strong>Con el dibujo.</strong> Están cointegradas si hay una dirección, y una sola, en la que el abanico se frena.</p>
</div>

La dirección no siempre es la resta. Si el perro diera dos pasos por cada uno del dueño, la mezcla que se frena sería el perro menos el doble del dueño. Encontrar esa dirección es parte del trabajo.

## La casualidad engaña

¿Por qué tanto cuidado? ¿No alcanza con ver que las dos series se mueven parecido?

No alcanza. Mirá estas parejas. Son dos paseos al azar que **no tienen nada que ver entre sí**.

<div class="figura" data-figura="sueltos"></div>

<p class="pie">A la izquierda, una pareja de paseos independientes, de 100 pasos. A la derecha, la correlación de mil parejas así; la línea marca la que estás viendo.</p>

Con muchas más parejas, el número es claro: el 40 % tiene una correlación de más de 0,5, para un lado o para el otro. Y si se le pregunta a la prueba de siempre, la que se usa para saber si una relación «es significativa», dice que sí en el 77 %
de los casos. Con más datos no mejora: con 400 pasos dice que sí en el 88 %.

Yule lo contó en 1926 y las llamó correlaciones sin sentido. Granger y Newbold (1974) mostraron cuánto pasaba en economía. La razón ya la vimos: un paseo al azar se va lejos y no vuelve. Dos
que se van, se van para el mismo lado o para lados opuestos, y las dos cosas parecen una relación.

Ahora elegí comparar «sus pasos». La ilusión desaparece: ninguna pareja pasa de 0,5. Los pasos son estables, y ahí la correlación sí dice algo. Pero mirar sólo los pasos tiene un costo: se pierde la correa, que
está en los niveles. Por eso hace falta la cointegración.

### Cómo se decide

La manera clásica, de Engle y Granger (1987), tiene dos partes:

1. **Buscar la dirección.** Se ajusta una recta entre las dos series. Lo que sobra es la mezcla que menos se abre.
2. **Ver si se frena.** A lo que sobra se le toma la prueba de raíz unitaria del capítulo 3.

Hay una trampa en el medio. Como buscamos la mezcla que mejor queda, va a parecer estable aunque no lo sea. Por eso la prueba exige más: en vez de −2,9, el valor crítico está cerca de −3,4.

## Con datos reales

Engle y Granger usaron, entre otros ejemplos, el consumo y el ingreso de las familias en Estados Unidos. Tiene lógica: se puede gastar de más o de menos un tiempo, pero no para siempre. El ingreso sería el
dueño, y el consumo, el perro.

<div class="figura" data-figura="consumo"></div>

<p class="pie">Arriba, las dos series en logaritmos y lo que las separa. Abajo, la apertura medida con ventanas, contra la de un solo trimestre.</p>

Con datos de 1959 a mediados de 1981, el dibujo es el de una pareja atada. En ventanas de 16 trimestres, el consumo se abre 22,6 veces lo de uno; lo que lo separa del ingreso, 4,0. La prueba
dice lo mismo: da −3,51 y el valor crítico es −3,41. Se descarta que anden sueltas.

Ahora agregá los años que siguen, hasta 2009. La prueba da −2,54 y ya no descarta nada.

¿Fue suerte haber cortado en 1981? No del todo. Probamos 68 cortes, desde fines de 1975. De los 23 que caen antes de 1987, 19 dan atadas. **Desde 1988 no lo da ninguno.** En esos años las familias fueron gastando una parte cada vez mayor
de lo que ganaban: del 88 % en 1981 al 92 % en 2009. La correa se fue estirando, o cambió de largo.

Y otra advertencia: el resultado de 1981 depende de dejar que la recta elija la dirección (por cada 1 % de ingreso, 0,97 % de consumo). Con la resta simple, uno a uno, la prueba da −2,29 y no alcanza. Es
un ejemplo de manual, y aun así cuelga de un hilo.

## Quién sigue a quién

Que haya correa no dice quién tira. En nuestra historia el dueño no se entera de nada: camina, y el perro corrige. También podría pasar que corrijan los dos.

Escribirlo es fácil. En cada paso, cada serie corrige una parte de la distancia que había y recibe su golpe:

<div class="formula">perro<sub>t</sub> = perro<sub>t−1</sub> + 0,2 · (dueño<sub>t−1</sub> − perro<sub>t−1</sub>) + golpe</div>

Se llama **modelo de corrección de errores**. El 0,2 es la correa: con ese valor, la mitad de cualquier distancia se corrige en 3,1 pasos. Granger demostró que siempre es así: si dos series
están cointegradas, al menos una de las dos corrige.

Quién corrige decide quién manda, y eso se ve siguiendo un golpe hasta el final. Es lo que hace el [capítulo 9](09_golpes_y_respuestas.html). Y hay otra manera de preguntarlo, mirando quién se
mueve primero, como en el
[capítulo 7](07_antes_y_despues.html). En esta historia, el dueño va antes.

## Dónde engaña el dibujo

**Una correa floja se parece a ninguna correa.** Es el «casi uno» del capítulo 3. Lo simulamos con cien datos. Si el perro corrige el 30 % de la distancia, la prueba lo reconoce el 94 % de las veces. Con el 20 %,
el 56 %. Con el 10 %, el 14 %, y con el 5 %, el 7 %, casi lo mismo que acertaría por azar. Con 250 datos, el 10 % ya se reconoce el 78 % de las veces.

**Ir para el mismo lado no es estar atado.** Si dos series tienen tendencia, las dos flechas giran y giran. Que ambas crezcan no dice nada. Hay que mirar si el ángulo entre ellas se abre.

**La dirección que elegiste parece mejor de lo que es.** Con pocas historias, siempre hay alguna mezcla que se abre menos. No quiere decir que se frene.

**Las correas se cortan.** El dibujo, y casi todas las pruebas, suponen que la relación es la misma todo el tiempo. El consumo y el ingreso muestran que no hay por qué.

**Entender no es decidir.** Para decidir están las pruebas de Engle y Granger y de Johansen (1988), que sirve también con más de dos series. Con el abanico no medimos mejor que ellas: ni siquiera lo comparamos.

## En resumen

| la pregunta | con la cuenta | con el dibujo |
|---|---|---|
| ¿están atadas? | una mezcla es estable | el abanico se frena en una dirección |
| ¿cuántas tendencias comparten? | tendencias comunes: 0, 1 o 2 | punto, recta o plano |
| ¿cuál es la relación? | la recta que se ajusta | la dirección donde se frena |
| ¿qué tan corta es la correa? | corrección de errores | cuánto tarda en frenarse |
| ¿y si sólo se parecen? | correlación sin sentido | se abre en todas las direcciones |

## Para probar

1. En la primera figura, poné la correa en 0,04. Avanzá varias veces, cambiando de paseo. ¿Se nota que están atados?
2. En la figura de las direcciones, con la pareja atada, compará 125, 135 y 145 grados a los 120 pasos. ¿Qué pasa con la flecha?
3. Una correa corrige el 10 % de la distancia en cada paso. ¿Cuánto tarda en corregir la mitad?
4. Alguien muestra que el precio de las casas y la cantidad de celulares tuvieron una correlación de 0,95 en veinte años. ¿Qué le decís?
5. Tres series pueden estar atadas también. ¿Qué formas podría tomar la nube en el espacio?

<details>
<summary>Ver las respuestas</summary>

1. Casi no. Corrige tan poco que en 150 pasos se separan mucho. Es la correa floja.
2. A 135 mide 0,95, casi como a los diez pasos. A 125 y a 145 baja a cerca de 0,8: con diez grados de error ya se nota que sigue abriéndose.
3. Unos 6,6 pasos.
4. Que las dos crecieron, y eso alcanza para dar 0,95 sin que tengan nada que ver. Que mire los pasos, o que pruebe si lo que las separa es estable.
5. Un punto, una recta, un plano o todo el espacio: cero, una, dos o tres tendencias. En la recta y en el plano hay algo atado.

</details>

<div class="nota">
<p><strong>Nota técnica.</strong> Con golpes normales, la apertura de la mezcla (cos θ, sen θ) a N pasos es la suma, sobre <em>h</em>, del cuadrado de (cos θ, sen θ)·A<sup>h</sup>. Que la nube termine en punto, recta o plano es el rango de la
matriz de largo plazo: 0, 1 o 2. La definición con el dibujo no pide que exista la varianza: la dirección que se frena es la misma con golpes de Cauchy.</p>
<p>Con dos series, z puede llevar un eje para cada una, y ahí aparece algo que este capítulo no usa: el orden en que se mueven. La idea de que dos series cointegradas son dos ángulos que giran juntos ya estaba: Dahlhaus, Kiss y Neddermeyer (2018)
la relacionaron con la sincronización de fases.</p>
<p>La prueba de Engle y Granger se hizo con constante y los rezagos que elige el criterio de Akaike. Los porcentajes de reconocimiento salen de 8.000 historias, sin rezagos y con valores críticos simulados para cada tamaño. Las series son totales, no por
habitante, y no son exactamente las que usaron Engle y Granger.</p>
</div>

## Para seguir leyendo

- M. P. Murray (1994), «A Drunk and Her Dog: An Illustration of Cointegration and Error Correction», *The American Statistician* 48.
- G. U. Yule (1926), «Why Do We Sometimes Get Nonsense-Correlations between Time-Series?», *Journal of the Royal Statistical Society* 89.
- C. W. J. Granger y P. Newbold (1974), «Spurious Regressions in Econometrics», *Journal of Econometrics* 2.
- R. F. Engle y C. W. J. Granger (1987), «Co-Integration and Error Correction: Representation, Estimation, and Testing», *Econometrica* 55.
- S. Johansen (1988), «Statistical Analysis of Cointegration Vectors», *Journal of Economic Dynamics and Control* 12.
- J. H. Stock y M. W. Watson (1988), «Testing for Common Trends», *Journal of the American Statistical Association* 83.
- R. Dahlhaus, I. Z. Kiss y J. C. Neddermeyer (2018), «On the Relationship between the Theory of Cointegration and the Theory of Phase Synchronization», *Statistical Science* 33.

**Los datos.** Consumo e ingreso disponible de Estados Unidos (Reserva Federal de San Luis), de la librería statsmodels, que los declara de dominio público. El dueño y el perro son inventados.
