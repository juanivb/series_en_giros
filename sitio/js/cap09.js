// Las figuras del capítulo 9. Violeta y verde: las dos clases de golpes. Naranja: lo que queda. Azul: lo que olvida.
(function () {
  "use strict";
  const D = Dibujo, N = Nucleo, num = D.num, col = D.color;
  const mandos = (caja) => { const m = D.el("div", { class: "mandos" }); caja.appendChild(m); return m; };
  const botones = (caja) => { const b = D.el("div", { class: "botones" }); caja.appendChild(b); return b; };
  const leyenda = (l) => D.el("div", { class: "leyenda" }, l.map(([texto, c, cl]) => D.el("span", { texto, class: cl || "", style: `--c:var(--${c})` })));
  const dice = () => D.el("p", { class: "rotulo", "aria-live": "polite" });
  const PAN = [[0.6, 0.3], [0, 0.8]], RES = N.potencias(PAN, 40), linea = (E, f, n) => { const o = []; for (let t = 0; t <= n; t++) o.push([E.X(t), E.Y(f(t))]); return o; };

  // 1. Un golpe de más hace girar el abanico
  D.registrar("giro", (caja) => {
    const M = 120, H = 12, s = 0.2, m = mandos(caja), cual = D.opciones(m, "El golpe de más es de", [["1", "la nafta"], ["0", "el pan"]], () => dibujar());
    const h = D.deslizador(m, "Días después del golpe", 0, H, 1, 3, 0, () => dibujar()), g = D.deslizador(m, "Tamaño del golpe", 1, 10, 0.5, 6, 1, () => dibujar());
    const a = D.lienzo(240), b = D.lienzo(240), d = dice(); caja.append(d, D.el("div", { class: "dos desparejo" }, [a, b]));
    const e = [N.golpes(M, H + 1, 31, "parejos"), N.golpes(M, H + 1, 32, "parejos")], X = e[0].map((r, i) => N.camino2(r, e[1][i], PAN)[0]);
    function dibujar() {
      const j = +cual.v, k = h.v, tono = col(j ? "dos" : "uno"), base = X.map((x) => x[k + 1]), con = base.map((v) => v + g.v * RES[k][0][j]), z0 = N.flecha(base, s), z = N.flecha(con, s);
      const giro = z.angulo - z0.angulo, r = giro / (s * g.v), L = D.abrir(a); D.abanico(L, con.map((v) => s * v), z, tono);
      const R = Math.min(L.w, L.h) / 2 - 8, cx = L.w / 2, cy = L.h / 2, p = (q, t) => [cx + R * q * Math.cos(t), cy - R * q * Math.sin(t)];
      D.trazo(L.g, [[cx, cy], p(z0.largo, z0.angulo)], col("tinta"), 2.5); D.punto(L.g, ...p(z0.largo, z0.angulo), 3.5, col("tinta"));
      const arco = []; for (let i = 0; i <= 20; i++) arco.push(p(0.55, z0.angulo + (giro * i) / 20)); D.trazo(L.g, arco, tono, 2);
      const Q = D.abrir(b), E = D.ejes(Q, { x0: 0, x1: H, y0: 0, y1: 1.05, marcasX: [0, 3, 6, 9, 12], marcasY: [0, 0.5, 1], decY: 1 });
      D.trazo(Q.g, linea(E, (t) => RES[t][0][j], H), tono, 2.5); for (let t = 0; t <= H; t++) D.punto(Q.g, E.X(t), E.Y(RES[t][0][j]), 2.5, tono); D.punto(Q.g, E.X(k), E.Y(r), 6, tono);
      d.textContent = `${k === 0 ? "El mismo día" : k === 1 ? "Un día después" : `${k} días después`}, el abanico del pan giró ${num((giro * 180) / Math.PI, 0)} grados: ${num(r)} por unidad de golpe.`;
      a.setAttribute("aria-label", d.textContent); b.setAttribute("aria-label", `Respuesta del pan a un golpe ${j ? "de la nafta" : "propio"}, de 0 a ${H} días`);
    }
    return dibujar;
  });

  // 2. Dos filas de cuadrados y el reparto
  D.registrar("reparto", (caja) => {
    const MAX = 16, n = D.deslizador(mandos(caja), "Días", 1, MAX, 1, 8, 0, () => dibujar()), P = [];
    for (const [tit, c] of [["Golpes del pan", "uno"], ["Golpes de la nafta", "dos"]]) {
      const p = { c, dice: D.el("p"), l: D.lienzo(60) }; caja.appendChild(D.el("div", { class: "panel", style: `--c:var(--${c});margin-top:12px` }, [D.el("h4", { texto: tit }), p.dice, p.l])); P.push(p);
    }
    const d = dice(), b = D.lienzo(26); caja.append(d, b);
    function dibujar() {
      const k = n.v, area = [0, 0];
      P.forEach((p, j) => {
        const u = p.l.clientWidth / MAX, alto = j ? 0.5 : 1; p.l.style.height = Math.ceil(u * alto) + 6 + "px"; const L = D.abrir(p.l), g = L.g, base = L.h - 2, c = col(p.c);
        D.trazo(g, [[0, base], [L.w, base]], col("eje"), 1);
        for (let h = 0; h < k; h++) { const r = RES[h][0][j], q = r * (u - 2); area[j] += r * r; if (q < 0.5) continue; g.globalAlpha = 0.28; g.fillStyle = c; g.fillRect(h * u + 1, base - q, q, q); g.globalAlpha = 1; g.strokeStyle = c; g.lineWidth = 1.5; if (q > 1) g.strokeRect(h * u + 1, base - q, q, q); }
        p.dice.textContent = `Área: ${num(area[j])}`; p.l.setAttribute("aria-label", `Cuadrados de los golpes ${j ? "de la nafta" : "del pan"}. ${p.dice.textContent}`);
      });
      const f = area[1] / (area[0] + area[1]), L = D.abrir(b), x = L.w * (1 - f); L.g.fillStyle = col("uno"); L.g.fillRect(0, 2, Math.max(0, x - 1), 22); L.g.fillStyle = col("dos"); if (f > 0) L.g.fillRect(x + 1, 2, L.w - x - 1, 22);
      d.textContent = `A ${k} ${k === 1 ? "día" : "días"}, de lo que se mueve el pan, el ${num(100 * (1 - f), 0)} % viene de sus propios golpes y el ${num(100 * f, 0)} %, de la nafta.`; b.setAttribute("aria-label", d.textContent);
    }
    return dibujar;
  });

  // 3. El reparto medido en varias tandas
  D.registrar("tandas", (caja) => {
    const F = 8, M = 2000, H = 8, s = 0.2; let semilla = 100, filas;
    const tipo = D.opciones(mandos(caja), "Golpes", [["enormes", "enormes, cada tanto"], ["parejos", "parejos"]], () => { medir(); dibujar(); }), d = dice(), a = D.lienzo(230);
    D.boton(botones(caja), "Otras tandas", () => { semilla += 50; medir(); dibujar(); });
    caja.append(leyenda([["con la varianza", "gris"], ["con las flechas", "dos"], ["valor exacto", "gris", "punteada"]]), d, a);
    function medir() {
      filas = []; for (let f = 0; f < F; f++) {
        const v = [], l = []; for (const j of [0, 1]) { const x = N.golpes(M, H, semilla + 2 * f + j, tipo.v).map((e) => { let q = 0; for (let h = 0; h < H; h++) q += RES[h][0][j] * e[h]; return q; }); v.push(N.desvio(x) ** 2); l.push(-Math.log(N.flecha(x, s).largo)); }
        filas.push([v[1] / (v[0] + v[1]), l[1] / (l[0] + l[1])]);
      }
    }
    medir();
    function dibujar() {
      const q = tipo.v === "enormes" ? 1 : 2, S = [0, 1].map((j) => { let t = 0; for (let h = 0; h < H; h++) t += Math.pow(RES[h][0][j], q); return t; }), ex = S[1] / (S[0] + S[1]), L = D.abrir(a);
      const E = D.ejes(L, { x0: 0, x1: 100, y0: 0, y1: F, iz: 8, marcasX: [0, 25, 50, 75, 100], rotX: (t) => t + " %" });
      D.trazo(L.g, [[E.X(100 * ex), E.Y(0)], [E.X(100 * ex), E.Y(F)]], col("suave"), 1.5, 1, [2, 4]);
      filas.forEach(([v, f], i) => { const y = E.Y(F - i - 0.5); D.trazo(L.g, [[E.X(0), y], [E.X(100), y]], col("linea"), 1); L.g.fillStyle = col("gris"); L.g.fillRect(E.X(100 * v) - 5, y - 5, 10, 10); D.punto(L.g, E.X(100 * f), y, 5.5, col("dos")); });
      const r = (i) => { const o = filas.map((x) => 100 * x[i]); return `de ${num(Math.min(...o), 0)} % a ${num(Math.max(...o), 0)} %`; };
      d.textContent = `Parte de la nafta. Con la varianza, ${r(0)}. Con las flechas, ${r(1)}. Exacto: ${num(100 * ex, 0)} %.`; a.setAttribute("aria-label", d.textContent);
    }
    return dibujar;
  });

  // 4. Proyección local: deshacer el giro
  D.registrar("proyeccion", (caja) => {
    const T = 600, H = 12, V = 60, s = 0.5, T0 = -1.5, T1 = 2.5, m = mandos(caja), tipo = D.opciones(m, "Golpes del pan", [["parejos", "parejos"], ["enormes", "algunos enormes"]], () => dibujar());
    const h = D.deslizador(m, "Plazo h, en días", 0, H, 1, 3, 0, () => dibujar()), g = D.deslizador(m, "Giro que deshacés por unidad de golpe", T0, T1, 0.01, -0.5, 2, () => dibujar());
    const bs = botones(caja), d = dice(), a = D.lienzo(210), b = D.lienzo(210), c = D.lienzo(210); let mejor = 0; D.boton(bs, "Llevar a la cima", () => { g.v = mejor; dibujar(); });
    caja.append(leyenda([["la recta con tu giro", "dos"], ["la recta de siempre", "gris", "guiones"], ["la respuesta verdadera", "gris", "punteada"]]), a, d, D.el("div", { class: "dos desparejo" }, [b, c]));
    const n = T + H + V + 2, eP = N.golpes(1, n, 41, "parejos")[0], eN = N.golpes(1, n, 42, "parejos")[0], u = N.azar(43), sorteo = Float64Array.from(eP, () => u()), S = {};
    for (const t of ["parejos", "enormes"]) S[t] = N.camino2(Float64Array.from(eP, (v, i) => (t === "enormes" && sorteo[i] < 0.05 ? 10 * v : v)), eN, PAN)[0];
    function dibujar() {
      const x = S[tipo.v], k = h.v, pu = [], pd = []; for (let t = V; t < V + T; t++) { pu.push(eN[t]); pd.push(x[t + 1 + k] - x[t]); }
      const largo = (q) => N.flecha(pd.map((v, i) => v - q * pu[i]), s).largo, C = []; mejor = T0; let tope = 0;
      for (let q = T0; q <= T1 + 1e-9; q += 0.02) { const l = largo(q); C.push([q, l]); if (l > tope) { tope = l; mejor = q; } }
      for (let q = mejor - 0.02; q <= mejor + 0.02; q += 0.005) { const l = largo(q); if (l > tope) { tope = l; mejor = q; } } mejor = Math.round(mejor * 100) / 100;
      let mu = 0, md = 0, uu = 0, ud = 0; for (let i = 0; i < T; i++) { mu += pu[i] / T; md += pd[i] / T; } for (let i = 0; i < T; i++) { uu += (pu[i] - mu) ** 2; ud += (pu[i] - mu) * (pd[i] - md); }
      const recta = ud / uu, real = RES[k][0][1], z = N.flecha(pd.map((v, i) => v - g.v * pu[i]), s), tono = col("dos"), Y = 9;
      let L = D.abrir(a), E = D.ejes(L, { x0: -3.5, x1: 3.5, y0: -Y, y1: Y, marcasX: [-2, 0, 2], marcasY: [-5, 0, 5], rotX: (t) => (t ? num(t, 0) : "golpe de la nafta") });
      L.g.save(); L.g.beginPath(); L.g.rect(30, 0, L.w, L.h - 18); L.g.clip(); pu.forEach((v, i) => D.punto(L.g, E.X(v), E.Y(pd[i]), 2.2, col("gris"), 0.45));
      D.trazo(L.g, [[E.X(-3.5), E.Y(md + recta * (-3.5 - mu))], [E.X(3.5), E.Y(md + recta * (3.5 - mu))]], col("suave"), 2, 1, [7, 5]); D.trazo(L.g, [[E.X(-3.5), E.Y(-3.5 * g.v)], [E.X(3.5), E.Y(3.5 * g.v)]], tono, 2.5); L.g.restore();
      D.texto(L.g, `cuánto se movió el pan en ese plazo`, E.X(-3.5) + 4, 14); D.abanico(D.abrir(b), pd.map((v, i) => s * (v - g.v * pu[i])), z, tono);
      L = D.abrir(c); const y1 = Math.max(0.3, Math.ceil(tope * 10 + 0.5) / 10); E = D.ejes(L, { x0: T0, x1: T1, y0: 0, y1, marcasX: [-1, 0, 1, 2], rotX: (t) => num(t, 0), marcasY: [0, y1 / 2, y1], decY: 2, iz: 40 });
      D.trazo(L.g, [[E.X(real), E.Y(0)], [E.X(real), E.Y(y1)]], col("suave"), 1.5, 1, [2, 4]); D.trazo(L.g, [[E.X(recta), E.Y(0)], [E.X(recta), E.Y(y1)]], col("suave"), 1.5, 1, [7, 5]);
      D.trazo(L.g, C.map(([q, l]) => [E.X(q), E.Y(l)]), tono, 2.5); D.punto(L.g, E.X(g.v), E.Y(z.largo), 6, tono); D.texto(L.g, "largo de z", E.X(T0) + 4, 14);
      d.textContent = `Deshaciendo ${num(g.v)}, la flecha promedio mide ${num(z.largo)}. La cima está en ${num(mejor)}; la recta de siempre da ${num(recta)}; la verdadera es ${num(real)}.`;
      a.setAttribute("aria-label", `600 días: golpe de la nafta contra movimiento del pan ${k} días después`); b.setAttribute("aria-label", `Flechas después de deshacer el giro; el promedio mide ${num(z.largo)}`); c.setAttribute("aria-label", d.textContent);
    }
    return dibujar;
  });

  // 5. Consumo y producto de Estados Unidos
  D.registrar("eeuu", (caja) => {
    const J = Datos.eeuu, H = J.modelo.length - 1, que = D.opciones(mandos(caja), "Se mira la respuesta de", [["1", "el producto"], ["0", "el consumo"]], () => dibujar()), P = [];
    const dos = D.el("div", { class: "dos" });
    for (const [tit, c] of [["Golpe que mueve al consumo", "queda"], ["Golpe del producto solo", "olvida"]]) { const p = { c, tit, dice: D.el("p"), l: D.lienzo(230) }; dos.appendChild(D.el("div", { class: "panel", style: `--c:var(--${c})` }, [D.el("h4", { texto: tit }), p.dice, p.l])); P.push(p); }
    caja.append(dos, leyenda([["con el modelo", "tinta"], ["proyección local", "tinta", "guiones"], ["proyección con la flecha", "tinta", "punteada"]]));
    function dibujar() {
      const i = +que.v;
      P.forEach((p, j) => {
        const L = D.abrir(p.l), E = D.ejes(L, { x0: 0, x1: H, y0: -0.8, y1: 1.6, marcasX: [0, 8, 16, 24], marcasY: [-0.5, 0, 0.5, 1, 1.5], decY: 1, rotX: (t) => (t === H ? "24 trim." : String(t)) }), c = col(p.c), f = (q) => linea(E, (t) => J[q][t][i][j], H);
        L.g.save(); L.g.globalAlpha = 0.16; L.g.fillStyle = c; L.g.beginPath(); f("alto").concat(f("bajo").reverse()).forEach((q, k) => (k ? L.g.lineTo(...q) : L.g.moveTo(...q))); L.g.fill(); L.g.restore();
        D.trazo(L.g, [[E.X(0), E.Y(0)], [E.X(H), E.Y(0)]], col("eje"), 1.5); D.trazo(L.g, f("modelo"), c, 2.5); D.trazo(L.g, f("proyeccion"), c, 1.8, 1, [7, 5]); D.trazo(L.g, f("flecha"), c, 1.8, 1, [1, 4]);
        p.dice.textContent = `Al llegar, ${num(J.modelo[0][i][j])} %; a los 8 trimestres, ${num(J.modelo[8][i][j])} %; a los 24, ${num(J.modelo[24][i][j])} %`; p.l.setAttribute("aria-label", `${p.tit}. ${p.dice.textContent}`);
      });
    }
    return dibujar;
  });

  // 6. Dos series atadas: todos los golpes terminan sobre una recta
  D.registrar("atadas", (caja) => {
    const MAX = 40, m = mandos(caja), a = D.deslizador(m, "Cuánto corrige A", 0, 0.5, 0.05, 0.3, 2, () => dibujar()), b = D.deslizador(m, "Cuánto corrige B", 0, 0.5, 0.05, 0.1, 2, () => dibujar()), n = D.deslizador(m, "Pasos", 1, MAX, 1, 15, 0, () => { parar(); dibujar(); });
    const parar = D.animador(botones(caja), n, MAX, () => dibujar(), 110), d = dice(), pl = D.lienzo(320), ap = D.lienzo(140), re = D.lienzo(140);
    const der = D.el("div", {}, [leyenda([["apertura del precio de A", "queda"], ["apertura de la diferencia", "olvida"]]), ap, leyenda([["parte del golpe de A en el precio de A", "uno"], ["y en el de B", "uno", "guiones"]]), re]);
    caja.append(D.el("div", { class: "leyenda" }, [D.el("span", { texto: "golpe que nace en A", style: "--c:var(--uno)" }), D.el("span", { texto: "golpe que nace en B", style: "--c:var(--dos)" })]), d, D.el("div", { class: "dos" + (caja.clientWidth < 600 ? " desparejo" : "") }, [pl, der]));
    function dibujar() {
      const k = n.v, R = N.potencias([[1 - a.v, a.v], [b.v, 1 - b.v]], MAX), L = D.abrir(pl), lado = Math.min(L.w, L.h) - 52, x0 = (L.w - lado) / 2 + 8, y0 = L.h - 26, P = (x, y) => [x0 + (x + 0.05) * (lado / 1.15), y0 - (y + 0.05) * (lado / 1.15)], atadas = a.v + b.v > 0;
      D.trazo(L.g, [P(0, -0.05), P(0, 1.1)], col("eje"), 1); D.trazo(L.g, [P(-0.05, 0), P(1.1, 0)], col("eje"), 1); D.trazo(L.g, [P(-0.05, -0.05), P(1.1, 1.1)], col("suave"), 1.5, 1, [6, 4]);
      D.texto(L.g, "precio de A", P(1.1, 0)[0], P(0, 0)[1] + 18, "right"); D.texto(L.g, "precio de B", P(0, 1.1)[0] - 4, P(0, 1.1)[1] - 6, "left");
      [["uno", 0], ["dos", 1]].forEach(([c, j]) => { const q = []; for (let h = 0; h < k; h++) q.push(P(R[h][0][j], R[h][1][j])); D.trazo(L.g, q, col(c), 2.5); q.forEach((p, i) => D.punto(L.g, p[0], p[1], i === k - 1 ? 6 : 3, col(c))); });
      const V = [[], []], G = [], Q = [[0, 0], [0, 0]]; let g = 0;
      for (let h = 0; h < MAX; h++) { for (const i of [0, 1]) { for (const j of [0, 1]) Q[i][j] += R[h][i][j] ** 2; V[i].push(Q[i].slice()); } g += (R[h][0][0] - R[h][1][0]) ** 2 + (R[h][0][1] - R[h][1][1]) ** 2; G.push(g); }
      const tot = (i, h) => V[i][h][0] + V[i][h][1], parte = (i, h) => (100 * V[i][h][0]) / tot(i, h), y1 = Math.max(10, Math.ceil(Math.max(tot(0, MAX - 1), G[MAX - 1]) / 10) * 10);
      let l = D.abrir(ap), E = D.ejes(l, { x0: 1, x1: MAX, y0: 0, y1, marcasX: [1, 10, 20, 30, 40], marcasY: [0, y1 / 2, y1] });
      const curva = (f) => { const o = []; for (let h = 0; h < MAX; h++) o.push([E.X(h + 1), E.Y(f(h))]); return o; };
      D.trazo(l.g, curva((h) => tot(0, h)), col("queda"), 2.5); D.trazo(l.g, curva((h) => G[h]), col("olvida"), 2.5); D.punto(l.g, E.X(k), E.Y(tot(0, k - 1)), 4.5, col("queda")); D.punto(l.g, E.X(k), E.Y(G[k - 1]), 4.5, col("olvida"));
      l = D.abrir(re); E = D.ejes(l, { x0: 1, x1: MAX, y0: 0, y1: 104, marcasX: [1, 10, 20, 30, 40], marcasY: [0, 50, 100] });
      D.trazo(l.g, curva((h) => parte(0, h)), col("uno"), 2.5); D.trazo(l.g, curva((h) => parte(1, h)), col("uno"), 2.5, 1, [7, 5]); D.punto(l.g, E.X(k), E.Y(parte(0, k - 1)), 4.5, col("uno")); D.punto(l.g, E.X(k), E.Y(parte(1, k - 1)), 4.5, col("uno"));
      d.textContent = atadas ? `A los ${k} pasos, el golpe de A movió ${num(R[k - 1][0][0])} a A y ${num(R[k - 1][1][0])} a B; el de B, ${num(R[k - 1][0][1])} y ${num(R[k - 1][1][1])}. A la larga terminan en ${num(b.v / (a.v + b.v))} y ${num(a.v / (a.v + b.v))}.` : "Nadie corrige: cada golpe se queda donde nació, y no hay recta que los junte.";
      pl.setAttribute("aria-label", d.textContent); ap.setAttribute("aria-label", `A los ${k} pasos, apertura del precio de A ${num(tot(0, k - 1), 1)}; de la diferencia, ${num(G[k - 1], 1)}`); re.setAttribute("aria-label", `Parte del golpe de A: ${num(parte(0, k - 1), 0)} % en el precio de A y ${num(parte(1, k - 1), 0)} % en el de B`);
    }
    return dibujar;
  });
})();
