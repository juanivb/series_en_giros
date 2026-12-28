// El núcleo que dibuja las figuras, contra las fórmulas del texto. Correr: node verificaciones/prueba_nucleo.js
const N = require("../sitio/js/nucleo.js");
const M = 20000, T = 40; let fallas = 0;
const ver = (que, a, b, tol) => { const ok = Math.abs(a - b) <= tol; if (!ok) fallas++; console.log((ok ? "bien " : "FALLA") + ` ${que}: ${a.toFixed(4)} contra ${b.toFixed(4)}`); };
for (const tipo of ["parejos", "enormes"]) {
  const e = N.golpes(M, T, 11, tipo);
  for (const phi of [0, 0.8, 0.95, 1]) {
    const f = N.flecha(e.map((r) => N.camino(r, phi)[T]), 0.2);
    ver(`largo ${tipo} memoria ${phi}`, f.largo, N.largoTeorico(phi, T, 0.2, tipo), 0.02);
  }
}
// la tendencia sólo gira: el ángulo es s·mu·N y el largo no cambia
const e = N.golpes(M, T, 12, "parejos"), a = N.flecha(e.map((r) => N.camino(r, 0.8)[T]), 0.2), b = N.flecha(e.map((r) => N.camino(r, 0.8, 0.3)[T]), 0.2);
ver("largo con y sin tendencia", b.largo, a.largo, 1e-12);
ver("ángulo que suma la tendencia", b.angulo - a.angulo, 0.2 * 0.3 * T, 1e-12);
// piso de 120 flechas al azar
const u = N.azar(5); let p = 0; for (let i = 0; i < 4000; i++) p += N.flecha(Array.from({ length: 120 }, () => 2 * Math.PI * u()), 1).largo / 4000;
ver("piso con 120 flechas", p, N.piso(120), 0.002);
// una ventana de N pasos de un paseo se abre N veces más que un paso
const x = N.camino(N.golpes(1, 200000, 13, "parejos")[0], 1), un = N.pasoTipico(x);
ver("apertura de 9 pasos en un paseo", N.abertura(N.flecha(N.ventanas(x, 9, un), 0.3).largo, 0.3), 9, 0.4);
// el puente: la respuesta a un golpe de más, y la suma de sus cuadrados, contra la apertura
for (const phi of [0.8, 1]) {
  const g = N.golpes(1, 15, 14, "parejos")[0], h = Float64Array.from(g); h[0] += 1;
  const x0 = N.camino(g, phi), x1 = N.camino(h, phi); let suma = 0; for (let t = 1; t <= 15; t++) suma += (x1[t] - x0[t]) ** 2;
  ver(`suma de respuestas al cuadrado, memoria ${phi}`, suma, N.apertura(phi, 15, "parejos"), 1e-9);
}
// dos series: la respuesta a un golpe de más, contra la potencia de la matriz
{ const A = [[0.6, 0.3], [0, 0.8]], g = N.golpes(2, 9, 15, "parejos"), h = Float64Array.from(g[1]); h[0] += 1;
  const d = N.camino2(g[0], h, A)[0][4] - N.camino2(g[0], g[1], A)[0][4]; ver("respuesta del pan a la nafta, 3 días", d, N.potencias(A, 3)[3][0][1], 1e-12); ver("y contra el valor del texto", d, 0.444, 1e-9);
  const Z = N.potencias([[0.7, 0.3], [0.1, 0.9]], 200)[200]; ver("dos series atadas: destino del golpe de A", Z[0][0], 0.25, 1e-9); ver("igual en las dos series", Z[0][0] - Z[1][0], 0, 1e-9); }
// la nube de dos series atadas: apertura de cada mezcla, fórmula contra 20.000 parejas
{ const A = [[1, 0], [0.2, 0.8]], K = 20, S = N.nube(A, K), u = N.golpes(M, K, 21, "parejos"), v = N.golpes(M, K, 22, "parejos"), P = u.map((r, i) => { const [x, y] = N.camino2(r, v[i], A); return [x[K], y[K]]; });
  for (const g of [0, 45, 135]) { const a = (g * Math.PI) / 180, t = N.aperturaMezcla(S, a); ver(`apertura de la mezcla a ${g} grados`, N.desvio(P.map(([x, y]) => x * Math.cos(a) + y * Math.sin(a))) ** 2, t, 0.04 * t); } }
// el orden: áreas, alturas y giros de un cuerpo
{ ver("primero una, después la otra: área", N.area([1, 0], [0, 1]), 0.5, 1e-12); ver("al revés: área", N.area([0, 1], [1, 0]), -0.5, 1e-12);
  ver("altura de dos giros sueltos = producto de senos", N.esfera([1, 0], [0, 1], 0.3)[3], Math.sin(0.3) ** 2, 1e-12);
  const q = N.esfera([0.4, -1, 2], [0, 0, 0], 0.3); ver("con una sola serie queda el círculo", q[1], Math.sin(0.3 * 1.4), 1e-12); ver("con una sola serie no hay altura", q[3], 0, 1e-12);
  const [u, v] = N.parejas(M, 12, 31, 1, 0.9), p = (f) => u.reduce((a, r, m) => a + f(r, v[m]) / M, 0), J = require("./cap07.json"); ver("área promedio, un paso de adelanto", p((a, b) => N.area(a, b)), N.areaEsperada((h) => (h === 1 ? 0.9 : 0), 12), 0.12);
  ver("altura promedio contra Python", p((a, b) => N.esfera(a, b, 0.2)[3]), J.esfera["1"].altura, 0.01); ver("película al revés: el área cambia de signo", N.area(Array.from(u[0]).reverse().map((x) => -x), Array.from(v[0]).reverse().map((x) => -x)), -N.area(u[0], v[0]), 1e-9);
  // el libro, con matrices: el ángulo entre los dos finales
  const X = (a) => [[1, 0, 0], [0, Math.cos(a), -Math.sin(a)], [0, Math.sin(a), Math.cos(a)]], Y = (a) => [[Math.cos(a), 0, Math.sin(a)], [0, 1, 0], [-Math.sin(a), 0, Math.cos(a)]], por = (A, B) => A.map((f) => [0, 1, 2].map((j) => f[0] * B[0][j] + f[1] * B[1][j] + f[2] * B[2][j]));
  for (const g of [90, 45, 10]) { const a = (g * Math.PI) / 180, P = por(Y(a), X(a)), Q = por(X(a), Y(a)); let t = 0; for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) t += P[i][j] * Q[i][j]; ver(`libro, giros de ${g} grados`, N.desorden(a), Math.acos((t - 1) / 2), 1e-9); } }
// capítulo 1: el abanico del CO2, contra Python
{ const x = require("fs").readFileSync(__dirname + "/../datos/co2.csv", "utf8").trim().split("\n").slice(1).map((l) => +l.split(",")[1]), J = require("./cap01.json");
  for (const n of [1, 6, 12, 18, 24, 36]) ver(`CO2, largo en ${n} meses`, N.flecha(N.ventanas(x, n, 1), 0.3).largo, J.largo[n], 0.0051); ver("CO2, giro en 12 meses", N.flecha(N.ventanas(x, 12, 1), 0.3).angulo / 0.3, J.giro_en_ppm[12], 0.051); }
// capítulo 2: pasos con y sin memoria, y las series reales, contra Python
{ const J = require("./cap02.json"), A = require("../datos/azar.json"), b = Math.sqrt(2 - 0.09), par = (q) => [[q, 1 - q], [1 - q, q]], f = [0.475, 0.475, 0.025, 0.025], g = [0.025, 0.025, 0.475, 0.475];
  for (const [k, p, P] of [["moneda", [1, -1], par(0.5)], ["envion", [1, -1], par(0.75)], ["rebote", [1, -1], par(0.25)], ["rachas", [0.3, -0.3, b, -b], [f, f, g, g]]]) {
    const z = N.cadena(p, P, 0.3, 24); for (const n of [1, 8, 24]) ver(`${k}, largo exacto a los ${n} pasos`, z[n], J.proporcion[k].z[n], 1e-4); ver(`${k}, simulado a los 24`, N.flecha(N.pasosCadena(M, 24, 51, p, P).map((e) => N.camino(e, 1)[24]), 0.3).largo, z[24], 0.02); }
  const x = { pi: Array.from(N.camino(Float64Array.from(A.pi, (c) => +c - 4.5), 1)), euro: A.euro.x.map((v) => 100 * Math.log(v)) };
  for (const k in x) for (const n of [2, 10, 20]) ver(`${k}, largo en ${n} pasos`, N.flecha(N.ventanas(x[k], n, N.pasoTipico(x[k])), 0.3).largo, J.reales[k].z[n], 0.0051); }
// capítulo 4: los relojes, contra Python
{ const J = require("./cap04.json"), p = require("fs").readFileSync(__dirname + "/../datos/euro_diario.csv", "utf8").trim().split("\n").slice(1).map((l) => 100 * Math.log(+l.split(",")[1])), u = N.pasoTipico(p), x = p.slice(1).map((v, t) => (v - p[t]) / u), q = (r) => N.filtro(x, ...r).map((v) => v * v);
  for (const [k, h] of [["dias", x.map(() => 1)], ["volatilidad", q(require("../datos/volatilidad.json").regla)], ["primera_mitad", q(require("../datos/reloj.json").primera_mitad)]]) N.epocas(x, h, 5, 0.3, 7).forEach((e, i) => ver(`euro, reloj ${k}, época ${i + 1}`, e.apertura, J.euro[k].aperturas[i], 0.0051));
  const v = N.porReloj([1, 2, 3, 4], [1, 1, 2, 1], 2); ver("ventanas de 2 unidades de reloj: cuántas", v.length, 3, 0); ver("la segunda termina cuando el reloj avanzó 3", v[1].dura, 3, 1e-12); ver("y suma 2 + 3", v[1].d, 5, 1e-12);
  const c = require("fs").readFileSync(__dirname + "/../datos/co2.csv", "utf8").trim().split("\n").slice(1).map((l) => +l.split(",")[1]); for (const k of [1, 12]) for (const m of [0, 6, 10]) { const d = []; for (let i = (m + 10) % 12; i + k < c.length; i += 12) d.push(c[i + k] - c[i]); ver(`CO2, giro en ${k} meses desde el mes ${m + 1}`, N.flecha(d, 0.3).angulo / 0.3, J.co2[k][m], 0.0051); } }
// capítulo 5: la flecha de uno y la de todos, y cuántos datos sueltos valen, contra Python
{ const J = require("./cap05.json"), l = require("fs").readFileSync(__dirname + "/../datos/empresas.csv", "utf8").trim().split("\n").slice(1).map((f) => f.split(",").slice(1).map((v) => Math.log(+v))), P = { nivel: l, pasos: l.map((r) => r.slice(1).map((v, t) => v - r[t])) };
  for (const f of [0.5, 0.9, 0.99]) ver(`1000 datos con memoria ${f} valen por`, N.valePor(1000, f), J.vale_1000[f], 0.051);
  for (const k in P) { const v = P[k], todo = v.flat(), g = todo.reduce((a, q) => a + q, 0) / todo.length, u = N.desvio(todo); ver(`empresas, ${k}: parte entre empresas`, 100 * N.entre(v), J.empresas[k].entre, 0.051); v.forEach((r, i) => { const z = N.flecha(r.map((q) => (q - g) / u), 0.7); ver(`${J.empresas.nombres[i]}, ${k}, largo`, z.largo, J.empresas[k].largo_cada_una[i], 0.0051); ver(`${J.empresas.nombres[i]}, ${k}, giro`, (z.angulo * 180) / Math.PI, J.empresas[k].angulos[i], 0.51); }); }
  const h = N.gente(400, 1000, 71, 0.9), m = h.map((r) => r.reduce((a, q) => a + q, 0) / 1000); ver("dispersión del promedio de 1000 datos con memoria 0,9", N.desvio(m), 1 / Math.sqrt(J.vale_1000[0.9]), 0.015); ver("la gente tiene dispersión 1 desde el primer día", N.desvio(N.gente(M, 2, 72, 0.9).map((r) => r[0])), 1, 0.03); }
// capítulo 6: la volatilidad del euro, contra Python
{ const J = require("./cap06.json"), [w, a, b] = require("../datos/volatilidad.json").regla, p = require("fs").readFileSync(__dirname + "/../datos/euro_diario.csv", "utf8").trim().split("\n").slice(1).map((l) => +l.split(",")[1]);
  const c = Array.from({ length: p.length }, (_, t) => 100 * Math.log(p[t])), u = N.pasoTipico(c), x = c.slice(1).map((v, t) => (v - c[t]) / u), m = x.map(Math.abs); ver("euro, paso típico", u, J.euro.paso_tipico, 0.0051);
  for (const h of [1, 20, 60]) { ver(`euro, correlación de los pasos a ${h}`, N.correlacion(x, h), J.euro.pasos[h], 6e-4); ver(`euro, correlación de los tamaños a ${h}`, N.correlacion(m, h), J.euro.tamanos[h], 6e-4); }
  let mayor = 0; for (let t = 20; t <= x.length; t++) mayor = Math.max(mayor, N.porFlecha(x.slice(t - 20, t), 0.5)); ver("euro, volatilidad más alta", mayor, J.euro.mas_agitado[1], 0.0051);
  const v = N.filtro(x, w, a, b), q = x.map((z, t) => z / v[t]), d = N.desvio(q); ver("euro, días locos antes de dividir", m.filter((z) => z > 3).length, J.regla.tres_o_mas[0], 0); ver("y después", q.filter((z) => Math.abs(z) > 3 * d).length, J.regla.tres_o_mas[1], 0);
  const g = N.golpes(1, 200000, 61, "parejos")[0], r = N.regla(g, 0.05, 0.1, 0.85); ver("la regla mantiene la varianza en 1", N.raizCuadrados(r.paso) ** 2, 1, 0.05); }
// capítulo 10: los engaños, contra Python
{ const J = require("./cap10.json"), fs = require("fs"), g = Math.PI / 180, lee = (f, k) => fs.readFileSync(__dirname + "/../datos/" + f, "utf8").trim().split("\n").slice(1).map((l) => +l.split(",")[k]);
  for (const [a, b] of [[350, -10], [190, -170], [180, 180], [360, 0], [45, 45], [725, 5], [0, 0]]) ver(`un giro de ${a} grados se ve como`, N.visto(a * g) / g, b, 1e-9);
  ver("un golpe chico pesa como en la varianza", N.peso(0.1, 0.5), 0.01, 1e-5); ver("el tope", N.peso(Math.PI / 0.5, 0.5), J.peso.tope, 1e-9); ver("una vuelta entera no pesa", N.peso((2 * Math.PI) / 0.5, 0.5), 0, 1e-9); ver("el día mayor del euro", N.peso(J.peso.dia_mayor[1], 0.5), J.peso.dia_mayor[3], 0.51);
  const m = lee("manchas.csv", 1), d = m.slice(1).map((v, t) => v - m[t]), u = N.desvio(d), y = d.map((v) => v / u), r = y.slice().reverse().map((v) => -v), ab = (x, n) => N.abertura(N.flecha(N.ventanas(N.camino(x, 1), n, 1), 0.4).largo, 0.4);
  for (const n of [1, 5, 11]) { ver(`manchas, apertura en ${n} años`, ab(y, n), J.manchas.apertura[n][0], 0.051); ver(`y al revés, en ${n} años`, ab(r, n), ab(y, n), 1e-9); }
  const x = N.golpes(1, 400, 91, "parejos")[0], c = N.camino(Array.from(x, (v) => (v - x.reduce((a, q) => a + q, 0) / 400) / N.desvio(x)), 1), A = (n) => N.abertura(N.flecha(N.ventanas(c, n, 1), 0.3).largo, 0.3); ver("cuánto se aparta un largo, por los dos caminos", N.aparte(x, [7], 0.3)[0], Math.log(A(7) / 7 / A(1)), 1e-9);
  const z = N.mezclar(d, N.azar(5)); ver("mezclar no cambia los números", z.slice().sort((a, b) => a - b).reduce((a, v, i) => a + Math.abs(v - d.slice().sort((p, q) => p - q)[i]), 0), 0, 1e-12); }
// los números que se muestran
for (const [x, d, t] of [[-0.2, , "−0,20"], [-0.198, , "−0,20"], [-0.001, , "0,00"], [0, , "0,00"], [-0.4, 0, "0"], [-0.6, 0, "−1"], [1.255, 1, "1,3"], [-0.04, 1, "0,0"], [12.5, 2, "12,50"]]) {
  const ok = N.num(x, d) === t; if (!ok) fallas++; console.log((ok ? "bien " : "FALLA") + ` se escribe ${x}: ${N.num(x, d)}`); }
console.log(fallas ? `${fallas} fallas` : "todo bien"); process.exit(fallas ? 1 : 0);
