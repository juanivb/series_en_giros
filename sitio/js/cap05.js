// Las figuras del capítulo 5.
(function () {
  "use strict";
  const D = Dibujo, N = Nucleo, num = D.num, col = D.color, S = 0.7;
  const mandos = (caja) => { const m = D.el("div", { class: "mandos" }); caja.appendChild(m); return m; };
  const botones = (caja) => { const b = D.el("div", { class: "botones" }); caja.appendChild(b); return b; };
  const dice = () => D.el("p", { class: "rotulo", "aria-live": "polite" });
  const mostrar = (d, cs, t) => { d.textContent = t; cs.forEach((c) => c.setAttribute("aria-label", t)); };
  const media = (v) => v.reduce((a, q) => a + q, 0) / v.length, grados = (a) => num((a * 180) / Math.PI, 0);
  // La flecha de cada uno (puntos violetas dentro del círculo) y la de todos juntos, que es su promedio (verde)
  function rueda(c, puntos, titulo, cual) {
    const L = D.abrir(c), g = L.g, R = Math.min(L.w, L.h) / 2 - 8, cx = L.w / 2, cy = L.h / 2, P = (q) => [cx + R * q.c, cy - R * q.k], z = { c: media(puntos.map((q) => q.c)), k: media(puntos.map((q) => q.k)) };
    g.save(); g.strokeStyle = col("eje"); g.beginPath(); g.arc(cx, cy, R, 0, 7); g.stroke(); g.restore();
    puntos.forEach((q, i) => { const e = i === cual; D.trazo(g, [[cx, cy], P(q)], col("uno"), e ? 4 : 1, e ? 1 : cual === undefined ? 0.12 : 0.4); D.punto(g, ...P(q), e ? 5 : 3, col("uno"), e ? 1 : 0.6); });
    D.trazo(g, [[cx, cy], P(z)], col("dos"), 5); D.punto(g, ...P(z), 4.5, col("dos")); D.punto(g, cx, cy, 3, col("tinta")); D.texto(g, titulo, 2, 12); return Math.hypot(z.c, z.k);
  }

  // 1. Cien personas una vez, o una persona cien días
  D.registrar("manos", (caja) => {
    const m = mandos(caja), que = D.opciones(m, "Qué les pedís", [["mano", "que digan con qué mano escriben"], ["moneda", "que tiren una moneda"]], () => dibujar()), bs = botones(caja), d = dice(), a = D.lienzo(230), b = D.lienzo(230); let semilla = 1;
    D.boton(bs, "Preguntar de nuevo", () => { semilla++; dibujar(); }); caja.append(d, D.el("div", { class: "dos" }, [a, b]));
    function tablero(c, v, titulo) { const L = D.abrir(c), p = Math.min(L.w, L.h - 22) / 10, x0 = (L.w - 10 * p) / 2; v.forEach((si, i) => { const x = x0 + (i % 10 + 0.5) * p, y = 22 + (Math.floor(i / 10) + 0.5) * p; if (si) D.punto(L.g, x, y, p * 0.36, col("uno")); else { L.g.strokeStyle = col("gris"); L.g.lineWidth = 1.2; L.g.beginPath(); L.g.arc(x, y, p * 0.32, 0, 7); L.g.stroke(); } }); D.texto(L.g, titulo, L.w / 2, 12, "center"); }
    function dibujar() {
      const u = N.azar(40 + semilla), mano = que.v === "mano", q = mano ? 0.1 : 0.5, muchos = Array.from({ length: 100 }, () => u() < q), el = u() < q, uno = Array.from({ length: 100 }, () => (mano ? el : u() < q)), n = (v) => v.filter(Boolean).length, que2 = mano ? "con la izquierda" : "caras";
      tablero(a, muchos, "cien personas, una vez"); tablero(b, uno, "una persona, cien días"); mostrar(d, [a, b], `Cien personas, una vez: ${n(muchos)} ${que2}. Una persona, cien días: ${n(uno)} ${que2}.`);
    }
    return dibujar;
  });

  // 2. La flecha de cada uno y la de la multitud
  D.registrar("flechas", (caja) => {
    const M = 120, LARGOS = [1, 2, 3, 5, 7, 10, 15, 20, 30, 50, 70, 100, 150, 200, 300, 500, 700, 1000], m = mandos(caja), regla = D.opciones(m, "La regla", [["una", "la misma para todos"], ["propia", "cada uno la suya"]], () => dibujar()), mem = D.opciones(m, "La memoria", [["0", "ninguna"], ["0.9", "0,9"], ["0.99", "0,99"]], () => dibujar()), n = D.deslizador(m, "Días de historia", 0, LARGOS.length - 1, 1, 0, (k) => String(LARGOS[k]), () => { parar(); dibujar(); }), parar = D.animador(botones(caja), n, LARGOS.length - 1, () => dibujar(), 350), d = dice(), a = D.lienzo(270), b = D.lienzo(270);
    caja.append(d, D.el("div", { class: "dos apila" }, [a, b])); const propio = N.golpes(1, M, 77, "parejos")[0], cache = {};
    // sumas corridas de cos y sen: la flecha de cada uno en cualquier largo
    const datos = (f) => cache[f] || (cache[f] = N.gente(M, 1000, 78, +f).map((r) => { const v = []; let c = 0, k = 0, i = 0; r.forEach((x, t) => { c += Math.cos(S * x); k += Math.sin(S * x); if (t + 1 === LARGOS[i]) { v.push({ c: c / (t + 1), k: k / (t + 1), hoy: x }); i++; } }); return v; }));
    function dibujar() {
      const g = regla.v === "propia" ? 1.5 : 0, v = datos(mem.v).map((r, i) => { const q = r[n.v], w = S * g * propio[i]; return { c: q.c * Math.cos(w) - q.k * Math.sin(w), k: q.c * Math.sin(w) + q.k * Math.cos(w), hoy: q.hoy + g * propio[i] }; }), z = N.flecha(v.map((q) => q.hoy), S), L = D.abrir(a); D.abanico(L, v.map((q) => S * q.hoy), z, col("dos")); D.texto(L.g, "todos, el último día", 2, 12);
      const todos = rueda(b, v, "cada uno, toda su historia"), uno = media(v.map((q) => Math.hypot(q.c, q.k))), T = LARGOS[n.v]; mostrar(d, [a, b], `Con ${T} ${T === 1 ? "día" : "días"} de historia, la flecha de cada uno mide ${num(uno)} en promedio. La de todos juntos, ${num(todos)}.`);
    }
    return dibujar;
  });

  // 3. Cuánto es largo
  D.registrar("cuanto", (caja) => {
    const T = 2000, m = mandos(caja), f = D.deslizador(m, "Memoria", 0, 0.99, 0.01, 0.9, 2, () => dibujar()), bs = botones(caja), d = dice(), c = D.lienzo(270); let semilla = 1; D.boton(bs, "Otras doce", () => { semilla++; dibujar(); }); caja.append(d, c);
    function dibujar() {
      const L = D.abrir(c), E = D.ejes(L, { x0: 0, x1: T, y0: -1.6, y1: 1.6, iz: 34, marcasX: [0, 500, 1000, 1500, 2000], marcasY: [-1, 0, 1] }), g = L.g, q = (1 + f.v) / (1 - f.v), borde = []; g.save(); g.beginPath(); g.rect(E.X(0), E.Y(1.6), E.X(T) - E.X(0), E.Y(-1.6) - E.Y(1.6)); g.clip();
      for (const r of N.gente(12, T, 90 + semilla, f.v)) { let a = 0; const p = []; r.forEach((x, t) => { a += x; if (t < 40 || t % 5 === 0) p.push([E.X(t + 1), E.Y(a / (t + 1))]); }); D.trazo(g, p, col("uno"), 1.3, 0.75); }
      // el límite: dos errores estándar, con la cuenta exacta de cuántos datos valen
      { let S1 = 0, S2 = 0, p = 1; for (let t = 1; t <= T; t++) { if (t > 1) { p *= f.v; S1 += p; S2 += (t - 1) * p; } if (t < 40 || t % 10 === 0) borde.push([t, 2 / Math.sqrt(t / (1 + 2 * (S1 - S2 / t)))]); } }
      for (const s of [1, -1]) D.trazo(g, borde.map(([t, v]) => [E.X(t), E.Y(s * v)]), col("tinta"), 1.4, 1, [5, 4]); g.restore(); D.texto(g, "promedio hasta ese día, en doce historias", E.X(T), 12, "right");
      mostrar(d, [c], `Con memoria ${num(f.v)}, 2000 datos valen por ${num(N.valePor(T, f.v), 0)} sueltos.`);
    }
    return dibujar;
  });

  // 4. Once empresas
  D.registrar("empresas", (caja) => {
    const F = Datos.empresas, X = F.x.map((r) => r.map(Math.log)), V = { nivel: X, pasos: X.map((r) => r.slice(1).map((v, t) => v - r[t])) }, m = mandos(caja), que = D.opciones(m, "Qué mirás", [["nivel", "cuánto invierte cada año"], ["pasos", "cuánto cambia de un año al otro"]], () => dibujar()), cual = D.opciones(m, "La empresa", [5, 8, 4, 2, 1, 7, 9, 10, 6, 0, 3].map((i) => [String(i), F.nombres[i]]), () => dibujar()), d = dice(), a = D.lienzo(270), b = D.lienzo(270); caja.append(d, D.el("div", { class: "dos apila" }, [a, b]));
    function dibujar() {
      const v = V[que.v], i = +cual.v, nivel = que.v === "nivel", todo = v.flat(), g = media(todo), u = N.desvio(todo), z = v.map((r) => N.flecha(r.map((q) => (q - g) / u), S)), L = D.abrir(a), n = v[0].length, E = D.ejes(L, nivel ? { x0: 0, x1: n - 1, y0: Math.log(0.7), y1: Math.log(2600), iz: 40, marcasX: [0, 5, 10, 15], rotX: (t) => String(1935 + t), marcasY: [1, 10, 100, 1000].map(Math.log), rotY: (q) => num(Math.exp(q), 0) } : { x0: 0, x1: n - 1, y0: Math.log(0.3), y1: Math.log(3.4), iz: 40, marcasX: [0, 5, 10, 15], rotX: (t) => String(1936 + t), marcasY: [0.5, 1, 2].map(Math.log), rotY: (q) => `×${num(Math.exp(q), Math.exp(q) < 0.9 ? 1 : 0)}` });
      v.forEach((r, j) => { if (j !== i) D.trazo(L.g, r.map((q, t) => [E.X(t), E.Y(q)]), col("gris"), 1.2, 0.6); }); D.trazo(L.g, v[i].map((q, t) => [E.X(t), E.Y(q)]), col("uno"), 3); D.texto(L.g, nivel ? "inversión, en millones de dólares" : "por cuánto se multiplicó en el año", E.X(0) + 4, 12);
      const todas = rueda(b, z, "la flecha de cada empresa", i); mostrar(d, [a, b], `${F.nombres[i]}: su flecha mide ${num(z[i].largo)} y gira ${grados(z[i].angulo)}°. La de las once juntas mide ${num(todas)}. De lo que varía, el ${num(100 * N.entre(v), nivel ? 0 : 1)} % es diferencia entre empresas.`);
    }
    return dibujar;
  });

  // 5. La apuesta
  D.registrar("apuesta", (caja) => {
    const M = 200, T = 100, m = mandos(caja), n = D.deslizador(m, "Ronda", 0, T, 1, T, 0, () => { parar(); dibujar(); }), bs = botones(caja), parar = D.animador(bs, n, T, () => dibujar(), 90), d = dice(), c = D.lienzo(300), log = Math.log10; let semilla = 1, J = null;
    const jugar = () => { const u = N.azar(300 + semilla); J = Array.from({ length: M }, () => { const p = [100]; for (let t = 0; t < T; t++) p.push(p[t] * (u() < 0.5 ? 1.5 : 0.6)); return p; }); }; jugar();
    D.boton(bs, "Otros jugadores", () => { semilla++; jugar(); dibujar(); }); caja.append(d, c);
    const plata = (v) => (v < 1 ? `${num(100 * v, v < 0.1 ? 1 : 0)} centavos` : v < 10 ? `${num(v, 1)} pesos` : `${num(v, 0).replace(/\B(?=(\d{3})+(?!\d))/g, ".")} pesos`);
    function dibujar() {
      const k = n.v, L = D.abrir(c), E = D.ejes(L, { x0: 0, x1: T, y0: -6, y1: 8, iz: 66, marcasX: [0, 25, 50, 75, 100], marcasY: [-4, -2, 0, 2, 4, 6], rotY: (v) => ({ "-4": "0,0001", "-2": "0,01", 0: "1", 2: "100", 4: "10.000", 6: "1.000.000" })[v] }), orden = (t) => J.map((p) => p[t]).sort((a, b) => a - b), medio = (t) => { const v = orden(t); return Math.sqrt(v[M / 2 - 1] * v[M / 2]); };
      for (const p of J) D.trazo(L.g, p.slice(0, k + 1).map((v, t) => [E.X(t), E.Y(log(v))]), col("gris"), 1, 0.28); const ts = Array.from({ length: k + 1 }, (_, t) => t);
      D.trazo(L.g, ts.map((t) => [E.X(t), E.Y(log(100 * 1.05 ** t))]), col("dos"), 2.5, 1, [7, 5]); D.trazo(L.g, ts.map((t) => [E.X(t), E.Y(log(medio(t)))]), col("uno"), 3); D.texto(L.g, "pesos de cada jugador", E.X(0) + 4, 12);
      const v = orden(k), ganan = v.filter((q) => q > 100).length; mostrar(d, [c], k === 0 ? "Ronda 0. Todos empiezan con 100 pesos." : `Ronda ${k}. El promedio de todas las historias posibles es de ${plata(100 * 1.05 ** k)}. El jugador del medio tiene ${plata(medio(k))}. De los 200, van ganando ${ganan}.`);
    }
    return dibujar;
  });
})();
