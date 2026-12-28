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
// los números que se muestran
for (const [x, d, t] of [[-0.2, , "−0,20"], [-0.198, , "−0,20"], [-0.001, , "0,00"], [0, , "0,00"], [-0.4, 0, "0"], [-0.6, 0, "−1"], [1.255, 1, "1,3"], [-0.04, 1, "0,0"], [12.5, 2, "12,50"]]) {
  const ok = N.num(x, d) === t; if (!ok) fallas++; console.log((ok ? "bien " : "FALLA") + ` se escribe ${x}: ${N.num(x, d)}`); }
console.log(fallas ? `${fallas} fallas` : "todo bien"); process.exit(fallas ? 1 : 0);
