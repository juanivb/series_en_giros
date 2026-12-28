// Las figuras del capítulo 6.
(function () {
  "use strict";
  const D = Dibujo, N = Nucleo, num = D.num, col = D.color, S = 0.5, W = 20;
  const mandos = (caja) => { const m = D.el("div", { class: "mandos" }); caja.appendChild(m); return m; };
  const botones = (caja) => { const b = D.el("div", { class: "botones" }); caja.appendChild(b); return b; };
  const dice = () => D.el("p", { class: "rotulo", "aria-live": "polite" });
  const mostrar = (d, cs, t) => { d.textContent = t; cs.forEach((c) => c.setAttribute("aria-label", t)); };
  const mezclar = (x, semilla) => { const u = N.azar(semilla), y = [...x]; for (let i = y.length - 1; i > 0; i--) { const j = Math.floor(u() * (i + 1)); [y[i], y[j]] = [y[j], y[i]]; } return y; };
  const abs = (x) => x.map(Math.abs), maximo = (x) => x.reduce((a, q) => Math.max(a, Math.abs(q)), 0);
  // Una barrita por paso
  function barras(L, E, x, c, ancho) { L.g.save(); L.g.strokeStyle = col(c); L.g.lineWidth = ancho; L.g.beginPath(); x.forEach((v, t) => { L.g.moveTo(E.X(t + 0.5), E.Y(0)); L.g.lineTo(E.X(t + 0.5), E.Y(v)); }); L.g.stroke(); L.g.restore(); }
  function sombra(L, E, a, b, y0, y1) { L.g.save(); L.g.globalAlpha = 0.28; L.g.fillStyle = col("gris"); L.g.fillRect(E.X(a), E.Y(y1), Math.max(2, E.X(b) - E.X(a)), E.Y(y0) - E.Y(y1)); L.g.restore(); }

  // 1. Los mismos pasos, en orden y mezclados
  D.registrar("orden", (caja) => {
    const T = 300, fila = [0.4875, 0.4875, 0.0125, 0.0125], alla = [0.0125, 0.0125, 0.4875, 0.4875], bs = botones(caja), d = dice(), a = D.lienzo(200), b = D.lienzo(200); let s = 3;
    D.boton(bs, "Otra tanda", () => { s++; dibujar(); }); caja.append(d, D.el("div", { class: "dos apila" }, [a, b]));
    function dibujar() {
      const signo = N.pasosCadena(1, T, s, [0.5, -0.5, 1.8, -1.8], [fila, fila, alla, alla])[0], u = N.azar(s + 500), x = Array.from(signo, (v) => v * (0.4 + 1.2 * u())), y = mezclar(x, s + 900), m = maximo(x) * 1.25;
      [[a, x, "en orden"], [b, y, "mezclados"]].forEach(([c, v, t]) => { const L = D.abrir(c), E = D.ejes(L, { x0: 0, x1: T, y0: -m, y1: m, iz: 10, marcasX: [0, 100, 200, 300], marcasY: [] }); barras(L, E, v, "olvida", 1.3); D.texto(L.g, t, E.X(0) + 2, 12); });
      mostrar(d, [a, b], `Correlación de cada tamaño con el anterior: ${num(N.correlacion(abs(x), 1), 1)} en orden y ${num(N.correlacion(abs(y), 1), 1)} mezclados.`);
    }
    return dibujar;
  });

  // 2 y 3. La ventana de los últimos veinte pasos: una época movida, o un solo día loco con el mismo desvío
  const T = 120, DESDE = 50, HASTA = 70, LOCO = 60, calma = Array.from(N.golpes(1, T, 12, "parejos")[0]);
  { const q = N.raizCuadrados(calma.slice(DESDE, HASTA)); for (let t = DESDE; t < HASTA; t++) calma[t] /= q; }
  const SERIES = { epoca: calma.map((v, t) => (t >= DESDE && t < HASTA ? 3 * v : v)), loco: [...calma] };
  SERIES.loco[LOCO] = Math.sqrt(9 * W - calma.slice(DESDE, HASTA).reduce((a, v, i) => a + (i + DESDE === LOCO ? 0 : v * v), 0));
  const ventana = (elige) => (caja) => {
    const m = mandos(caja), cual = elige ? D.opciones(m, "Qué pasó", [["loco", "un solo día loco"], ["epoca", "una época movida"]], () => dibujar()) : { v: "epoca" }, n = D.deslizador(m, "Día", W, T, 1, HASTA, 0, () => { parar(); dibujar(); }), parar = D.animador(botones(caja), n, T, () => dibujar(), 120), d = dice(), c = D.lienzo(150), a = D.lienzo(250), b = D.lienzo(250); caja.append(d, c, D.el("div", { class: "dos apila" }, [a, b]));
    const V = {}; for (const k in SERIES) { V[k] = [[], []]; for (let t = W; t <= T; t++) { const v = SERIES[k].slice(t - W, t); V[k][0].push(N.raizCuadrados(v)); V[k][1].push(N.porFlecha(v, S)); } }
    function dibujar() {
      const t = n.v, x = SERIES[cual.v], v = x.slice(t - W, t), [q, f] = V[cual.v], g = maximo(SERIES[elige ? "loco" : "epoca"]) * 1.12, mx = [0, 20, 40, 60, 80, 100, 120]; let L = D.abrir(c), E = D.ejes(L, { x0: 0, x1: T, y0: -g, y1: g, iz: 10, marcasX: mx }); sombra(L, E, t - W, t, -g, g); barras(L, E, x, "olvida", 3); D.texto(L.g, "los pasos; en gris, los últimos veinte", E.X(0) + 2, 12);
      D.abanico(D.abrir(a), v.map((p) => S * p), N.flecha(v, S), col("queda"));
      L = D.abrir(b); E = D.ejes(L, { x0: 0, x1: T, y0: 0, y1: 4.2, marcasX: [0, 40, 80, 120], marcasY: [0, 1, 2, 3], iz: 24 }); if (elige) D.trazo(L.g, q.map((y, i) => [E.X(W + i), E.Y(y)]), col("tinta"), 1.8, 1, [5, 4]); D.trazo(L.g, f.map((y, i) => [E.X(W + i), E.Y(y)]), col("queda"), 2.5); D.punto(L.g, E.X(t), E.Y(f[t - W]), 6, col("queda")); D.texto(L.g, elige ? "volatilidad: la flecha y, de trazos, el desvío" : "volatilidad, según la flecha", E.X(0) + 4, 12);
      mostrar(d, [c, a, b], elige ? `Día ${t}. Según el desvío, los últimos veinte pasos miden ${num(q[t - W], 1)}. Según la flecha, ${num(f[t - W], 1)}.` : `Día ${t}. La flecha promedio mide ${num(N.flecha(v, S).largo)}: los últimos veinte pasos son de ${num(f[t - W], 1)} veces lo normal.`);
    }
    return dibujar;
  };
  D.registrar("epoca", ventana(false)); D.registrar("loco", ventana(true));

  // 4. La regla
  D.registrar("regla", (caja) => {
    const T = 400, G = 100, m = mandos(caja), al = D.deslizador(m, "Cuánto pesa el paso de hoy", 0, 0.3, 0.01, 0.1, 2, () => dibujar()), be = D.deslizador(m, "Cuánto queda de lo que venía", 0, 0.95, 0.01, 0.85, 2, () => dibujar()), bs = botones(caja), d = dice(), a = D.lienzo(190), b = D.lienzo(150); let s = 21;
    D.boton(bs, "Otros golpes", () => { s++; dibujar(); }); caja.append(d, a, b);
    function dibujar() {
      const A = al.v, B = Math.min(be.v, 0.99 - A), M = A + B, e = Array.from(N.golpes(1, T, s, "parejos")[0]); e[G] = 5; const { paso, vol } = N.regla(e, 1 - M, A, B), g = Math.max(6, maximo(paso) * 1.1), k = Math.max(3, maximo(vol) * 1.15), mx = [0, 100, 200, 300, 400];
      let L = D.abrir(a), E = D.ejes(L, { x0: 0, x1: T, y0: -g, y1: g, iz: 24, marcasX: mx }); barras(L, E, paso, "olvida", 1.6); D.texto(L.g, "los pasos; en el día 100 entra un golpe de 5", E.X(0) + 4, 12);
      L = D.abrir(b); E = D.ejes(L, { x0: 0, x1: T, y0: 0, y1: k, iz: 24, marcasX: mx, marcasY: [0, 1, 2] }); D.trazo(L.g, [[E.X(G), E.Y(0)], [E.X(G), E.Y(k)]], col("suave"), 1, 1, [4, 4]); D.trazo(L.g, vol.map((v, t) => [E.X(t), E.Y(v)]), col("queda"), 2.2); D.texto(L.g, "la volatilidad de cada día", E.X(0) + 4, 12);
      const h = M > 0 ? Math.log(0.5) / Math.log(M) : 0; mostrar(d, [a, b], `La memoria de la volatilidad es ${num(A)} + ${num(B)} = ${num(M)}${B < be.v ? " (la suma no puede llegar a 1)" : ""}. ${A === 0 ? "Los golpes no entran: la volatilidad no se mueve." : M < 0.5 ? "Se olvida casi enseguida." : `La mitad se olvida en ${num(h, 1)} días.`}`);
    }
    return dibujar;
  });

  // Las series reales, en pasos típicos
  const EU = EuroDiario, unidad = (x) => { const p = x.slice(1).map((v, i) => 100 * Math.log(v / x[i])), m = p.reduce((a, q) => a + q, 0) / p.length, u = Math.sqrt(p.reduce((a, q) => a + (q - m) ** 2, 0) / p.length); return p.map((v) => v / u); };
  const euro = unidad(EU.x), pbi = unidad(Datos.pbi.x), MES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
  const mesDe = (i) => { let k = 0; while (k + 1 < EU.meses.length && EU.meses[k + 1][0] <= i) k++; const [a, m] = EU.meses[k][1].split("-"); return `${MES[+m - 1]} de ${a}`; }, enero = (a) => EU.meses.find(([, m]) => m === `${a}-01`)[0];
  const ANIOS = [2000, 2005, 2010, 2015, 2020, 2025];

  // 5. El abanico de los últimos veinte pasos, en dos series reales
  D.registrar("reales", (caja) => {
    const MAX = 180, R = { euro: { x: euro, y: [-9, 9], marcas: ANIOS.map(enero), rot: (i) => mesDe(i).slice(-4), cuando: (t) => `Veinte días hasta ${mesDe(t)}`, que: "el euro: cuánto se movió cada día" }, pbi: { x: pbi, y: [-4, 5], marcas: [1960, 1970, 1980, 1990, 2000].map((a) => (a - 1959) * 4), rot: (i) => String(1959 + i / 4), cuando: (t) => `Veinte trimestres hasta el ${["primero", "segundo", "tercero", "cuarto"][t % 4]} de ${1959 + Math.floor(t / 4)}`, que: "el producto: cuánto se movió cada trimestre" } };
    for (const k in R) { const r = R[k]; r.v = []; for (let t = W; t <= r.x.length; t++) r.v.push(N.porFlecha(r.x.slice(t - W, t), S)); }
    const m = mandos(caja), cual = D.opciones(m, "La serie", [["euro", "el euro, por día"], ["pbi", "el producto de EE. UU., por trimestre"]], () => dibujar()), n = D.deslizador(m, "Momento, de principio a fin", 0, MAX, 1, 65, 0, () => { parar(); dibujar(); }), parar = D.animador(botones(caja), n, MAX, () => dibujar(), 90), d = dice(), c = D.lienzo(170), a = D.lienzo(250), b = D.lienzo(250); caja.append(d, c, D.el("div", { class: "dos apila" }, [a, b]));
    function dibujar() {
      const r = R[cual.v], x = r.x, t = W + Math.round((n.v / MAX) * (x.length - W)), v = x.slice(t - W, t); let L = D.abrir(c), E = D.ejes(L, { x0: 0, x1: x.length, y0: r.y[0], y1: r.y[1], iz: 10, marcasX: r.marcas, rotX: r.rot }); barras(L, E, x, "olvida", cual.v === "euro" ? 0.7 : 2.5); sombra(L, E, t - W, t, r.y[0], r.y[1]); D.punto(L.g, E.X(t), E.Y(r.y[0]) - 3, 3.5, col("queda")); D.texto(L.g, r.que, E.X(0) + 2, 12);
      D.abanico(D.abrir(a), v.map((p) => S * p), N.flecha(v, S), col("queda"));
      L = D.abrir(b); E = D.ejes(L, { x0: 0, x1: x.length, y0: 0, y1: 3.3, iz: 24, marcasX: r.marcas.filter((_, i) => i % 2 === 0), rotX: r.rot, marcasY: [0, 1, 2, 3] }); D.trazo(L.g, r.v.map((q, i) => [E.X(W + i), E.Y(q)]), col("queda"), cual.v === "euro" ? 1 : 2); D.punto(L.g, E.X(t), E.Y(r.v[t - W]), 6, col("queda")); D.texto(L.g, "volatilidad, en pasos típicos", E.X(0) + 4, 12);
      mostrar(d, [c, a, b], `${r.cuando(t)}: la volatilidad es ${num(r.v[t - W], 1)} veces la típica.`);
    }
    return dibujar;
  });

  // Un correlograma con su límite
  function correlograma(c, x, H, titulo, color) {
    const L = D.abrir(c), E = D.ejes(L, { x0: 0, x1: H + 1, y0: -0.1, y1: 0.26, iz: 34, marcasX: [1, 20, 40, 60], marcasY: [0, 0.1, 0.2], decY: 1 }), lim = 2 / Math.sqrt(x.length); let fuera = 0;
    for (let h = 1; h <= H; h++) { const r = N.correlacion(x, h); if (Math.abs(r) > lim) fuera++; D.trazo(L.g, [[E.X(h), E.Y(0)], [E.X(h), E.Y(r)]], col(color), 3); }
    for (const q of [lim, -lim]) D.trazo(L.g, [[E.X(0), E.Y(q)], [E.X(H + 1), E.Y(q)]], col("tinta"), 1.2, 1, [4, 4]); D.texto(L.g, titulo, E.X(0) + 4, 12); return fuera;
  }
  // 6. Para dónde y cuánto
  D.registrar("signo", (caja) => {
    const H = 60, m = mandos(caja), cual = D.opciones(m, "La serie", [["orden", "el euro, en orden"], ["mezcla", "el euro, con los días mezclados"]], () => dibujar()), d = dice(), a = D.lienzo(230), b = D.lienzo(230), otra = mezclar(euro, 5); caja.append(d, D.el("div", { class: "dos apila" }, [a, b]));
    function dibujar() { const x = cual.v === "orden" ? euro : otra, p = correlograma(a, x, H, "los pasos", "olvida"), q = correlograma(b, abs(x), H, "los tamaños", "queda"); mostrar(d, [a, b], `De las 60 correlaciones pasan el límite ${p} en los pasos y ${q} en los tamaños. Por casualidad serían unas 3.`); }
    return dibujar;
  });

  // 7. Dividir por la volatilidad
  D.registrar("dividir", (caja) => {
    const bs = botones(caja), d = dice(), a = D.lienzo(200), b = D.lienzo(190), v = N.filtro(euro, ...EU.regla), q = euro.map((p, i) => p / v[i]), u = N.desvio(q), parejo = q.map((p) => p / u); let hecho = false; const bt = D.boton(bs, "Dividir por la volatilidad", () => { hecho = !hecho; bt.textContent = hecho ? "Volver a los pasos" : "Dividir por la volatilidad"; dibujar(); }); caja.append(d, a, b);
    function dibujar() {
      const x = hecho ? parejo : euro; const L = D.abrir(a), E = D.ejes(L, { x0: 0, x1: x.length, y0: -9, y1: 9, iz: 34, marcasX: ANIOS.map(enero), rotX: (i) => mesDe(i).slice(-4), marcasY: [-3, 0, 3] }); barras(L, E, x, "olvida", 0.7); if (!hecho) for (const s of [1, -1]) D.trazo(L.g, v.map((y, i) => [E.X(i), E.Y(s * y)]), col("queda"), 1.4); D.texto(L.g, hecho ? "cada paso, dividido por la volatilidad de su día" : "los pasos y, encima, la volatilidad según la regla", E.X(0) + 4, 12);
      const f = correlograma(b, abs(x), 60, "correlación de los tamaños", "queda"); mostrar(d, [a, b], `${hecho ? "Después de dividir" : "Sin dividir"}, pasan el límite ${f} de las 60 correlaciones. Hay ${abs(x).filter((y) => y > 3).length} días de más de tres pasos típicos; con la campana serían 19.`);
    }
    return dibujar;
  });
})();
