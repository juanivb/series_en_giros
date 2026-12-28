<p class="pregunta">Si ya viste todo lo que pasó, ¿podés adivinar lo que viene?</p>

Tirás una moneda. Si sale cara, ganás un peso; si sale ceca, perdés uno. Vas anotando dos cosas: qué salió en cada tirada y cuánta plata llevás.

<div class="figura" data-figura="moneda"></div>

<p class="pie">A la izquierda, cada tirada: para arriba, cara; para abajo, ceca. A la derecha, el saldo, que es la suma de todas las tiradas hasta ahí. Es una simulación.</p>

La lista de la izquierda es **ruido blanco**: ninguna tirada sabe nada de las anteriores. La de la derecha es un **paseo al azar**: el valor de hoy es el de ayer más una tirada nueva.

<div class="formula">saldo de hoy = saldo de ayer + tirada de hoy</div>

Son la misma información, contada por los pasos y contada por los lugares, como en el [capítulo 1](01_una_serie_es_un_camino.html). Pero no se parecen en nada. La primera es un zumbido. La segunda sube, se derrumba, hace una meseta. Parece que cuenta una
historia.

Apretá «Otra tanda» varias veces. Las historias cambian y la moneda es siempre la misma.

## Adiviná

Acá tenés un saldo que ya va por la tirada 40. ¿Qué hace en la próxima?

<div class="figura" data-figura="adivinar"></div>

<p class="pie">En gris, lo que ya había pasado. En color, desde que empezaste a apostar.</p>

Probá la estrategia que quieras: seguir la corriente, apostar a que se da vuelta, elegir siempre lo mismo. Todas aciertan más o menos la mitad, porque la moneda no mira el dibujo. Si en 20 intentos acertaste 13, no es talento: al azar, el 96 % de las veces se aciertan entre 6 y 14.

De ahí sale una regla que se usa todo el tiempo: en un paseo al azar, **el mejor pronóstico para mañana es el valor de hoy**.

## Cuánto se aleja

Que no se pueda adivinar para dónde va no quiere decir que no se sepa nada. Se sabe cuánto suele alejarse.

<div class="figura" data-figura="cono"></div>

<p class="pie">120 personas tiran su moneda. A la izquierda, las tiradas; a la derecha, los saldos. La línea de trazos es la raíz cuadrada de la cantidad de tiradas.</p>

El ruido no va a ningún lado. El paseo sí, pero despacio, porque muchas tiradas se cancelan entre ellas. A las 25 está típicamente a 5 del comienzo; a las 100, a 10. **Para alejarse el doble necesita cuatro veces más pasos.** Es la regla de la raíz cuadrada.

Esa distancia típica tiene nombre: es el **desvío**. Se mira cuán lejos está cada valor del promedio, se eleva al cuadrado, se promedia y se saca la raíz. Si no sacás la raíz, te queda la **varianza**. Acá la varianza crece pareja, uno por paso, y en el [capítulo 3](03_memoria_y_raiz_unitaria.html) la vamos a ver dibujada: es la **apertura** del abanico.

Al desvío de los pasos de una serie lo vamos a llamar **paso típico**. Sirve de unidad, para poder comparar series que se miden en cosas distintas.

## La flecha se achica siempre en la misma proporción

Ahora el dibujo del libro. Cada cara gira la flecha para un lado; cada ceca, para el otro.

Imaginate muchísimos jugadores. Antes de empezar, todas las flechas apuntan a la derecha. Sale la primera tirada: la mitad gira para arriba y la otra mitad, para abajo. El promedio sigue apuntando a la derecha, pero quedó más corto.

<div class="figura" data-figura="partir"></div>

<p class="pie">En gris, las dos mitades; en color, su promedio, que cae justo en el medio. A la derecha, cuánto mide el promedio después de cada tirada.</p>

En la segunda tirada, cada mitad se vuelve a partir en dos y pierde la misma fracción. Y así siempre. Con la sonda en 0,3, cada tirada deja el 95,5 % de lo que había. Después de 20, la flecha mide 0,40.

<div class="formula">largo después de N pasos = (largo después de uno)<sup>N</sup></div>

Fijate qué hizo falta para que saliera así: que cada flecha se parta en dos mitades iguales **sin importar cómo llegó hasta ahí**. Eso es no tener memoria.

<div class="definicion">
<p><strong>Con la cuenta.</strong> Una serie es ruido blanco si su promedio y su dispersión no cambian y ningún valor tiene **correlación** con otro: cuando uno es alto, el otro no tiende a ser ni más alto ni más bajo. Un paseo al azar es la suma acumulada de un ruido blanco.</p>
<p><strong>Con el dibujo.</strong> Una serie es un paseo al azar si cada paso achica la flecha promedio en la misma proporción.</p>
</div>

Las dos definiciones no son idénticas. La del dibujo pide un poco más, y ahora vas a ver qué.

### Cuatro maneras de dar pasos

<div class="figura" data-figura="proporcion"></div>

<p class="pie">Simulación con 3000 series, de las que se dibujan 120 flechas. La curva es la cuenta exacta; la línea de puntos, lo que mediría la flecha si cada paso le sacara siempre lo mismo.</p>

- **Una moneda.** La flecha va pegada a la línea de puntos.
- **Con envión.** Tres de cada cuatro veces el paso repite al anterior. Los pasos empujan juntos y el abanico se abre más rápido: a los 20 pasos la flecha mide 0,04 en lugar de 0,40.
- **Que rebotan.** Tres de cada cuatro veces el paso se da vuelta. Los pasos se cancelan y el abanico se abre menos: a los 20 mide 0,73.
- **En rachas.** Hay épocas tranquilas, de pasos chicos, y épocas agitadas, de pasos grandes. El signo es siempre una moneda.

Esta última es la interesante. La correlación se mide con un número, que dice cuánto se parece cada paso al anterior: 1 si lo repite, 0 si no tiene nada que ver, −1 si lo invierte. En las rachas da cero, así que con la primera definición son ruido blanco. Pero la flecha se aparta de la línea: a los 20 pasos mide 0,48. No
podés adivinar para dónde va el próximo paso, y sí podés adivinar si va a ser grande. Todavía hay memoria, y está en el tamaño. De eso trata el [capítulo 6](06_volatilidad.html).

## Con datos reales

Con una serie sola hacemos lo del capítulo 1: la cortamos en tramos y cada tramo da una flecha. Para saber cuánto puede apartarse de la línea por pura casualidad, mezclamos los pasos mil veces y repetimos la cuenta. La franja gris muestra dónde caen 95 de cada 100 mezclas.

<div class="figura" data-figura="reales"></div>

<p class="pie">Arriba, la serie. Abajo, las flechas de todos los tramos y cuánto mide el promedio según el largo del tramo. Sonda: 0,3 por paso típico.</p>

- **Los decimales de π.** Son los primeros mil, y a cada uno le restamos 4,5 para que suban tanto como bajan. No tienen nada de azar: están fijos desde siempre y cualquiera puede calcularlos. Sin embargo, la flecha no sale de la franja.
- **El euro.** Cuántos dólares valía cada semana desde 1999. Sigue la línea casi exacto: a las 10 semanas mide 0,63, y sin memoria mediría 0,64. En 1983, Meese y Rogoff mostraron que los modelos económicos de la época no pronosticaban el tipo de cambio mejor que la regla de arriba: «mañana, lo mismo que hoy».
- **El producto de Estados Unidos.** Es lo que los diarios llaman PBI: todo lo que el país produce, trimestre por trimestre. Tiene envión: los buenos trimestres vienen seguidos. A los 8 trimestres mide 0,50, y sin memoria mediría 0,70. El abanico además gira, porque la economía crece: es la tendencia, y no cambia el largo.
- **El dióxido de carbono.** Baja, y a los 12 meses vuelve a 0,99. Son las estaciones del capítulo 1. Lejísimos de un paseo al azar.

### La prueba de siempre

Lo habitual es calcular la correlación de cada paso con el anterior y ver si pasa de cierto límite, que depende de cuántos datos hay. La prueba de Ljung y Box (1978) junta varias correlaciones, acá las diez primeras, en un solo número: la chance de ver algo así si no hubiera memoria. Si es muy chica, hay memoria.

| los pasos de | correlación | límite | Ljung y Box | ¿hay memoria? |
|---|---|---|---|---|
| los decimales de π | −0,04 | 0,06 | 0,79 | no se ve |
| el euro | 0,01 | 0,05 | 0,61 | no se ve |
| el producto de EE. UU. | 0,30 | 0,14 | 0,0001 | sí |
| el dióxido de carbono | 0,70 | 0,09 | menos de 0,0001 | sí |

Dice lo mismo que el dibujo.

## ¿Conviene medir más seguido?

Te pesás todos los meses. ¿Sabrías más si te pesaras todos los días? Depende de qué quieras saber.

<div class="figura" data-figura="seguido"></div>

<p class="pie">Cada punto es una de 60 series simuladas. La verdad es la misma para todas y está marcada con una raya: apertura 1 por año (la varianza de lo que se mueve en un año) y tendencia 0,5 por año. El punto es lo que calcularía alguien que sólo tiene esa serie. Los errores que da el texto salen de 2000 series; con estas 60 cambian un poco.</p>

Dejá la duración en un año y medí cada vez más seguido. Los puntos de la izquierda se juntan alrededor de la raya: midiendo cada cuatro semanas, el error típico de la apertura es 0,42; midiendo todos los días, 0,08. Los de la derecha **no se mueven ni un milímetro**. El error de la tendencia es 0,99 en los dos casos.

Tiene su lógica. La tendencia es cuánto subió la serie de punta a punta, dividido por el tiempo, y lo que pasó en el medio no entra en la cuenta. Para conocerla mejor no hay que mirar más seguido, hay que mirar **más años**: con 16, el error baja a 0,25.

O sea: medir todos los días te dice mejor cuánto varía tu peso, pero no si estás adelgazando.

### Hasta el infinito

¿Y si los pasos se hacen infinitamente chicos? El paseo se queda sin escalones y se convierte en el **movimiento browniano**: el temblor de un grano de polvo en el agua, que Einstein explicó en 1905.

En el camino, **la forma del paso se borra**. Con la sonda en 1, una sola tirada grande deja la flecha en 0,540. Si la cambiás por 4 tiradas más chicas, queda en 0,593; con 16, en 0,603; con 364, en 0,606. La **campana**, esa curva con muchos valores cerca del medio y muy pocos lejos, da 0,607. Da igual con qué moneda empezaste: lo único que queda es
cuánto varía. Por eso la campana aparece en todos lados.

Hay una excepción, que son los saltos. Si cada tanto hay un golpe enorme, cortar el tiempo más fino no lo achica.

## Dónde engaña el dibujo

**El azar parece tener forma.** En 200 tiradas de una moneda, el 97 % de las veces hay una racha de seis iguales o más. Y en 36 de cada 100 tandas el saldo pasa casi todo el tiempo (el 90 % o más) del mismo lado del cero. Antes de explicar una subida, conviene ver cuántas así salen de una moneda.

**Impredecible no es lo mismo que sin causa.** Los decimales de π tienen la causa más firme que existe. «Ruido blanco» quiere decir que el pasado no ayuda, no que las cosas pasen porque sí.

**No ver memoria no prueba que no haya.** Con 200 datos y una memoria chica, de 0,1, la correlación pasa el límite sólo el 25 % de las veces. Estar adentro de la franja quiere decir que podría ser un paseo al azar, no que lo sea.

**Medir demasiado seguido mide la balanza.** Si te pesás cada minuto, lo que cambia de una vez a la otra es el error del aparato, no vos. Lo de los pasos infinitamente chicos es una idea; los datos tienen un piso.

**Dos paseos al azar pueden parecerse mucho** sin tener nada que ver. Está en el [capítulo 8](08_dos_series_y_cointegracion.html).

## En resumen

| | con la cuenta | con el dibujo |
|---|---|---|
| ruido blanco | valores sin correlación | cada paso gira sin mirar atrás |
| paseo al azar | la suma de un ruido blanco | la flecha se achica siempre en la misma proporción |
| cuánto se aleja | como la raíz cuadrada del tiempo | la apertura crece uno por paso |
| envión o rebote | correlación positiva o negativa | se achica más rápido o más despacio |
| rachas | correlación cero, pero no independientes | se aparta de la línea |
| medir más seguido | mejora la varianza | mejora el largo, no el ángulo |
| medir más años | mejora las dos | mejora las dos |

## Para probar

1. Una moneda salió cara seis veces seguidas. ¿Qué es más probable en la próxima?
2. ¿Cuántas tiradas hacen falta para que el saldo esté típicamente a 30 del comienzo?
3. En la figura de la flecha que se parte, buscá la sonda con la que una sola tirada la deja en cero. ¿Por qué pasa?
4. La temperatura de cada día, ¿es ruido blanco? ¿Y un paseo al azar?
5. Alguien mide la temperatura cada segundo durante un mes y dice que con tantos millones de datos puede saber si el clima se calienta. ¿Qué le contestás?

<details>
<summary>Ver las respuestas</summary>

1. Ninguna de las dos: la moneda no se acuerda.
2. 900, porque la raíz de 900 es 30.
3. Con 1,57, que es un cuarto de vuelta. La mitad apunta para arriba y la mitad para abajo, y se cancelan.
4. Ninguna de las dos. La de hoy se parece a la de ayer, así que no es ruido. Y siempre vuelve a lo normal de la época, así que tampoco es un paseo.
5. Que sabe mucho de cómo varía la temperatura en ese mes y casi nada de la tendencia. Para eso hacen falta años.

</details>

<div class="nota">
<p><strong>Nota técnica.</strong> Si los pasos son independientes y tienen todos la misma distribución, la función característica de la suma es el producto de las de cada paso: z<sub>N</sub> = z<sub>1</sub><sup>N</sup>. Con una moneda, z<sub>1</sub> = cos <em>s</em>. Al revés no alcanza: que se cumpla con una sonda no prueba que los pasos sean independientes.
La definición de la cuenta es la del ruido blanco <em>débil</em>; la del dibujo se acerca a la del <em>estricto</em>. En las rachas, los pasos miden 0,3 o 1,38 y la época cambia una de cada veinte veces.</p>
<p>La apertura de la última figura se calcula con las flechas de los pasos y una sonda que crece como la raíz de la cantidad de mediciones. Todorov y Tauchen (2012) usan esa misma flecha para medir la volatilidad con datos muy frecuentes; Jacod y Todorov (2014), para que los saltos no la ensucien. Que la tendencia no mejora está en Merton (1980).</p>
<p>De los decimales de π se calcularon billones y parecen ruido blanco, pero nadie demostró que lo sean siempre.</p>
</div>

## Para seguir leyendo

- K. Pearson (1905), «The Problem of the Random Walk», *Nature* 72. De ahí viene el nombre.
- A. Einstein (1905), «Über die von der molekularkinetischen Theorie der Wärme geforderte Bewegung von in ruhenden Flüssigkeiten suspendierten Teilchen», *Annalen der Physik* 322.
- G. M. Ljung y G. E. P. Box (1978), «On a measure of lack of fit in time series models», *Biometrika* 65.
- R. C. Merton (1980), «On estimating the expected return on the market», *Journal of Financial Economics* 8.
- R. A. Meese y K. Rogoff (1983), «Empirical exchange rate models of the seventies», *Journal of International Economics* 14.
- V. Todorov y G. Tauchen (2012), «The Realized Laplace Transform of Volatility», *Econometrica* 80.
- J. Jacod y V. Todorov (2014), «Efficient estimation of integrated volatility in presence of infinite variation jumps», *The Annals of Statistics* 42.

**Los datos.** Los dólares por euro son de la Reserva Federal de Estados Unidos (informe H.10), que los publica como dominio público y pide que se la cite. El producto y el dióxido de carbono vienen con la librería statsmodels, que también los declara de dominio público. Los decimales de π los calculamos.
