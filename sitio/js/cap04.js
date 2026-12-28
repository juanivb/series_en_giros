// Las figuras del capítulo 4.
(function () {
  "use strict";
  const D = Dibujo, N = Nucleo, num = D.num, col = D.color, S = 0.3, MES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
  const mandos = (caja) => { const m = D.el("div", { class: "mandos" }); caja.appendChild(m); return m; };
  const botones = (caja) => { const b = D.el("div", { class: "botones" }); caja.appendChild(b); return b; };
  const dice = () => D.el("p", { class: "rotulo", "aria-live": "polite" });
  const mostrar = (d, cs, t) => { d.textContent = t; cs.forEach((c) => c.setAttribute("aria-label", t)); };
  const maximo = (x) => x.reduce((a, q) => Math.max(a, Math.abs(q)), 0), suma = (x) => x.reduce((a, q) => a + q, 0), grados = (z) => num((z.angulo * 180) / Math.PI, 0);
  const salteadas = (v, n) => (v.length <= n ? v : Array.from({ length: n }, (_, i) => v[Math.floor((i * v.length) / n)]));
  function barras(L, E, x, c, ancho, desde) { L.g.save(); L.g.strokeStyle = col(c); L.g.lineWidth = ancho; L.g.beginPath(); x.forEach((v, t) => { L.g.moveTo(E.X(t + 0.5 + (desde || 0)), E.Y(0)); L.g.lineTo(E.X(t + 0.5 + (desde || 0)), E.Y(v)); }); L.g.stroke(); L.g.restore(); }
  function sombra(L, E, a, b, y0, y1) { L.g.save(); L.g.globalAlpha = 0.28; L.g.fillStyle = col("gris"); L.g.fillRect(E.X(a), E.Y(y1), E.X(b) - E.X(a), E.Y(y0) - E.Y(y1)); L.g.restore(); }
  function abanico(c, d, z, s, color, titulo) { const L = D.abrir(c); D.abanico(L, salteadas(d, 90).map((v) => s * v), z, col(color)); D.texto(L.g, titulo, 2, 12); }
  // Columnas, una por época o por mes; la elegida va en naranja
  function columnas(c, v, cual, o) { const L = D.abrir(c), n = v.length, E = D.ejes(L, { x0: 0, x1: n, y0: o.y0 || 0, y1: o.y1, iz: 30, marcasX: v.map((_, i) => i + 0.5), rotX: (i) => o.rot(i - 0.5), marcasY: o.marcas, decY: o.dec }); v.forEach((q, i) => { L.g.fillStyle = col(i === cual ? "queda" : "gris"); const y = E.Y(Math.max(q, 0)), w = E.X(1) - E.X(0); L.g.fillRect(E.X(i) + w * 0.14, y, w * 0.72, Math.max(1, Math.abs(E.Y(q) - E.Y(0)))); }); if (o.linea !== undefined) D.trazo(L.g, [[E.X(0), E.Y(o.linea)], [E.X(n), E.Y(o.linea)]], col("tinta"), 1.2, 1, [4, 4]); D.texto(L.g, o.titulo, E.X(0) + 2, 12); }

  // 1. La novela: por noches o por páginas
  D.registrar("novela", (caja) => {
    const paginas = Array.from({ length: 60 }, (_, i) => (i < 30 ? 6 : 34)), U = Math.sqrt(20), s = 0.7, bs = botones(caja), d = dice(), a = D.lienzo(170), b = D.lienzo(230), c = D.lienzo(230); let semilla = 5, porPagina = false;
    const bt = D.boton(bs, "Contar por páginas", () => { porPagina = !porPagina; bt.textContent = porPagina ? "Contar por noches" : "Contar por páginas"; dibujar(); }); D.boton(bs, "Otra novela", () => { semilla++; dibujar(); }); caja.append(d, a, D.el("div", { class: "dos" }, [b, c]));
    function dibujar() {
      const e = N.golpes(1, 1200, semilla, "parejos")[0], largos = porPagina ? Array(60).fill(20) : paginas, x = []; let i = 0; for (const p of largos) { x.push(suma(e.slice(i, i + p)) / U); i += p; }
      const [u, v] = [x.slice(0, 30), x.slice(30)], zu = N.flecha(u, s), zv = N.flecha(v, s), L = D.abrir(a), E = D.ejes(L, { x0: 0, x1: 60, y0: -4, y1: 4, iz: 10, marcasX: [0, 15, 30, 45, 60], rotX: (t) => String(porPagina ? t * 20 : t) }); barras(L, E, u, "uno", 4); barras(L, E, v, "dos", 4, 30);
      D.texto(L.g, porPagina ? "cuánto se movió la historia, cada veinte páginas" : "cuánto se movió la historia, cada noche", E.X(0) + 2, 12); abanico(b, u, zu, s, "uno", "primera mitad"); abanico(c, v, zv, s, "dos", "segunda mitad");
      mostrar(d, [a, b, c], `${porPagina ? "Por páginas" : "Por noches"}, la apertura es ${num(N.abertura(zu.largo, s), 1)} en la primera mitad y ${num(N.abertura(zv.largo, s), 1)} en la segunda.`);
    }
    return dibujar;
  });

  // 2. Dos mitades: qué cambió y en qué largo se ve
  D.registrar("mitades", (caja) => {
    const T = 1500, m = mandos(caja), que = D.opciones(m, "Qué cambia en el medio", [["nada", "nada"], ["giro", "la tendencia"], ["tamano", "la dispersión"], ["memoria", "la memoria de los pasos"]], () => dibujar()), n = D.deslizador(m, "Largo del tramo, en pasos", 1, 20, 1, 1, 0, () => dibujar()), bs = botones(caja), d = dice(), a = D.lienzo(190), b = D.lienzo(240), c = D.lienzo(240); let semilla = 5;
    D.boton(bs, "Otra serie", () => { semilla++; dibujar(); }); caja.append(d, a, D.el("div", { class: "dos" }, [b, c]));
    function dibujar() {
      const e = N.golpes(1, 2 * T, semilla, "parejos")[0], k = que.v, p = []; for (let t = 0; t < 2 * T; t++) { const v = e[t]; p.push(t < T || k === "nada" ? v : k === "giro" ? v + 0.4 : k === "tamano" ? 2 * v : 0.6 * p[t - 1] + 0.8 * v); }
      const x = Array.from(N.camino(p, 1)), M = [x.slice(0, T + 1), x.slice(T)], y0 = Math.min(...x), y1 = Math.max(...x), h = (y1 - y0) * 0.08, L = D.abrir(a), E = D.ejes(L, { x0: 0, x1: 2 * T, y0: y0 - h, y1: y1 + 2 * h, iz: 10, marcasX: [0, 1000, 2000, 3000] });
      M.forEach((v, i) => D.trazo(L.g, v.map((q, t) => [E.X(t + i * T), E.Y(q)]), col(["uno", "dos"][i]), 1.4)); D.trazo(L.g, [[E.X(T), 0], [E.X(T), E.Y(y0 - h)]], col("suave"), 1, 1, [4, 4]);
      const w = M.map((v) => N.ventanas(v, n.v, 1)), z = w.map((v) => N.flecha(v, S)); abanico(b, w[0], z[0], S, "uno", "primera mitad"); abanico(c, w[1], z[1], S, "dos", "segunda mitad");
      const di = (q) => `mide ${num(q.largo)}${q.largo < 0.3 ? "" : ` y gira ${grados(q)}°`}`; mostrar(d, [a, b, c], `Tramos de ${n.v} ${n.v === 1 ? "paso" : "pasos"}. La flecha promedio ${di(z[0])} en la primera mitad; ${di(z[1])} en la segunda.`);
    }
    return dibujar;
  });

  // 3. El dióxido de carbono, de a un mes o de a un año
  D.registrar("co2", (caja) => {
    const X = Datos.co2.x, m = mandos(caja), paso = D.opciones(m, "Largo del tramo", [["1", "un mes"], ["12", "un año"]], () => dibujar()), n = D.deslizador(m, "Mes en que arranca", 1, 12, 1, 7, 0, () => dibujar()), d = dice(), a = D.lienzo(250), b = D.lienzo(250); caja.append(d, D.el("div", { class: "dos apila" }, [a, b]));
    const V = {}; for (const k of [1, 12]) V[k] = MES.map((_, q) => { const v = []; for (let i = (q + 10) % 12; i + k < X.length; i += 12) v.push(X[i + k] - X[i]); return v; });
    function dibujar() {
      const k = +paso.v, q = n.v - 1, z = V[k].map((v) => N.flecha(v, S)), g = z.map((f) => f.angulo / S); abanico(a, V[k][q], z[q], S, "queda", `arrancando en ${MES[q]}`); columnas(b, g, q, { y0: -2.4, y1: 2.4, marcas: [-2, -1, 0, 1, 2], rot: (i) => MES[i][0].toUpperCase(), titulo: "giro según el mes en que arranca" });
      mostrar(d, [a, b], `De ${MES[q]} a ${k === 1 ? MES[(q + 1) % 12] : `${MES[q]} del año siguiente`} el aire ${g[q] < 0 ? "pierde" : "gana"} ${num(Math.abs(g[q]))} unidades, en promedio.`);
    }
    return dibujar;
  });

  // 4. El euro con tres relojes
  const EU = EuroDiario, K = 5, ME = 7, pasos = EU.x.slice(1).map((v, i) => 100 * Math.log(v / EU.x[i])), un = N.desvio(pasos), euro = pasos.map((v) => v / un), enero = (a) => EU.meses.find(([, m]) => m === `${a}-01`)[0];
  const mesDe = (i) => { let k = 0; while (k + 1 < EU.meses.length && EU.meses[k + 1][0] <= i) k++; const [a, m] = EU.meses[k][1].split("-"); return `${MES[+m - 1]} de ${a}`; }, razon = (v) => { const q = v.map((o) => o.apertura); return Math.max(...q) / Math.min(...q); };
  D.registrar("euro", (caja) => {
    const m = mandos(caja), cual = D.opciones(m, "El reloj", [["dias", "los días"], ["vol", "la volatilidad"], ["mitad", "la volatilidad, con la regla de la primera mitad"]], () => dibujar()), n = D.deslizador(m, "Época", 1, ME, 1, 3, 0, () => dibujar()), d = dice(), c = D.lienzo(190), a = D.lienzo(250), b = D.lienzo(250); caja.append(d, c, D.el("div", { class: "dos apila" }, [a, b]));
    const R = {}, cuadrado = (v) => v.map((q) => q * q); for (const [k, h] of [["dias", euro.map(() => 1)], ["vol", cuadrado(N.filtro(euro, ...EU.regla))], ["mitad", cuadrado(N.filtro(euro, ...EU.mitad))]]) { const T = [0]; h.forEach((q, i) => T.push(T[i] + q)); R[k] = { T, ep: N.epocas(euro, h, K, S, ME) }; }
    function dibujar() {
      const { T, ep } = R[cual.v], i = n.v - 1, o = ep[i], fin = T[T.length - 1], anios = [2000, 2005, 2010, 2015, 2020, 2025], L = D.abrir(c), E = D.ejes(L, { x0: 0, x1: fin, y0: 0.75, y1: 1.7, iz: 34, marcasX: anios.map((q) => T[enero(q)]), rotX: (t) => String(anios.find((q) => T[enero(q)] === t)), marcasY: [0.8, 1, 1.2, 1.4, 1.6], decY: 1 });
      sombra(L, E, T[o.a], T[o.b], 0.75, 1.62); D.trazo(L.g, EU.x.map((v, t) => [E.X(T[t]), E.Y(v / 1e4)]), col("olvida"), 1.2); D.texto(L.g, `dólares por euro; el eje avanza con ${cual.v === "dias" ? "los días" : "la volatilidad"}`, E.X(0) + 2, 12);
      abanico(a, o.d, o.z, S, "queda", cual.v === "dias" ? "cada 5 días" : "cada 5 unidades"); columnas(b, ep.map((q) => q.apertura), i, { y1: 1.7, marcas: [0, 0.5, 1, 1.5], dec: 1, rot: (j) => mesDe(ep[j].a).slice(-4), linea: 1, titulo: `apertura por ${cual.v === "dias" ? "día" : "unidad de reloj"}` });
      mostrar(d, [c, a, b], `Desde ${mesDe(o.a)}: la apertura es ${num(o.apertura)} por ${cual.v === "dias" ? "día" : "unidad de reloj"}. Entre la época más cerrada y la más abierta hay ${num(razon(ep), 1)} veces.`);
    }
    return dibujar;
  });

  // 5. Una regla que no cambia nunca
  D.registrar("fija", (caja) => {
    const T = euro.length, uno = Array(T).fill(1), m = mandos(caja), cual = D.opciones(m, "La regla", [["rachas", "la del euro, con rachas"], ["parejos", "golpes parejos, sin rachas"]], () => dibujar()), bs = botones(caja), d = dice(), a = D.lienzo(180), b = D.lienzo(180); let semilla = 1; D.boton(bs, "Otra historia", () => { semilla++; dibujar(); }); caja.append(d, a, b);
    function dibujar() {
      const e = Array.from(N.golpes(1, T, 700 + semilla, "parejos")[0]), x = cual.v === "rachas" ? N.regla(e, ...EU.regla).paso : e, ep = N.epocas(x, uno, K, S, ME), v = ep.map((q) => q.apertura), g = Math.max(6, maximo(x) * 1.15), L = D.abrir(a), E = D.ejes(L, { x0: 0, x1: T, y0: -g, y1: g, iz: 30, marcasX: [0, 2000, 4000, 6000] }); barras(L, E, x, "olvida", 0.7); D.texto(L.g, "los pasos de cada día", E.X(0) + 2, 12);
      const y1 = Math.max(2, Math.max(...v) * 1.2); columnas(b, v, -1, { y1, marcas: y1 > 5 ? [0, 2, 4, 6].filter((q) => q < y1) : [0, 1, 2, 3, 4].filter((q) => q < y1), rot: (j) => String(j + 1), linea: 1, titulo: "apertura por día, en siete épocas" }); mostrar(d, [a, b], `La regla no cambió nunca. Aun así, entre la época más cerrada y la más abierta hay ${num(razon(ep), 1)} veces.`);
    }
    return dibujar;
  });
})();
