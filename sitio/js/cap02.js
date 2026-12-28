// Las figuras del capítulo 2.
(function () {
  "use strict";
  const D = Dibujo, N = Nucleo, num = D.num, col = D.color, S = 0.3;
  const mandos = (caja) => { const m = D.el("div", { class: "mandos" }); caja.appendChild(m); return m; };
  const botones = (caja) => { const b = D.el("div", { class: "botones" }); caja.appendChild(b); return b; };
  const dice = () => D.el("p", { class: "rotulo", "aria-live": "polite" });
  const monedas = (T, semilla) => { const u = N.azar(semilla); return Float64Array.from({ length: T }, () => (u() < 0.5 ? 1 : -1)); };
  const conSigno = (x, d) => (x > 0 ? "+" : "") + num(x, d);
  const mostrar = (d, a, texto) => { d.textContent = texto; a.setAttribute("aria-label", texto); };

  // 1. La misma moneda, vista dos veces
  D.registrar("moneda", (caja) => {
    const T = 200, bs = botones(caja), d = dice(), a = D.lienzo(220), b = D.lienzo(220); let s = 4;
    D.boton(bs, "Otra tanda", () => { s++; dibujar(); }); caja.append(d, D.el("div", { class: "dos apila" }, [a, b]));
    function dibujar() {
      const e = monedas(T, s), x = N.camino(e, 1), marcas = [0, 50, 100, 150, 200]; let L = D.abrir(a), E = D.ejes(L, { x0: 0, x1: T, y0: -2.2, y1: 2.6, marcasX: marcas, marcasY: [-1, 0, 1] });
      e.forEach((v, t) => D.trazo(L.g, [[E.X(t + 0.5), E.Y(0)], [E.X(t + 0.5), E.Y(v)]], col("olvida"), 1.3)); D.texto(L.g, "cada tirada", E.X(0) + 4, 12);
      const m = Math.max(16, ...x.map(Math.abs)) * 1.12; L = D.abrir(b); E = D.ejes(L, { x0: 0, x1: T, y0: -m, y1: m, marcasX: marcas, marcasY: [-10, 0, 10] }); D.trazo(L.g, Array.from(x, (v, t) => [E.X(t), E.Y(v)]), col("queda"), 2); D.texto(L.g, "el saldo", E.X(0) + 4, 12);
      let r = 1, q = 1, cual = e[0]; for (let t = 1; t < T; t++) { r = e[t] === e[t - 1] ? r + 1 : 1; if (r > q) { q = r; cual = e[t]; } } const caras = e.filter((v) => v > 0).length;
      mostrar(d, a, `Salieron ${caras} caras y ${T - caras} cecas: el saldo terminó en ${conSigno(x[T], 0)}. La racha más larga fue de ${q} ${cual > 0 ? "caras" : "cecas"} seguidas.`); b.setAttribute("aria-label", d.textContent);
    }
    return dibujar;
  });

  // 2. Adiviná la próxima tirada
  D.registrar("adivinar", (caja) => {
    const INICIO = 40, bs = botones(caja), d = dice(), a = D.lienzo(230); let e, apuesta, bien;
    const nueva = () => { e = Array.from(monedas(400, Math.floor(Math.random() * 1e9))); apuesta = 0; bien = 0; }, jugar = (v) => () => { if (INICIO + apuesta < e.length) { if (e[INICIO + apuesta] === v) bien++; apuesta++; } dibujar(); };
    D.boton(bs, "Va a subir", jugar(1)); D.boton(bs, "Va a bajar", jugar(-1)); D.boton(bs, "Empezar de nuevo", () => { nueva(); dibujar(); }); caja.append(d, a); nueva();
    function dibujar() {
      const n = INICIO + apuesta, x = N.camino(e.slice(0, n), 1), lo = Math.min(...x) - 2, hi = Math.max(...x) + 2, L = D.abrir(a), E = D.ejes(L, { x0: Math.max(0, n - 80), x1: Math.max(80, n) + 3, y0: lo, y1: hi, iz: 12 }), P = Array.from(x, (v, t) => [E.X(t), E.Y(v)]).slice(Math.max(0, n - 80)), k = P.length - 1 - Math.min(apuesta, P.length - 1);
      D.trazo(L.g, P.slice(0, k + 1), col("gris"), 2); D.trazo(L.g, P.slice(k), col("queda"), 2.5); D.punto(L.g, ...P[P.length - 1], 6, col("queda")); D.texto(L.g, "?", P[P.length - 1][0] + 12, P[P.length - 1][1] + 4);
      mostrar(d, a, apuesta ? `Acertaste ${bien} de ${apuesta}: el ${num((100 * bien) / apuesta, 0)} %.` : "Van 40 tiradas. ¿Qué hace el saldo en la próxima?");
    }
    return dibujar;
  });

  // 3. El ruido se queda, el paseo se va
  D.registrar("cono", (caja) => {
    const T = 200, M = 120, m = mandos(caja), n = D.deslizador(m, "Tiradas", 1, T, 1, 100, 0, () => { parar(); dibujar(); }), parar = D.animador(botones(caja), n, T, () => dibujar(), 40), d = dice(), a = D.lienzo(250), b = D.lienzo(250), e = Array.from({ length: M }, (_, i) => monedas(T, 700 + i)), x = e.map((r) => N.camino(r, 1)); caja.append(d, D.el("div", { class: "dos apila" }, [a, b]));
    function dibujar() {
      const k = n.v, o = { x0: 0, x1: T, y0: -45, y1: 45, marcasX: [0, 50, 100, 150, 200], marcasY: [-30, 0, 30] }; let L = D.abrir(a), E = D.ejes(L, o);
      e.forEach((r) => D.trazo(L.g, Array.from(r.subarray(0, k), (v, t) => [E.X(t + 1), E.Y(v)]), col("olvida"), 1, 0.05)); D.trazo(L.g, Array.from(e[0].subarray(0, k), (v, t) => [E.X(t + 1), E.Y(v)]), col("olvida"), 1.2); D.texto(L.g, "120 veces la tirada", E.X(0) + 4, 12);
      L = D.abrir(b); E = D.ejes(L, o); x.forEach((r) => { D.trazo(L.g, Array.from(r.subarray(0, k + 1), (v, t) => [E.X(t), E.Y(v)]), col("gris"), 1, 0.25); D.punto(L.g, E.X(k), E.Y(r[k]), 2, col("queda"), 0.7); });
      for (const q of [1, -1]) D.trazo(L.g, Array.from({ length: T + 1 }, (_, t) => [E.X(t), E.Y(q * Math.sqrt(t))]), col("tinta"), 1.6, 1, [5, 4]); D.texto(L.g, "120 veces el saldo", E.X(0) + 4, 12);
      mostrar(d, b, `Después de ${k === 1 ? "1 tirada" : k + " tiradas"}, los saldos están típicamente a ${num(Math.sqrt(x.reduce((q, r) => q + r[k] ** 2, 0) / M), 1)} del cero. La raíz cuadrada de ${k} es ${num(Math.sqrt(k), 1)}.`); a.setAttribute("aria-label", "120 series de tiradas: quedan siempre entre menos uno y uno");
    }
    return dibujar;
  });

  // 4. Cada tirada parte la flecha en dos
  D.registrar("partir", (caja) => {
    const MAX = 20, m = mandos(caja), n = D.deslizador(m, "Tiradas", 0, MAX, 1, 1, 0, () => dibujar()), s = D.deslizador(m, "Sonda", 0.1, 1.6, 0.01, 0.6, 2, () => dibujar()), d = dice(), a = D.lienzo(260), b = D.lienzo(260); caja.append(d, D.el("div", { class: "dos apila" }, [a, b]));
    function dibujar() {
      const k = n.v, c = Math.max(0, Math.cos(s.v)), antes = k ? c ** (k - 1) : 1, ahora = c ** k; let L = D.abrir(a); const R = Math.min(L.w, L.h) / 2 - 10, cx = L.w / 2, cy = L.h / 2, P = (r, q) => [cx + R * r * Math.cos(q), cy - R * r * Math.sin(q)];
      L.g.strokeStyle = col("eje"); L.g.lineWidth = 1; L.g.beginPath(); L.g.arc(cx, cy, R, 0, 7); L.g.stroke();
      if (k) { D.trazo(L.g, [[cx, cy], P(antes, 0)], col("gris"), 3, 0.45, [6, 5]); D.trazo(L.g, [P(antes, s.v), P(antes, -s.v)], col("suave"), 1.2, 1, [3, 4]); for (const q of [1, -1]) { D.trazo(L.g, [[cx, cy], P(antes, q * s.v)], col("gris"), 3); D.punto(L.g, ...P(antes, q * s.v), 4, col("gris")); } }
      D.trazo(L.g, [[cx, cy], P(ahora, 0)], col("queda"), 5); D.punto(L.g, ...P(ahora, 0), 5, col("queda")); D.punto(L.g, cx, cy, 3, col("tinta"));
      L = D.abrir(b); const E = D.ejes(L, { x0: -0.6, x1: MAX + 0.6, y0: 0, y1: 1.12, marcasY: [0, 0.5, 1], decY: 1 }); for (let i = 0; i <= MAX; i++) { L.g.globalAlpha = i <= k ? 1 : 0.18; L.g.fillStyle = col(i <= k ? "queda" : "gris"); L.g.fillRect(E.X(i - 0.38), E.Y(c ** i), E.X(i + 0.38) - E.X(i - 0.38), E.Y(0) - E.Y(c ** i)); L.g.globalAlpha = 1; if (i % 5 === 0) D.texto(L.g, String(i), E.X(i), L.h - 4, "center"); } D.texto(L.g, "largo después de cada tirada", E.X(3), 12);
      mostrar(d, a, k ? `Tirada ${k}: el promedio pasa de ${num(antes)} a ${num(ahora)}. Cada tirada deja el ${num(100 * c, 1)} % de lo que había.` : "Antes de empezar: todas las flechas apuntan a la derecha."); b.setAttribute("aria-label", "Una barra por tirada. " + d.textContent);
    }
    return dibujar;
  });

  // 5. Con y sin memoria
  const B = Math.sqrt(2 - 0.09), par = (q) => [[q, 1 - q], [1 - q, q]], fila = [0.475, 0.475, 0.025, 0.025], alla = [0.025, 0.025, 0.475, 0.475];
  const REGLAS = { moneda: [[1, -1], par(0.5)], envion: [[1, -1], par(0.75)], rebote: [[1, -1], par(0.25)], rachas: [[0.3, -0.3, B, -B], [fila, fila, alla, alla]] }, PARECIDO = { moneda: 0, envion: 0.5, rebote: -0.5, rachas: 0 };
  D.registrar("proporcion", (caja) => {
    const T = 24, M = 3000, m = mandos(caja), regla = D.opciones(m, "Los pasos", [["moneda", "una moneda: sin memoria"], ["envion", "con envión: tienden a repetirse"], ["rebote", "que rebotan: tienden a darse vuelta"], ["rachas", "en rachas: grandes o chicos por épocas"]], () => dibujar()), n = D.deslizador(m, "Pasos", 0, T, 1, 12, 0, () => { parar(); dibujar(); }), parar = D.animador(botones(caja), n, T, () => dibujar(), 250), d = dice(), a = D.lienzo(260), b = D.lienzo(260), hecho = {}; caja.append(d, D.el("div", { class: "dos apila" }, [a, b]));
    const datos = (r) => (hecho[r] = hecho[r] || { x: N.pasosCadena(M, T, 41, ...REGLAS[r]).map((e) => N.camino(e, 1)), z: N.cadena(...REGLAS[r], S, T) });
    function dibujar() {
      const k = n.v, { x, z } = datos(regla.v), v = x.map((r) => r[k]), f = N.flecha(v, S), justo = z[1] ** k; D.abanico(D.abrir(a), v.slice(0, 120).map((q) => S * q), f, col("queda"));
      const L = D.abrir(b), E = D.ejes(L, { x0: 0, x1: T, y0: 0, y1: 1.12, marcasX: [0, 6, 12, 18, 24], marcasY: [0, 0.5, 1], decY: 1 }); D.trazo(L.g, z.map((q, i) => [E.X(i), E.Y(q)]), col("queda"), 2.5); D.trazo(L.g, z.map((_, i) => [E.X(i), E.Y(z[1] ** i)]), col("tinta"), 1.6, 1, [2, 5]); D.punto(L.g, E.X(k), E.Y(f.largo), 6, col("queda")); D.texto(L.g, "largo; de puntos, siempre en la misma proporción", E.X(0) + 4, 12);
      mostrar(d, a, k ? `Después de ${k === 1 ? "1 paso" : k + " pasos"} la flecha promedio mide ${num(z[k])}. Si se achicara siempre en la misma proporción mediría ${num(justo)}. Correlación de cada paso con el anterior: ${num(PARECIDO[regla.v], 1)}.` : "Antes de empezar mide 1."); b.setAttribute("aria-label", "Largo de la flecha promedio según los pasos. " + d.textContent);
    }
    return dibujar;
  });

  // 6. Cuatro series reales
  const suma = (e) => Array.from(N.camino(Float64Array.from(e), 1)), A = Datos.azar;
  const REALES = {
    pi: { x: suma(Array.from(A.pi, (c) => +c - 4.5)), rot: (t) => String(t), marcas: [0, 250, 500, 750, 1000], que: "La suma de los decimales de π, menos 4,5 cada uno", paso: ["decimal", "decimales"] },
    euro: { x: A.euro.x.map((v) => 100 * Math.log(v)), y: A.euro.x, rot: (t) => String(Math.round(A.euro.desde + t / 52.18)), marcas: [2000, 2010, 2020].map((q) => Math.round((q - A.euro.desde) * 52.18)), que: "Dólares por euro", paso: ["semana", "semanas"] },
    pbi: { x: Datos.pbi.x.map((v) => 100 * Math.log(v)), y: Datos.pbi.x, rot: (t) => String(Math.round(Datos.pbi.desde + t / 4)), marcas: [1960, 1980, 2000].map((q) => (q - Datos.pbi.desde) * 4), que: "Producto de Estados Unidos", paso: ["trimestre", "trimestres"] },
    co2: { x: Datos.co2.x, rot: (t) => String(Math.round(Datos.co2.desde + t / 12)), marcas: [1960, 1980, 2000].map((q) => Math.round((q - Datos.co2.desde) * 12)), que: "Dióxido de carbono en el aire", paso: ["mes", "meses"] },
  };
  for (const k in REALES) { const r = REALES[k], u = N.pasoTipico(r.x); r.v = [null]; r.z = [1]; for (let q = 1; q <= 20; q++) { r.v.push(N.ventanas(r.x, q, u)); r.z.push(N.flecha(r.v[q], S).largo); } }
  D.registrar("reales", (caja) => {
    const T = 20, m = mandos(caja), cual = D.opciones(m, "La serie", [["pi", "los decimales de π"], ["euro", "el euro, por semana"], ["pbi", "el producto de EE. UU., por trimestre"], ["co2", "el dióxido de carbono, por mes"]], () => dibujar()), n = D.deslizador(m, "Largo de cada pedazo, en pasos", 1, T, 1, 10, 0, () => { parar(); dibujar(); }), parar = D.animador(botones(caja), n, T, () => dibujar(), 300), d = dice(), c = D.lienzo(150), a = D.lienzo(250), b = D.lienzo(250); caja.append(d, c, D.el("div", { class: "dos apila" }, [a, b]));
    function dibujar() {
      const k = n.v, r = REALES[cual.v], y = r.y || r.x, lo = Math.min(...y), hi = Math.max(...y), mg = (hi - lo) * 0.12; let L = D.abrir(c), E = D.ejes(L, { x0: 0, x1: y.length - 1, y0: lo - mg, y1: hi + 2 * mg, iz: 10, marcasX: r.marcas, rotX: r.rot }); D.trazo(L.g, y.map((v, t) => [E.X(t), E.Y(v)]), col("queda"), 1.6); D.texto(L.g, r.que, E.X(0) + 2, 12);
      const v = r.v[k], salto = Math.ceil(v.length / 240); D.abanico(D.abrir(a), v.filter((_, i) => i % salto === 0).map((q) => S * q), N.flecha(v, S), col("queda"));
      L = D.abrir(b); E = D.ejes(L, { x0: 0, x1: T, y0: 0, y1: 1.12, marcasX: [0, 5, 10, 15, 20], marcasY: [0, 0.5, 1], decY: 1 }); const [f, g] = A.bandas[cual.v]; L.g.fillStyle = col("gris"); L.g.globalAlpha = 0.28; L.g.beginPath(); L.g.moveTo(E.X(0), E.Y(1)); f.forEach((q, i) => L.g.lineTo(E.X(i + 1), E.Y(q))); [...g].reverse().forEach((q, i) => L.g.lineTo(E.X(T - i), E.Y(q))); L.g.closePath(); L.g.fill(); L.g.globalAlpha = 1;
      D.trazo(L.g, r.z.map((_, i) => [E.X(i), E.Y(r.z[1] ** i)]), col("tinta"), 1.6, 1, [2, 5]); D.trazo(L.g, r.z.map((q, i) => [E.X(i), E.Y(q)]), col("queda"), 2.5); D.punto(L.g, E.X(k), E.Y(r.z[k]), 6, col("queda")); D.texto(L.g, "largo; en gris, con los pasos mezclados", E.X(0) + 4, 12);
      const fuera = k > 1 && (r.z[k] < f[k - 1] - 5e-4 || r.z[k] > g[k - 1] + 5e-4); mostrar(d, a, `Pedazos de ${k} ${r.paso[k > 1 ? 1 : 0]}: la flecha promedio mide ${num(r.z[k])}. Sin memoria mediría ${num(r.z[1] ** k)}. ${k === 1 ? "Con un solo paso no hay nada que comparar." : fuera ? "Está afuera de la franja." : "Está adentro de la franja."}`); b.setAttribute("aria-label", d.textContent); c.setAttribute("aria-label", r.que);
    }
    return dibujar;
  });

  // 7. Medir más seguido
  D.registrar("seguido", (caja) => {
    const M = 60, FINO = 364, m = mandos(caja), cada = D.opciones(m, "Cada cuánto medís", [["4", "cada tres meses"], ["13", "cada cuatro semanas"], ["52", "cada semana"], ["364", "cada día"]], () => dibujar()), dur = D.opciones(m, "Durante cuánto", [["1", "un año"], ["4", "cuatro años"], ["16", "dieciséis años"]], () => dibujar()), d = dice(), a = D.lienzo(260), b = D.lienzo(260); caja.append(d, D.el("div", { class: "dos apila" }, [a, b]));
    const e = N.golpes(M, 16 * FINO, 77, "parejos").map((r) => N.camino(r.map((v) => v / Math.sqrt(FINO) + 0.5 / FINO), 1)), u = N.azar(9), corre = Array.from({ length: M }, () => u() - 0.5);
    function dibujar() {
      const n = +cada.v, Y = +dur.v, q = FINO / n, T = n * Y, x = e.map((r) => Float64Array.from({ length: T + 1 }, (_, t) => r[t * q])), ap = x.map((r) => -2 * Math.log(N.flecha(Array.from({ length: T }, (_, t) => r[t + 1] - r[t]), Math.sqrt(n)).largo)), te = x.map((r) => r[T] / Y);
      const lo = Math.min(...e[2].subarray(0, Y * FINO + 1)), hi = Math.max(...e[2].subarray(0, Y * FINO + 1)), mg = (hi - lo) * 0.15; let L = D.abrir(a), E = D.ejes(L, { x0: 0, x1: T, y0: lo - mg, y1: hi + 1.6 * mg, iz: 10 }); D.trazo(L.g, Array.from(x[2], (v, t) => [E.X(t), E.Y(v)]), col("queda"), 1.6); if (T <= 64) x[2].forEach((v, t) => D.punto(L.g, E.X(t), E.Y(v), 3, col("queda"))); D.texto(L.g, `una de las series, con ${T} mediciones`, E.X(0) + 2, 12); D.texto(L.g, Y === 1 ? "un año" : `${Y} años`, E.X(T), L.h - 4, "right");
      L = D.abrir(b); E = D.ejes(L, { x0: 0, x1: 2, y0: -2.4, y1: 3.8, marcasY: [-2, -1, 0, 1, 2, 3], iz: 28 }); [[ap, 0.5, "olvida", 1, "apertura"], [te, 1.5, "queda", 0.5, "tendencia"]].forEach(([v, c, cl, verdad, nom]) => { v.forEach((y, i) => D.punto(L.g, E.X(c + 0.5 * corre[i]), E.Y(Math.min(3.6, y)), 3.2, col(cl), 0.65)); D.trazo(L.g, [[E.X(c - 0.4), E.Y(verdad)], [E.X(c + 0.4), E.Y(verdad)]], col("tinta"), 2); D.texto(L.g, nom, E.X(c), L.h - 4, "center"); });
      const err = (v, w) => Math.sqrt(v.reduce((s, y) => s + (y - w) ** 2, 0) / M); mostrar(d, b, `Con ${T} mediciones en ${Y === 1 ? "un año" : Y + " años"}, el error típico es ${num(err(ap, 1))} en la apertura y ${num(err(te, 0.5))} en la tendencia.`); a.setAttribute("aria-label", `Una de las 60 series, medida ${T} veces`);
    }
    return dibujar;
  });
})();
