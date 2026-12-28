# Guía de estilo

## Tres reglas

1. **Se empieza por el fenómeno.** z es el dibujo, no la teoría.
2. **La definición de siempre va al lado del dibujo**, con su nombre y su fuente. Si algo ya tiene nombre (razón de varianzas, función característica), se dice.
3. **No se promete que z mida mejor.** Cada capítulo tiene una sección «Dónde engaña el dibujo» y dice qué herramienta clásica se usa para decidir.

## Orden de un capítulo

Pregunta en una frase · el fenómeno, con un ejemplo cotidiano · la cuenta mínima · el dibujo · la definición, dos veces (con la cuenta y con el dibujo) · con datos reales · dónde engaña ·
resumen en tabla · para probar, con respuestas · nota técnica · para seguir leyendo.

## Escritura

Castellano rioplatense, de vos. Lector que empieza de cero. Frases cortas, una idea por párrafo. Coma decimal. Los términos técnicos se definen la primera vez que aparecen.
Todo número del texto sale de un script de `verificaciones/`.

## Palabras y símbolos

| | |
|---|---|
| golpe | e_t, lo nuevo que entra en cada paso |
| memoria | φ, la parte de ayer que pasa a hoy |
| sonda | s, cuánto gira la flecha por unidad (la mitad de ξ en los textos técnicos) |
| flecha promedio | z; su largo es la dispersión y su ángulo, la tendencia |
| apertura | −2·ln(largo)/s²; con golpes normales es la varianza |
| abanico | todas las flechas juntas |
| tramo | un pedazo de la serie, de N pasos; cada uno da una flecha. Siempre se dice así |
| ventana | sólo la que se corre: los últimos veinte pasos del capítulo 6 |
| desvío, varianza, paso típico | se definen en el capítulo 2; paso típico es el desvío de los pasos |
| el producto | el PBI; se aclara en el capítulo 2 |
| la de uno y la de todos | la flecha promedio de una sola historia, y la de muchas juntas, que es el promedio de aquéllas |
| barajar | desordenar los pasos y volver a mirar, para saber si lo que se ve depende del orden |
| reloj | lo que mide cuánto dura un tramo: días, meses, páginas, volatilidad acumulada |
| área | la panza del camino de dos series; positiva si la primera va antes |
| altura | lo que la flecha promedio se despega del piso en la esfera; anota el orden |
| respuesta | lo que queda de un golpe *h* pasos después; hace girar el abanico, y su cuadrado es lo que lo abre |

## Figuras

- Azul: lo que olvida. Naranja: lo que queda. Gris: cada serie suelta. Violeta y verde: dos series o dos clases de golpes. El color nunca es la única pista: hay título o leyenda.
- Nada se mueve solo. La animación arranca con un botón.
- Todo mando tiene rótulo y valor; todo lienzo, una descripción que se actualiza.
- Lo simulado se dice que es simulado. Si una semilla se eligió, se dice cómo.
- Se revisan en claro, en oscuro y en celular.
