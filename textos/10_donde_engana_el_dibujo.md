<p class="pregunta">¿Cuándo no hay que creerle al dibujo?</p>

En las películas de vaqueros, a veces las ruedas de la carreta giran para atrás. La carreta va para adelante, y la rueda también. El problema es la cámara: saca una foto, espera, saca otra. En el medio la rueda dio casi una vuelta entera, y nosotros completamos el movimiento por el camino más corto.

<div class="figura" data-figura="rueda"></div>

<p class="pie">El rayo negro es el que seguimos con la vista. A la izquierda, lo que la rueda giró entre dos fotos. A la derecha, lo que creemos ver.</p>

Con 350° entre foto y foto, la rueda parece ir 10° para atrás. Con 360°, parece quieta. Las fotos no mienten. **Muestran dónde está la rueda, y no cuántas vueltas dio.**

Nuestras flechas tienen el mismo defecto. Todo el libro se apoya en ellas, así que este capítulo junta las maneras en que engañan, y qué hacer con cada una.

## Vueltas de más

Un paso de la serie es un giro. Si el paso es grande, el giro pasa de media vuelta y la flecha queda como si hubiera ido para el otro lado. Si da la vuelta entera, queda como si no hubiera pasado nada.

El mayor salto diario del euro fue el del 19 de marzo de 2009: 8,05 veces un paso típico. Con una sonda de 0,5 son 231° de giro. En el dibujo se ve igual que 129° para el lado contrario.

La cura es la del cine: que entre foto y foto haya menos de media vuelta. Se consigue con una sonda más chica, o midiendo más seguido.

## Golpes grandes

¿Y cuánto pesa ese día en el resultado? Depende de con qué se mida.

<div class="figura" data-figura="peso"></div>

<p class="pie">Cuánto aporta un solo golpe, según su tamaño. De trazos, a la varianza. En color, a la apertura de la flecha.</p>

Con golpes chicos las dos curvas van juntas. Después se separan. En la varianza cada golpe pesa su cuadrado, sin límite. En la flecha hay un tope: con sonda 0,5 es 16, y se llega con un golpe de 6,3 pasos. Más allá, pesa cada vez *menos*. Uno de 12,6 da la vuelta entera y no pesa nada.

Aquel día del euro pesa 65 en la varianza y 13 en la flecha. El 1 % de los días más movidos junta el 15 % de la varianza y el 11 % de lo que mide la flecha.

Eso tiene dos caras:

- **La buena.** Un día loco no arrastra toda la cuenta. Por eso en el [capítulo 3](03_memoria_y_raiz_unitaria.html) la flecha seguía midiendo lo mismo con golpes enormes, donde la varianza ni siquiera existe.
- **La mala.** Tampoco te avisa. Si lo que te importa es justamente el día loco, porque ese día se funde un banco o se desborda un río, la flecha promedio es el lugar equivocado para buscarlo. Mirá los pasos más grandes, uno por uno.

## Una sola sonda ve una sola cosa

Tomemos dos series muy distintas. En una, cada paso es de +1 o −1, por una moneda. En la otra, los pasos salen de la campana de siempre: muchos chicos, pocos grandes.

<div class="figura" data-figura="barrido"></div>

<p class="pie">A la izquierda, el abanico de los pasos con la sonda elegida. A la derecha, cuánto mide la flecha promedio para cada sonda. Los pasos del euro están medidos en pasos típicos.</p>

Con sonda 0,5 las dos flechas miden 0,88. Con ese dibujo solo, jurarías que son la misma serie. Subí la sonda a 1,5 y se separan: 0,07 la moneda y 0,32 la campana. Llevala a 3,14 y la moneda vuelve a medir 1, porque media vuelta para un lado y media para el otro terminan en el mismo lugar.

El euro tampoco es una campana. Con sonda 1,5 mide 0,43. Tiene más días quietos y más días locos de los que la campana espera: el 47 % de los días se mueve menos de medio paso típico, contra el 38 % de la campana, y 16 días pasan los cuatro pasos, donde la campana no espera ni uno.

<div class="definicion">
<p><strong>Con la cuenta.</strong> El promedio de e<sup>isx</sup>, visto para todas las sondas <em>s</em>, se llama <strong>función característica</strong>. Dos series con la misma función característica tienen pasos con las mismas probabilidades.</p>
<p><strong>Con el dibujo.</strong> Una sonda es una pregunta. El largo y el ángulo de la flecha con todas las sondas cuentan todo sobre un paso. Con una sola, casi nada.</p>
</div>

En la práctica conviene probar con tres o cuatro. Una sonda chica mira lo de siempre, la tendencia y la dispersión. Las más grandes miran la forma.

## Lo que no se ve con ninguna

Hay cosas que no se arreglan cambiando la sonda. Las manchas del Sol, como vimos en el [capítulo 7](07_antes_y_despues.html), suben de golpe y bajan despacio: de 1700 a 2008 hubo 127 años de subida y 180 de bajada. Si pasás la película al revés, se nota enseguida.

<div class="figura" data-figura="reves"></div>

<p class="pie">Arriba, la serie elegida. Abajo a la izquierda, su abanico. A la derecha, la apertura según el largo del tramo, que es la misma al derecho y al revés. Hay muchas maneras de barajar: ésta es, entre 500, la más parecida a la del medio.</p>

Elegí «al revés». La apertura no cambia, en ningún largo y con ninguna sonda. No es que se parezcan: son la misma. Al dar vuelta la película, cada subida se vuelve una bajada del mismo tamaño. Cada flecha se refleja, y el promedio conserva su largo. Sólo cambia de lado el ángulo.

¿Entonces no ve el orden? Sí ve una parte. Elegí «con los pasos barajados»: son los mismos pasos en otro orden, y el dibujo cambia por completo. A los 11 años la apertura es 1,7 en las manchas y ronda los 10 cuando se barajan, porque el ciclo desaparece. **La flecha ve que hay un ciclo. No ve para qué lado corre.**

Para eso hay que preguntar otra cosa, como hicimos en aquel capítulo: comparar cuánto duran las subidas y las bajadas.

## El que busca encuentra

El último engaño no es del dibujo. Es nuestro. Vemos caras en las nubes y tendencias en las monedas.

Hay una defensa que casi no necesita cuentas: **barajar**. De ahí salió la franja gris del [capítulo 2](02_ruido_blanco_y_paseo_al_azar.html). Si lo que ves depende del orden, desordená los pasos y volvé a mirar. Hacelo muchas veces. Si las barajadas muestran lo mismo, no viste nada.

<div class="figura" data-figura="barajar"></div>

<p class="pie">La línea en color es la serie. En gris, la misma cuenta con sus pasos barajados 300 veces. A la derecha del centro el abanico se abre más que un paseo al azar; a la izquierda, se frena.</p>

Con el Nilo, el producto de Estados Unidos y las manchas, hicimos 500 barajadas de cada una y ninguna llegó a tanto como la serie. Ahí el orden importa.

Ahora probá con los decimales de π, que no tienen ningún orden que encontrar. Mirando de a uno los tramos de 2 a 20 pasos, el largo más llamativo es 5: sólo 9 de cada 100 barajadas se apartan tanto. Parece un hallazgo flojito. Pero elegimos el 5 *después* de mirar los diecinueve. Si en cada barajada también buscamos el largo más llamativo, llegan a tanto 27 de cada 100. No hay nada.

La trampa crece rápido. Con un largo elegido de antemano, el azar te engaña 5 veces de cada 100. Eligiendo el mejor de diecinueve, 15. Si en cambio revisás veinte series que no tienen nada que ver entre sí, la chance de «descubrir» algo en alguna es del 64 %.

La regla es simple: **decidí qué vas a mirar antes de mirar.** Y si ya miraste, decí cuánto buscaste.

## Antes de creerle

| si ves | puede ser | qué hacer |
|---|---|---|
| una flecha que casi no giró | una vuelta entera | achicá la sonda ([capítulo 1](01_una_serie_es_un_camino.html)) |
| una flecha corta | memoria, y no raíz unitaria | mirá si sigue cayendo ([capítulo 3](03_memoria_y_raiz_unitaria.html)) |
| dos mitades distintas | rachas | preguntá cuánta diferencia da el azar ([capítulo 4](04_estacionariedad_y_relojes.html)) |
| una serie tranquila y pareja | una regla que es sólo suya | buscá otras historias ([capítulo 5](05_ergodicidad.html)) |
| un abanico tranquilo | un día loco que quedó escondido | mirá los pasos más grandes ([capítulo 6](06_volatilidad.html)) |
| una que va antes que otra | una tercera que mueve a las dos | pensá en el rayo y el trueno ([capítulo 7](07_antes_y_despues.html)) |
| dos series que andan juntas | dos paseos que se parecen | mirá si el abanico se frena en alguna dirección ([capítulo 8](08_dos_series_y_cointegracion.html)) |
| una respuesta clara a un golpe | dos golpes que llegan juntos | separalos primero ([capítulo 9](09_golpes_y_respuestas.html)) |
| algo que te sorprende | que buscaste mucho | barajá |

## Entonces, ¿para qué sirve?

En todo el libro, cuando hubo que decidir, mandamos a una herramienta de siempre: Dickey y Fuller, Granger, Johansen, las proyecciones locales. Donde comparamos la flecha con la mejor de ellas, empató o perdió.

No la dibujamos para medir mejor. La dibujamos porque es una sola. La tendencia, la dispersión, la memoria, los relojes, la volatilidad, el orden entre dos series y la correa que las ata se aprenden casi siempre por separado, cada una con su fórmula. Acá son preguntas distintas sobre el mismo abanico: para dónde apunta, cuánto se abre, si se frena, si cambia con la fecha, si es igual para todos.

**El dibujo es para entender qué estás preguntando. La cuenta, para contestar.** Si después de leer esto ves una serie y te preguntás si su abanico se frena, el libro cumplió.

## En resumen

| el engaño | con la cuenta | con el dibujo |
|---|---|---|
| vueltas de más | el giro se conoce salvo vueltas enteras | la rueda parece ir para atrás |
| golpes grandes | pesan a lo sumo 4/s² | dejan de abrir el abanico |
| una sola sonda | un solo punto de la función característica | series distintas con la misma flecha |
| la película al revés | conjugar no cambia el largo | el abanico se refleja |
| buscar mucho | comparaciones múltiples | alguna nube siempre tiene cara |

## Para probar

1. Entre foto y foto una rueda gira 190°. ¿Cómo se la ve? ¿Y si gira 180°?
2. Un golpe de 12,6 pasos no pesa nada con sonda 0,5. ¿Y con sonda 0,25?
3. Con sonda 3,14 la flecha promedio de una moneda mide 1. ¿Para dónde apunta?
4. Una serie que sube siempre, pasada al revés, baja siempre. ¿No era que la flecha no distingue el derecho del revés?
5. Un amigo encontró que las ventas de su negocio suben los días de luna llena. Probó con treinta cosas antes de dar con ésa. ¿Qué le decís?

<details>
<summary>Ver las respuestas</summary>

1. Con 190° parece ir 170° para atrás. Con 180° queda justo enfrente, y no hay manera de saber para qué lado fue.
2. Pesa 64: ahora da sólo media vuelta. En la varianza pesa 159.
3. Para la izquierda. Las dos flechas, la de cara y la de ceca, giran media vuelta, cada una por su lado, y se encuentran ahí.
4. No distingue el largo. El ángulo sí cambia: apuntaba para arriba y pasa a apuntar para abajo. Lo que se pierde es si las subidas son bruscas y las bajadas lentas.
5. Que con treinta intentos lo raro sería no encontrar nada. Que anote la idea y la pruebe con las ventas del año que viene.

</details>

<div class="nota">
<p><strong>Nota técnica.</strong> El peso de un golpe <em>x</em> es 2(1 − cos <em>sx</em>)/<em>s</em>². Es lo que aporta a 2(1 − Re <em>z</em>)/<em>s</em>², que con sondas chicas coincide con la apertura. En estadística robusta, una función así se llama <em>redescendiente</em>: crece, llega a un tope y vuelve a bajar. Es pariente de la de Andrews, la del capítulo 9.</p>
<p>La flecha con todas las sondas determina las probabilidades de un paso, y no las de la serie entera: para eso hacen falta sondas en varios pasos a la vez. Con ellas sí se puede ver el sentido del tiempo. Una serie lineal con golpes normales se ve igual en los dos sentidos (Weiss, 1975), así que en las manchas falla alguna de las dos cosas.</p>
<p>Barajar borra toda clase de orden, también las rachas de volatilidad. Si una serie se aparta de sus barajadas, puede ser por memoria o por rachas, y no se sabe cuál. Theiler y otros (1992) proponen copias que conservan las correlaciones; así está hecha la del capítulo 7.</p>
<p>En la figura de las barajadas la escala es de desvíos: cuánto se aparta la serie del promedio de sus barajadas, para cada largo. Los pasos se centran antes y la sonda es 0,3. El 15 de cada 100 sale de 4000 series de 300 golpes normales sueltos. Es bastante menos que el 62 que darían diecinueve intentos independientes, porque los largos vecinos se parecen.</p>
</div>

## Para seguir leyendo

- C. E. Shannon (1949), «Communication in the Presence of Noise», *Proceedings of the IRE* 37. Cada cuánto hay que sacar la foto.
- D. Purves, J. A. Paydarfar y T. J. Andrews (1996), «The wagon wheel illusion in movies and reality», *Proceedings of the National Academy of Sciences* 93.
- T. W. Epps (1993), «Characteristic Functions and Their Empirical Counterparts: Geometrical Interpretations and Applications to Statistical Inference», *The American Statistician* 47. La función característica como flecha promedio, explicada con dibujos.
- A. Feuerverger y R. A. Mureika (1977), «The Empirical Characteristic Function and Its Applications», *Annals of Statistics* 5.
- F. R. Hampel (1974), «The Influence Curve and its Role in Robust Estimation», *Journal of the American Statistical Association* 69. Cuánto pesa cada dato.
- G. Weiss (1975), «Time-reversibility of linear stochastic processes», *Journal of Applied Probability* 12.
- J. B. Ramsey y P. Rothman (1996), «Time Irreversibility and Business Cycle Asymmetry», *Journal of Money, Credit and Banking* 28.
- J. Theiler y otros (1992), «Testing for nonlinearity in time series: the method of surrogate data», *Physica D* 58.
- H. White (2000), «A Reality Check for Data Snooping», *Econometrica* 68. Qué hacer cuando se buscó mucho.

**Los datos.** Las manchas solares, el caudal del Nilo y el producto de Estados Unidos vienen con la librería statsmodels, que los declara de dominio público. El euro por día es la serie DEXUSEU de la Reserva Federal de Estados Unidos.
