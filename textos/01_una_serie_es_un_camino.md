<p class="pregunta">¿Qué tiene de especial una lista de números que viene en orden?</p>

La temperatura de cada día. Las ventas de cada mes. Tu peso, si te subís a la balanza todas las mañanas. Son listas de números, pero no cualquier lista: cada número tiene su fecha. Eso es una **serie de tiempo**.

La que sigue es famosa. Es la cantidad de dióxido de carbono en el aire, medida en la cima de un volcán de Hawái desde marzo de 1958. Charles Keeling empezó esas mediciones, y nos van a acompañar todo el capítulo.

<div class="figura" data-figura="mezcla"></div>

<p class="pie">A la izquierda, la serie. A la derecha, cuántos meses hay de cada valor. Las unidades son partes por millón: cuántas moléculas de cada millón son de dióxido de carbono.</p>

Apretá «Mezclar las fechas». Los números son los mismos, y las barras de la derecha no se mueven: el promedio, el máximo y el mínimo siguen igual. Pero lo que se veía, la subida y las ondas, desapareció.

**Estaba en el orden.** Por eso las series de tiempo necesitan sus propias herramientas. Una encuesta se puede mezclar sin perder nada; una serie, no.

## Un camino hecho de pasos

Si el orden importa, conviene mirar la serie como un **camino**. Hoy estás en un lugar. Mañana das un paso, para arriba o para abajo, y estás en otro.

Hay dos maneras de contar el mismo camino:

- **por los lugares:** dónde estás en cada momento. Se llama el **nivel**;
- **por los pasos:** cuánto te moviste de un momento al siguiente. Se llaman **diferencias**, y en este libro, pasos.

Con los pasos y el punto de partida se reconstruye el camino: se van sumando.

<div class="formula">lugar de hoy = lugar de ayer + paso de hoy</div>

Parece una pavada, pero casi todo lo que sigue sale de ahí: preguntar cómo es una serie es preguntar cómo son sus pasos y cómo se encadenan.

## Una flecha que gira

Ahora el dibujo del libro. Además del camino, vamos a tener una flecha. Arranca apuntando a la derecha, y **cada paso la hace girar**: si la serie sube, para un lado; si baja, para el otro.

Armá tu propia serie y mirá las dos cosas a la vez.

<div class="figura" data-figura="armar"></div>

<p class="pie">A la izquierda, el camino. A la derecha, la flecha: cada paso la gira 30 grados. La línea fina marca por dónde fue girando desde la derecha.</p>

Fijate en dos cosas:

- La flecha guarda **cuánto te alejaste** del comienzo. Si subís tres y bajás tres, vuelve a apuntar a la derecha.
- La flecha **siempre mide lo mismo**. Podés subir mil, y sigue en el círculo. Un número puede ser enorme; un giro, no.

### Cuánto gira

En la figura de arriba cada unidad giraba 30 grados, pero eso lo elegimos nosotros. Cuánto gira la flecha por cada unidad es la **sonda**, y la escribimos *s*. Se mide en radianes: uno son 57 grados.

<div class="figura" data-figura="sonda"></div>

<p class="pie">El dióxido de carbono desde 1958 y su flecha. La espiral cuenta las vueltas.</p>

Elegir la sonda es como elegir el aumento de una lupa. Con 0,02 la flecha casi no se entera: en 43 años gira 0,2 vueltas. Con 0,5 da 4,4 vueltas, y ahí hay un problema: después de una vuelta completa, la flecha
queda igual que al principio. **Dos lugares muy distintos pueden dar la misma flecha.** Hay que elegir una sonda con la que los movimientos que nos interesan giren bastante, pero menos de media vuelta.

## Muchas flechas: el abanico

Con una sola flecha no ganamos mucho: es el mismo camino, dibujado de otra manera. Lo interesante aparece al juntar muchas.

Varias flechas juntas hacen un **abanico**, y un abanico se puede promediar. Se ponen las flechas una a continuación de la otra, se mira dónde se termina y se divide por cuántas son.

<div class="figura" data-figura="promedio"></div>

<p class="pie">Trece flechas y su promedio, la gruesa.</p>

El promedio dice dos cosas a la vez:

- **su dirección** es hacia dónde apunta el conjunto;
- **su largo** es cuán de acuerdo están. Si apuntan todas igual, mide 1. Si apuntan para cualquier lado, se cancelan y mide casi 0.

Esa flecha promedio es la protagonista del libro. La vamos a llamar **z**.

<div class="definicion">
<p><strong>Con la cuenta.</strong> Una serie de tiempo es una lista de números en la que el orden importa. Se describe por sus pasos: cuánto suben en promedio (la <strong>tendencia</strong>) y cuánto varían (la <strong>dispersión</strong>).</p>
<p><strong>Con el dibujo.</strong> Una serie es un camino, y cada paso es un giro. La flecha promedio apunta según la tendencia, y es más corta cuanto mayor es la dispersión.</p>
</div>

## Con datos reales: un abanico que se cierra

¿De dónde sacamos muchas flechas, si tenemos una sola serie? Cortándola en pedazos. Tomamos todos los pedazos de seis meses: de enero a julio, de febrero a agosto, y así. Cada uno sube o baja algo, y eso da una flecha.

<div class="figura" data-figura="anio"></div>

<p class="pie">A la izquierda, una flecha por cada pedazo y la flecha promedio. A la derecha, cuánto mide el promedio según el largo de los pedazos. Sonda: 0,3, o sea 17 grados por unidad.</p>

Con pedazos de 6 meses hay desacuerdo: el 53 % sube y el resto baja, y la flecha promedio mide 0,42. Ahora llevalo a 12 meses. **El abanico se cierra**: el 98 % sube, y casi todos en la misma medida. La flecha mide 0,98. Seguí hasta 18 y se
abre otra vez, hasta 0,41. En 24 se vuelve a cerrar.

Lo que estás viendo son las estaciones. En primavera y verano del hemisferio norte las plantas crecen y sacan dióxido de carbono del aire; en otoño e invierno lo devuelven. Entre mayo y octubre baja 5,5 unidades, en promedio.
Si comparás enero con julio, mezclás estaciones. Si comparás enero con enero, la estación es la misma y desaparece.

¿Y qué queda cuando desaparece? El giro. A los 12 meses la flecha promedio no apunta a la derecha: su giro equivale a 1,3 unidades. Es lo que subió el dióxido de carbono por año, sin las estaciones en el medio. A los 24 meses equivale a 2,6, y a
los 36, a 3,9: siempre 1,3 por año.

Un solo dibujo mostró dos cosas que en los libros van en capítulos separados: la **estacionalidad** (el abanico se cierra cada 12 meses) y la **tendencia** (hacia dónde apunta cuando se cierra). Las herramientas de siempre las encuentran igual
de bien. La ventaja es verlas juntas.

## Dónde engaña el dibujo

**La flecha da vueltas.** Con una sonda grande, subir mucho y no subir nada pueden verse igual. Antes de creerle a un abanico, probá con una sonda más chica.

**Mira las puntas, no el medio.** La flecha de un pedazo guarda cuánto se movió la serie entre el principio y el final. Si en el medio subió hasta el cielo y volvió, no se entera.

**Una flecha corta no dice por qué.** El desacuerdo puede venir del azar, de las estaciones o de que la serie cambió con los años. Acá supimos que eran las estaciones porque el abanico se cierra a los 12 meses, y no por verlo abierto a los 6.

**Los pedazos se pisan.** El que va de enero a julio y el que va de febrero a agosto comparten cinco meses. Son muchas flechas, pero no son independientes.

## En resumen

| | con la cuenta | con el dibujo |
|---|---|---|
| una serie | números con fecha | un camino |
| un paso | la diferencia con el anterior | un giro |
| la tendencia | cuánto sube en promedio | hacia dónde apunta la flecha promedio |
| la dispersión | cuánto varían los pasos | cuánto se acorta |
| la estacionalidad | se repite cada tantos meses | el abanico se cierra cada tantos meses |

De acá salen los demás capítulos. Qué pasa si los pasos no tienen ninguna relación entre sí es el [capítulo 2](02_ruido_blanco_y_paseo_al_azar.html). Si el abanico se abre para siempre o se frena, el [capítulo 3](03_memoria_y_raiz_unitaria.html). Y qué pasa si hay dos series y
queremos saber cuál se mueve primero, el [capítulo 7](07_antes_y_despues.html): ahí el círculo no alcanza.

## Para probar

1. En «Armá tu serie», hacé dos caminos distintos que dejen la flecha en el mismo lugar. ¿Qué tienen en común?
2. ¿Cuántos pasos «Sube» hacen falta para que la flecha vuelva a apuntar a la derecha?
3. En el promedio, abrí las flechas a 180 grados y después a 360. ¿Cuánto mide en cada caso?
4. Un kiosco vende mucho los lunes y poco los demás días. Si cortás la serie diaria en pedazos, ¿con qué largo se cierra el abanico?
5. Si mezclás los números de la lotería de todo el año, ¿se pierde algo?

<details>
<summary>Ver las respuestas</summary>

1. Que sus pasos suman lo mismo. El orden puede ser cualquiera.
2. Doce: 12 por 30 son 360 grados. Subiste 12 unidades y la flecha dice que no te moviste. Es la vuelta de más.
3. Con 180, 0,64. Con 360, 0: se cancelan todas.
4. Con 7 días, y también con 14, con 21 y con todos los múltiplos de 7.
5. No. En la lotería el orden no dice nada. Es una serie sin memoria, y es el tema del [capítulo 2](02_ruido_blanco_y_paseo_al_azar.html).

</details>

<div class="nota">
<p><strong>Nota técnica.</strong> La flecha de una serie es e<sup>i·s·(x<sub>t</sub> − x<sub>0</sub>)</sup>, y z es el promedio de esas flechas. Con pedazos de una serie, es la función característica empírica de los cambios a <em>N</em> meses. Si los cambios
son normales con media <em>m</em> y varianza <em>v</em>, su ángulo es <em>s·m</em> y su largo, e<sup>−s²v/2</sup>.</p>
<p>Leer un camino por lo que le hace a algo que arrastra, en vez de por sus valores, es una idea con nombre: el <em>desarrollo</em> de un camino. Viene de Chen (1957) y está en la base de la teoría de <em>rough paths</em> de Lyons (1998). El promedio de los desarrollos es la función
característica de caminos de Chevyrev y Lyons (2016). Este libro usa la versión más chica de esa idea, con una flecha en el círculo y, en el capítulo 7, en la esfera, y la explica con las preguntas de la econometría.</p>
<p>La serie es el promedio mensual de las mediciones semanales. Faltaban 5 de los 526 meses y se completaron con una línea recta entre los vecinos.</p>
</div>

## Para seguir leyendo

- C. D. Keeling y otros (1976), «Atmospheric carbon dioxide variations at Mauna Loa Observatory, Hawaii», *Tellus* 28.
- K.-T. Chen (1957), «Integration of Paths, Geometric Invariants and a Generalized Baker–Hausdorff Formula», *Annals of Mathematics* 65.
- T. Lyons (1998), «Differential equations driven by rough signals», *Revista Matemática Iberoamericana* 14.
- I. Chevyrev y T. Lyons (2016), «Characteristic functions of measures on geometric rough paths», *The Annals of Probability* 44.

**Los datos.** Dióxido de carbono en Mauna Loa, de C. D. Keeling y T. P. Whorf (2004), de la librería statsmodels, que los declara de dominio público.
