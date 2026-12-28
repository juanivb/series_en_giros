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
  // Parejas en las que una serie va antes: la segunda copia a la primera con d pasos de demora (d negativo: al revés), con parecido c.
  function parejas(M, T, semilla, d, c) {
    const D = Math.abs(d), e = golpes(M, T + D, semilla, "parejos"), n = golpes(M, T, semilla + 1000, "parejos"), q = Math.sqrt(1 - c * c);
    const antes = e.map((r) => r.subarray(D)), despues = e.map((r, m) => n[m].map((v, t) => c * r[t] + q * v));
    return d >= 0 ? [antes, despues] : [despues, antes];
  }
  // Área entre el camino de los pasos (u, v) y la recta que une sus puntas. Positiva si la primera va antes.
  function area(u, v, n) {
    let x = 0, y = 0, a = 0; for (let t = 0; t < (n === undefined ? u.length : n); t++) { a += (x * v[t] - y * u[t]) / 2; x += u[t]; y += v[t]; }
    return a;
  }
  // Giros en la esfera: cada paso gira s·u alrededor del eje de la primera y s·v alrededor del de la segunda. Devuelve [w, i, j, k]; k es la altura.
  function esfera(u, v, s, n) {
    let w = 1, i = 0, j = 0, k = 0;
    for (let t = 0; t < (n === undefined ? u.length : n); t++) {
      const m = Math.hypot(u[t], v[t]), c = Math.cos(s * m), e = m > 0 ? Math.sin(s * m) / m : 0, a = e * u[t], b = e * v[t];
      [w, i, j, k] = [w * c - i * a - j * b, w * a + i * c - k * b, w * b + j * c + k * a, k * c + i * b - j * a];
    }
    return [w, i, j, k];
  }
  // Área promedio en N pasos, a partir de la correlación corrida r(h): h > 0 compara a la primera con lo que hace la segunda h pasos después.
  function areaEsperada(r, N) { let a = 0; for (let h = 1; h < N; h++) a += ((N - h) * (r(h) - r(-h))) / 2; return a; }
  // Dos giros iguales de un cuerpo, en los dos órdenes: ángulo entre los dos finales.
  const desorden = (a) => 4 * Math.asin(Math.sin(a / 2) ** 2);
  // Pasos que dependen del anterior: hay unos pocos pasos posibles y P[i][j] es la chance de pasar del i al j. Largo exacto de la flecha promedio, de 0 a N.
  function cadena(pasos, P, s, N) {
    const K = pasos.length, giro = (c, k, j) => [c * Math.cos(s * pasos[j]) - k * Math.sin(s * pasos[j]), c * Math.sin(s * pasos[j]) + k * Math.cos(s * pasos[j])], largo = (v) => Math.hypot(v.reduce((a, q) => a + q[0], 0), v.reduce((a, q) => a + q[1], 0));
    let v = pasos.map((_, j) => giro(1 / K, 0, j)); const z = [1, largo(v)];
    while (z.length <= N) { v = pasos.map((_, j) => giro(v.reduce((a, q, i) => a + q[0] * P[i][j], 0), v.reduce((a, q, i) => a + q[1] * P[i][j], 0), j)); z.push(largo(v)); }
    return z;
  }
  function pasosCadena(M, T, semilla, pasos, P) {
    const u = azar(semilla), sale = (f) => { let q = u(), j = 0; while (j < f.length - 1 && q >= f[j]) q -= f[j++]; return j; };
    return Array.from({ length: M }, () => { let i = Math.floor(u() * pasos.length); return Float64Array.from({ length: T }, (_, t) => { if (t) i = sale(P[i]); return pasos[i]; }); });
  }
  // Volatilidad. La regla: vol² de mañana = fijo + hoy·paso² + antes·vol². Con golpes arma la serie; con pasos ya dados, calcula la volatilidad de cada uno.
  function regla(golpes, fijo, hoy, antes) {
    let h = hoy + antes < 1 ? fijo / (1 - hoy - antes) : 1; const paso = [], vol = [];
    for (const e of golpes) { const v = Math.sqrt(h); vol.push(v); paso.push(v * e); h = fijo + hoy * v * v * e * e + antes * h; }
    return { paso, vol };
  }
  function filtro(x, fijo, hoy, antes) { let h = x.reduce((a, q) => a + q * q, 0) / x.length; return x.map((p) => { const v = Math.sqrt(h); h = fijo + hoy * p * p + antes * h; return v; }); }
  // Lo mismo sin regla, con los W pasos anteriores: la raíz del promedio de los cuadrados y la raíz de la apertura de sus flechas. El lugar t usa los pasos t−W … t−1.
  const raizCuadrados = (v) => Math.sqrt(v.reduce((a, q) => a + q * q, 0) / v.length), porFlecha = (v, s) => Math.sqrt(abertura(flecha(v, s).largo, s));
  function correlacion(x, h) { const m = x.reduce((a, q) => a + q, 0) / x.length; let c = 0, v = 0; for (let t = 0; t < x.length; t++) { v += (x[t] - m) ** 2; if (t >= h) c += (x[t] - m) * (x[t - h] - m); } return c / v; }
  // Relojes: dura[t] dice cuánto avanza el reloj en el paso t. Ventanas que arrancan en cada paso y terminan cuando el reloj avanzó K.
  function porReloj(x, dura, K) {
    const X = [0], T = [0], o = []; x.forEach((p, i) => { X.push(X[i] + p); T.push(T[i] + dura[i]); });
    for (let t = 0, f = 0; t < x.length; t++) { while (f <= x.length && T[f] < T[t] + K - 1e-9) f++; if (f > x.length) break; o.push({ ini: t, fin: f, d: X[f] - X[t], dura: T[f] - T[t] }); }
    return o;
  }
  // E épocas con la misma cantidad de pasos: en cada una, sus ventanas, la flecha promedio y la apertura por unidad de reloj.
  function epocas(x, dura, K, s, E) {
    const v = porReloj(x, dura, K);
    return Array.from({ length: E }, (_, i) => { const a = Math.round((i * x.length) / E), b = Math.round(((i + 1) * x.length) / E), w = v.filter((q) => q.ini >= a && q.fin <= b), z = flecha(w.map((q) => q.d), s); return { a, b, d: w.map((q) => q.d), z, apertura: abertura(z.largo, s) / (w.reduce((c, q) => c + q.dura, 0) / w.length) }; });
  }
  // Muchas historias de la misma regla: M filas de T días, con memoria phi y dispersión 1 desde el primer día.
  function gente(M, T, semilla, phi) {
    const q = Math.sqrt(1 - phi * phi); return golpes(M, T, semilla, "parejos").map((r) => { for (let t = 1; t < T; t++) r[t] = phi * r[t - 1] + q * r[t]; return r; });
  }
  // Cuántos datos sueltos valen n datos con memoria phi, para conocer el promedio.
  function valePor(n, phi) { let a = 0, p = 1; for (let h = 1; h < n; h++) { p *= phi; a += (1 - h / n) * p; } return n / (1 + 2 * a); }
  // De todo lo que varía una tabla (una fila por historia), qué parte es diferencia entre los promedios de las filas.
  function entre(filas) { const m = (v) => v.reduce((a, q) => a + q, 0) / v.length, todo = filas.flatMap((f) => Array.from(f)), g = m(todo); return m(filas.map((f) => (m(Array.from(f)) - g) ** 2)) / m(todo.map((q) => (q - g) ** 2)); }
  // Los engaños. Lo que se ve de un giro cuando sólo se miran el principio y el final: entre −π (sin incluirlo) y π.
  const visto = (a) => a - 2 * Math.PI * Math.ceil((a - Math.PI) / (2 * Math.PI) - 1e-12);
  // Cuánto pesa un golpe en la apertura. Con golpes chicos es x², como en la varianza; nunca pasa de 4/s².
  const peso = (x, s) => (2 * (1 - Math.cos(s * x))) / (s * s);
  function mezclar(x, u) { const y = Array.from(x); for (let i = y.length - 1; i > 0; i--) { const j = Math.floor(u() * (i + 1)); [y[i], y[j]] = [y[j], y[i]]; } return y; }
  // Cuánto se aparta cada largo de lo que daría un paseo al azar: ln(apertura en N pasos / N veces la de uno), con los pasos centrados y de dispersión 1.
  function aparte(x, largos, s) {
    const n = x.length, m = x.reduce((a, q) => a + q, 0) / n, u = desvio(x), C = [1], K = [0]; let a = 0; for (const v of x) { a += (s * (v - m)) / u; C.push(Math.cos(a)); K.push(Math.sin(a)); }
    const ab = (N) => { let c = 0, k = 0; for (let t = 0; t + N <= n; t++) { c += C[t + N] * C[t] + K[t + N] * K[t]; k += K[t + N] * C[t] - C[t + N] * K[t]; } return abertura(Math.hypot(c, k) / (n - N + 1), s); }, uno = ab(1);
    return largos.map((N) => Math.log(ab(N) / N / uno));
  }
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
  const N = { num, azar, normal, cauchy, golpes, camino, camino2, potencias, nube, aperturaMezcla, parejas, area, esfera, areaEsperada, desorden, cadena, pasosCadena, regla, filtro, raizCuadrados, porFlecha, correlacion, porReloj, epocas, gente, valePor, entre, visto, peso, mezclar, aparte, flecha, apertura, largoTeorico, piso, pasoTipico, ventanas, abertura, desvio, ESCALA_CAUCHY };
  if (typeof module !== "undefined" && module.exports) module.exports = N; else raiz.Nucleo = N;
})(typeof window !== "undefined" ? window : globalThis);
