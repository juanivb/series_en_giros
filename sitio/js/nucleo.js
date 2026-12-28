// Núcleo de cálculo: funciones puras, sin dibujo. Lo usan las figuras (navegador) y las pruebas (node).
(function (raiz) {
  "use strict";
  // Azar con semilla: la misma semilla da siempre las mismas series, así el texto puede hablar de lo que se ve.
  function azar(semilla) {
    let a = semilla >>> 0;
    return function () {
      a = (a + 0x6d2b79f5) >>> 0;
      let t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  const normal = (u) => Math.sqrt(-2 * Math.log(1 - u())) * Math.cos(2 * Math.PI * u());
  const cauchy = (u) => Math.tan(Math.PI * (u() - 0.5));
  const ESCALA_CAUCHY = 0.1;

  // M filas de T golpes. tipo: "parejos" (normales, desvío 1) o "enormes" (Cauchy, escala 0,1: no tienen varianza).
  function golpes(M, T, semilla, tipo) {
    const u = azar(semilla), f = [];
    for (let m = 0; m < M; m++) {
      const r = new Float64Array(T);
      for (let t = 0; t < T; t++) r[t] = tipo === "enormes" ? ESCALA_CAUCHY * cauchy(u) : normal(u);
      f.push(r);
    }
    return f;
  }
  // x_t = phi·x_{t-1} + e_t, con x_0 = 0. La deriva suma mu·t (con phi = 1 es la deriva del paseo; con phi < 1, una tendencia).
  function camino(e, phi, mu) {
    const x = new Float64Array(e.length + 1);
    let y = 0;
    for (let t = 0; t < e.length; t++) { y = phi * y + e[t]; x[t + 1] = y + (mu || 0) * (t + 1); }
    return x;
  }
  // Dos series: x_t = A·x_{t-1} + (e1_t, e2_t), desde cero. Devuelve [serie 1, serie 2].
  function camino2(e1, e2, A) {
    const x = new Float64Array(e1.length + 1), y = new Float64Array(e1.length + 1);
    for (let t = 0; t < e1.length; t++) { x[t + 1] = A[0][0] * x[t] + A[0][1] * y[t] + e1[t]; y[t + 1] = A[1][0] * x[t] + A[1][1] * y[t] + e2[t]; }
    return [x, y];
  }
  // A^h para h = 0..H: en la fila i y la columna j, la respuesta de la serie i al golpe j, h pasos después.
  function potencias(A, H) {
    const o = [[[1, 0], [0, 1]]];
    for (let h = 1; h <= H; h++) { const p = o[h - 1]; o.push([0, 1].map((i) => [0, 1].map((j) => A[i][0] * p[0][j] + A[i][1] * p[1][j]))); }
    return o;
  }
  // Cómo se reparten N pasos de dos series con golpes de tamaño 1: varianzas y covarianza [xx, xy, yy]. Con el ángulo da la apertura de cada mezcla.
  function nube(A, N) {
    let a = 0, b = 0, c = 0; for (const P of potencias(A, N - 1)) { a += P[0][0] ** 2 + P[0][1] ** 2; b += P[0][0] * P[1][0] + P[0][1] * P[1][1]; c += P[1][0] ** 2 + P[1][1] ** 2; }
    return [a, b, c];
  }
  const aperturaMezcla = (S, ang) => S[0] * Math.cos(ang) ** 2 + 2 * S[1] * Math.cos(ang) * Math.sin(ang) + S[2] * Math.sin(ang) ** 2;
  // Flecha promedio de una lista de desplazamientos: gira s radianes por unidad.
  function flecha(desplazamientos, s) {
    let c = 0, k = 0;
    for (const d of desplazamientos) { c += Math.cos(s * d); k += Math.sin(s * d); }
    const n = desplazamientos.length;
    c /= n; k /= n;
    return { c, k, largo: Math.hypot(c, k), angulo: Math.atan2(k, c) };
  }
  // Lo que predice la teoría para el largo, partiendo de x_0 = 0.
  function apertura(phi, N, tipo) {           // varianza (parejos) o escala (enormes) del desplazamiento
    if (tipo === "enormes") return ESCALA_CAUCHY * (phi === 1 ? N : (1 - Math.pow(phi, N)) / (1 - phi));
    return phi === 1 ? N : (1 - Math.pow(phi, 2 * N)) / (1 - phi * phi);
  }
  const largoTeorico = (phi, N, s, tipo) =>
    tipo === "enormes" ? Math.exp(-s * apertura(phi, N, tipo)) : Math.exp((-s * s * apertura(phi, N, tipo)) / 2);
  // Piso: lo que mide en promedio la flecha de M flechas al azar.
  const piso = (M) => Math.sqrt(Math.PI / (4 * M));
  // Una sola serie: todos los desplazamientos de N pasos, en unidades del paso típico.
  function pasoTipico(x) {
    const n = x.length - 1; let m = 0, v = 0;
    for (let t = 0; t < n; t++) m += (x[t + 1] - x[t]) / n;
    for (let t = 0; t < n; t++) v += Math.pow(x[t + 1] - x[t] - m, 2) / n;
    return Math.sqrt(v);
  }
  function ventanas(x, N, unidad) {
    const d = [];
    for (let t = 0; t + N < x.length; t++) d.push((x[t + N] - x[t]) / unidad);
    return d;
  }
  const abertura = (largo, s) => (-2 * Math.log(largo)) / (s * s);
  function desvio(v) {
    let m = 0, q = 0;
    for (const a of v) m += a / v.length;
    for (const a of v) q += (a - m) * (a - m) / v.length;
    return Math.sqrt(q);
  }
  // Número con coma decimal y signo menos tipográfico. Dos decimales si no se pide otra cosa; nunca "−0,00".
  function num(x, d) {
    const t = x.toFixed(d === undefined ? 2 : d);
    return (Number(t) === 0 ? t.replace("-", "") : t).replace(".", ",").replace("-", "−");
  }
  const N = { num, azar, normal, cauchy, golpes, camino, camino2, potencias, nube, aperturaMezcla, flecha, apertura, largoTeorico, piso, pasoTipico, ventanas, abertura, desvio, ESCALA_CAUCHY };
  if (typeof module !== "undefined" && module.exports) module.exports = N; else raiz.Nucleo = N;
})(typeof window !== "undefined" ? window : globalThis);
