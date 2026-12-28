<p class="pregunta">¿Se puede saber que mañana va a ser un día movido, sin saber para qué lado?</p>

Pensá en el mar. No sabés si la próxima ola te levanta o te baja. Pero si hoy está picado, lo más probable es que mañana también, y los días de calma vienen juntos. Cada ola es una sorpresa; **el tamaño de las olas tiene memoria**.

Con muchas series pasa lo mismo.

<div class="figura" data-figura="orden"></div>

<p class="pie">A la izquierda, los pasos de una serie simulada. A la derecha, los mismos pasos, mezclados.</p>

Son los mismos números. Pero a la izquierda los pasos grandes vienen juntos, y los chicos también. Eso son las **rachas**, y como todo lo de este libro, están en el orden.

Cuánto se mueve una serie en cada momento se llama **volatilidad**.

## Para dónde y cuánto

Cada paso dice dos cosas: para dónde fue y cuánto. En una serie con rachas conviene separarlas:

<div class="formula">paso de hoy = volatilidad de hoy × golpe de hoy</div>

El golpe es como los de los capítulos anteriores: parejo y sin memoria. La volatilidad es un número positivo que cambia de a poco. Decide si los golpes de esta semana se sienten mucho o poco, y no sabe nada del signo.

Por eso, en el [capítulo 2](02_ruido_blanco_y_paseo_al_azar.html), las rachas tenían correlación cero y aun así la flecha se apartaba de la línea. La correlación de los pasos mira para dónde, y ahí no hay nada. La memoria está en el cuánto.

## El abanico de los últimos días

¿Cómo se mide algo que cambia todo el tiempo? Mirando un rato corto. Tomamos los últimos veinte pasos y hacemos con ellos un abanico: una flecha por paso. Al día siguiente entra un paso nuevo y sale el más viejo. Eso es una **ventana** que se corre.

<div class="figura" data-figura="epoca"></div>

<p class="pie">Una serie simulada. Entre los días 51 y 70 los golpes se sienten el triple. Abajo, el abanico de los últimos veinte pasos y la volatilidad que sale de él. La sonda es 0,5: un paso típico gira 29 grados.</p>

Apretá «Avanzar». En la calma las flechas se quedan cerca de la derecha: el abanico está cerrado. Cuando empieza la época movida **se abre, pero no gira**, porque los pasos van tanto para arriba como para abajo. Después se vuelve a cerrar. (Con sólo veinte flechas, el promedio se tuerce un poco para un lado o para el otro. Es azar, y con más flechas se endereza.)

Del largo de la flecha promedio sale la apertura, como en el [capítulo 3](03_memoria_y_raiz_unitaria.html), y la raíz cuadrada de la apertura es la volatilidad.

<div class="definicion">
<p><strong>Con la cuenta.</strong> La volatilidad es la dispersión de los pasos en cada momento. Una serie tiene volatilidad en rachas si el tamaño de sus pasos tiene memoria, aunque los pasos no la tengan.</p>
<p><strong>Con el dibujo.</strong> El abanico de los últimos pasos se abre y se cierra por épocas, sin una dirección preferida.</p>
</div>

El nombre técnico es largo: **heterocedasticidad condicional**. «Heterocedasticidad» quiere decir que la dispersión no es siempre la misma; «condicional», que depende de lo que acaba de pasar.

## ¿Un día loco o una época loca?

Para medir la dispersión, la cuenta de siempre es el **desvío** del capítulo 2, que eleva los pasos al cuadrado antes de promediarlos. Mirá qué pasa cuando hay un solo golpe, pero enorme.

<div class="figura" data-figura="loco"></div>

<p class="pie">La misma serie en calma, con un solo golpe gigante el día 61. Está calculado para que el desvío del día 70 sea exactamente el de la época movida: 3. Podés pasar de una a la otra.</p>

El día 70 el desvío marca 3 en las dos series. Pero no es lo mismo veinte días movidos que diecinueve tranquilos y uno loco.

**La flecha las distingue.** En la época movida suele dar cerca de 3; con el día loco, cerca de 1, como si casi nada hubiera pasado. La razón es la de siempre: una flecha sola, gire lo que gire, es una de veinte. En el desvío, en cambio, el golpe entra al cuadrado y tapa al resto.

Fijate también cómo termina cada una. El desvío se queda arriba y se desploma cuando el día loco sale de la ventana. Ese día no pasó nada: es un defecto de la cuenta.

No es un poder especial de la flecha. La mediana de los tamaños, que es el del medio cuando los ponés en fila, tampoco se deja engañar. Y no siempre conviene ignorar el golpe: si lo que te preocupa es una pérdida grande, el día loco es justo lo que querés contar. Lo útil es mirar las dos medidas. **Si dicen lo mismo, es una época. Si el desvío se
va y la flecha no, fue un día.**

## Una regla para las rachas

En 1982 Robert Engle, estudiando la inflación del Reino Unido, propuso una regla para que la volatilidad se mueva sola. En 1986 Tim Bollerslev le agregó un término, y desde entonces se la conoce por sus siglas, **GARCH**:

<div class="formula">volatilidad² de mañana = algo fijo + α · (paso de hoy)² + β · volatilidad² de hoy</div>

En palabras: mañana va a ser movido si hoy hubo un paso grande, o si ya venía movido. El número α (alfa) dice cuánto pesa el paso de hoy; β (beta), cuánto queda de lo que venía.

<div class="figura" data-figura="regla"></div>

<p class="pie">Arriba, los pasos; abajo, la volatilidad que da la regla. El día 100 entra siempre un golpe de 5.</p>

La suma α + β es la **memoria de la volatilidad**, y se lee igual que la memoria del [capítulo 3](03_memoria_y_raiz_unitaria.html). Con 0,8, la mitad de lo que dejó un golpe se olvida en 3,1 días; con 0,95, en 13,5; con 0,99, en 69. Si llega a 1, no se olvida nunca.

Es la misma idea en otro lugar. En el capítulo 3 la memoria estaba en dónde está la serie. Acá está en cuánto se mueve.

## Con datos reales

### El euro, día por día

En el capítulo 2 vimos que el euro se comporta como un paseo al azar: no hay manera de saber para dónde va. Ahora miremos el tamaño de sus pasos. Desde 1999 hay 6964, y el típico es de 0,57 % por día.

<div class="figura" data-figura="reales"></div>

<p class="pie">Arriba, los pasos, con los últimos veinte en gris. Abajo, su abanico y la volatilidad, en pasos típicos.</p>

El momento más agitado es diciembre de 2008, en plena crisis financiera: la volatilidad llegó a 2,9 veces la típica. El más tranquilo, junio de 2014, con 0,28.

¿Y sirve para anticipar algo? Separemos la quinta parte de los días que vienen después de las ventanas más cerradas y la quinta parte que viene después de las más abiertas. Llamemos día grande al que se mueve más del doble de lo típico.

| el día que sigue a | es un día grande | sube |
|---|---|---|
| veinte días calmos | 1,2 % de las veces | 48 % |
| veinte días agitados | 12,1 % de las veces | 48 % |

**Diez veces más días grandes, y para qué lado, una moneda.** Es la respuesta a la pregunta del principio.

### Las dos memorias

La correlación del capítulo 2 comparaba cada paso con el anterior. También se puede comparar con el de hace dos días, tres, y así hasta sesenta. Y se puede hacer con los pasos o con sus tamaños.

<div class="figura" data-figura="signo"></div>

<p class="pie">Una barra por cada distancia, de 1 a 60 días. Las líneas de trazos son el límite: lo que pasa de ahí es difícil de atribuir a la casualidad.</p>

En los pasos, 2 de las 60 pasan el límite, y por casualidad serían unas 3. En los tamaños pasan **las 60**. Son chicas, de alrededor de 0,1, pero no se van: a los 100 días queda 0,08. Recién a los 200 no queda nada. Mezclá los días y quedan apenas las que deja la casualidad.

La prueba de Ljung y Box del capítulo 2 sirve también acá: se la aplica a los pasos al cuadrado, como propusieron McLeod y Li en 1983.

| | en los pasos | en los tamaños | ¿rachas? |
|---|---|---|---|
| los decimales de π | 0,79 | 0,66 | no se ven |
| el euro, por día | 0,08 | menos de 0,0001 | sí |
| el euro, dividido por su volatilidad | 0,51 | 0,60 | no se ven |

### Emparejar los pasos

La última fila es un truco que conviene conocer. Si paso = volatilidad × golpe, dividiendo cada paso por su volatilidad tendrían que quedar los golpes, parejos.

<div class="figura" data-figura="dividir"></div>

<p class="pie">Los pasos del euro. En color, la volatilidad según la regla, ajustada a estos mismos datos.</p>

Funciona casi del todo. De las 60 correlaciones pasan el límite 7, cuando por casualidad serían unas 3, y la prueba ya no ve rachas. Es el reloj del [capítulo 4](04_estacionariedad_y_relojes.html), visto del otro lado: allá se estiraban los días movidos; acá se achican sus pasos.

Lo que no desaparece son los días locos. Antes de dividir hay 75 que se mueven más de tres pasos típicos; después quedan 57, y con la campana serían 19. **Las rachas y los golpes enormes son dos cosas distintas**, y la regla explica sólo la primera.

### Un cambio que no es una racha

Volvé a la figura de las dos series y elegí el producto de Estados Unidos. Es el cambio que en el capítulo 4 ningún reloj podía arreglar. Hay una mitad movida y una tranquila: hasta 1983 el desvío es de 1,09 % por trimestre; desde 1984 hasta 2007, de 0,51 %, menos de la mitad. Lo mostraron McConnell y Pérez-Quirós en 2000, y se lo llama la Gran Moderación.

¿Son rachas? La prueba sobre todo el período dice que el tamaño tiene memoria: da 0,001. Pero si la hacés por separado en cada época, da 0,52 y 0,70: no queda nada. No es una volatilidad que sube y baja. Es **un solo cambio**, y la prueba no los distingue.

Lamoureux y Lastrapes (1990) advirtieron que esto pasa seguido: un cambio de una vez se hace pasar por una memoria larguísima. Tenelo en cuenta con el euro. La regla le da una memoria de 0,997, o sea que tardaría 210 días hábiles en olvidar la mitad. Una parte de eso pueden ser cambios de época.

## Dónde engaña el dibujo

**La ventana llega tarde.** Cuando empieza la época movida, el abanico todavía está lleno de días tranquilos. Con una ventana más corta se entera antes, pero tiembla más. No hay largo perfecto.

**Tiene un techo.** Veinte flechas al azar no se cancelan del todo: su promedio mide unos 0,2. Con esta sonda, eso equivale a una volatilidad de 3,6. Si la serie se mueve más que eso, el dibujo no se entera. Hay que bajar la sonda.

**Las vueltas de más.** Un golpe de 12,6 pasos da una vuelta entera y queda apuntando a la derecha, como si no hubiera pasado nada. Según dónde caiga, el día loco puede hacer marcar entre 1,0 y 1,4.

**Movido no quiere decir malo.** La volatilidad no sabe si la serie sube o baja. Saber que mañana va a ser un día agitado sirve para prepararse, no para apostar.

## En resumen

| | con la cuenta | con el dibujo |
|---|---|---|
| volatilidad | la dispersión de los pasos en cada momento | cuánto se abre el abanico de los últimos pasos |
| rachas | los tamaños tienen correlación | se abre y se cierra por épocas |
| para dónde | los pasos no tienen correlación | no gira para ningún lado en especial |
| un día loco | el desvío salta y la mediana no | una flecha suelta, y el promedio casi no se mueve |
| memoria de la volatilidad | α + β | cuánto tarda en volver a cerrarse |
| un cambio de época | la prueba lo confunde con rachas | se cierra una vez y no vuelve |

## Para probar

1. En la primera figura, ¿cuál de las dos series tiene más pasos grandes?
2. En la regla, poné en 0 cuánto pesa el paso de hoy. ¿Qué pasa con el golpe del día 100?
3. La memoria de la volatilidad es 0,9. Entró un golpe enorme. ¿Cuánto queda a los 20 días?
4. En la figura del día loco, buscá el día en que el desvío se desploma. ¿Por qué es ése?
5. Un colectivo tarda 40 minutos: de noche, dos más o dos menos; en hora pico, quince más o quince menos. ¿Son rachas?

<details>
<summary>Ver las respuestas</summary>

1. Ninguna: son los mismos pasos. Tener golpes enormes y tener rachas son cosas distintas.
2. Se ve el golpe, pero la volatilidad ni se entera. Sin α, nada de lo que pasa hoy cambia lo de mañana.
3. 0,9 multiplicado por sí mismo veinte veces: el 12 %.
4. El 81. El golpe fue el día 61, y ese día sale de los últimos veinte. En la serie no pasó nada.
5. La volatilidad cambia, pero por la hora y no por lo que pasó antes. Es una estación, como las del dióxido de carbono en el capítulo 1. Rachas serían que un viaje raro anunciara otro viaje raro.

</details>

<div class="nota">
<p><strong>Nota técnica.</strong> La volatilidad del dibujo es la raíz de −2·ln|z|/<em>s</em>², con z el promedio de e<sup>i·s·x</sup> sobre los últimos veinte pasos <em>x</em>, medidos en pasos típicos. Con golpes normales es el desvío; con golpes enormes, cada uno pesa a lo sumo 1/20. En simulaciones, la mitad de las veces la época movida da más de 2,8 y el día
loco más de 1,0; la mediana de los tamaños da 3,0 y 1,1. Con datos muy frecuentes, Todorov y Tauchen (2012) usan esa flecha para medir la volatilidad, y Barndorff-Nielsen y Shephard (2004) separan los saltos multiplicando pasos vecinos.</p>
<p>La regla está ajustada al euro por máxima verosimilitud, con α = 0,032 y β = 0,965, y usa toda la muestra. La tabla de los días calmos y agitados usa sólo los veinte días anteriores, pero los cortes de «la quinta parte» salen de la serie entera. Las pruebas usan diez correlaciones; en el producto, después de sacarle la memoria del trimestre anterior.</p>
<p>En las acciones las bajas suelen agitar más que las subas. Se llama <em>efecto apalancamiento</em>, y esta regla no lo ve: el signo desaparece al elevar al cuadrado.</p>
</div>

## Para seguir leyendo

- B. Mandelbrot (1963), «The Variation of Certain Speculative Prices», *The Journal of Business* 36. Ya decía que los cambios grandes vienen después de cambios grandes, para cualquier lado.
- P. K. Clark (1973), «A Subordinated Stochastic Process Model with Finite Variance for Speculative Prices», *Econometrica* 41. La volatilidad como reloj.
- R. F. Engle (1982), «Autoregressive Conditional Heteroscedasticity with Estimates of the Variance of United Kingdom Inflation», *Econometrica* 50.
- A. I. McLeod y W. K. Li (1983), «Diagnostic Checking ARMA Time Series Models Using Squared-Residual Autocorrelations», *Journal of Time Series Analysis* 4.
- T. Bollerslev (1986), «Generalized autoregressive conditional heteroskedasticity», *Journal of Econometrics* 31.
- C. G. Lamoureux y W. D. Lastrapes (1990), «Persistence in Variance, Structural Change, and the GARCH Model», *Journal of Business & Economic Statistics* 8.
- M. M. McConnell y G. Pérez-Quirós (2000), «Output Fluctuations in the United States: What Has Changed Since the Early 1980's?», *American Economic Review* 90.
- O. E. Barndorff-Nielsen y N. Shephard (2004), «Power and Bipower Variation with Stochastic Volatility and Jumps», *Journal of Financial Econometrics* 2.
- V. Todorov y G. Tauchen (2012), «The Realized Laplace Transform of Volatility», *Econometrica* 80.

**Los datos.** Los dólares por euro son de la Reserva Federal de Estados Unidos (informe H.10), que los publica como dominio público y pide que se la cite. El producto viene con la librería statsmodels, que también lo declara de dominio público.
