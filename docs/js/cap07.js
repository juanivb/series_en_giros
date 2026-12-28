// Las figuras del capítulo 7. Violeta y verde: las dos series. Lo que está pintado de un color dice que esa serie va antes.
(function () {
  "use strict";
  const D = Dibujo, N = Nucleo, num = D.num, col = D.color, GR = Math.PI / 180;
  const mandos = (caja) => { const m = D.el("div", { class: "mandos" }); caja.appendChild(m); return m; };
  const botones = (caja) => { const b = D.el("div", { class: "botones" }); caja.appendChild(b); return b; };
  const leyenda = (l) => D.el("div", { class: "leyenda" }, l.map(([texto, c, cl]) => D.el("span", { texto, class: cl || "", style: `--c:var(--${c})` })));
  const dice = () => D.el("p", { class: "rotulo", "aria-live": "polite" });
  const por = (A, B) => A.map((f) => [0, 1, 2].map((j) => f[0] * B[0][j] + f[1] * B[1][j] + f[2] * B[2][j])), ap = (A, v) => A.map((f) => f[0] * v[0] + f[1] * v[1] + f[2] * v[2]);
  const giraX = (a) => [[1, 0, 0], [0, Math.cos(a), -Math.sin(a)], [0, Math.sin(a), Math.cos(a)]], giraY = (a) => [[Math.cos(a), 0, Math.sin(a)], [0, 1, 0], [-Math.sin(a), 0, Math.cos(a)]];

  // 1. El libro que se da vuelta en dos órdenes
  D.registrar("libro", (caja) => {
    const K = 60, m = mandos(caja), a = D.deslizador(m, "Cuánto se gira cada vez, en grados", 5, 90, 5, 90, 0, () => dibujar()), t = D.deslizador(m, "Avance", 0, K, 1, K, 0, () => { parar(); dibujar(); }), parar = D.animador(botones(caja), t, K, () => dibujar(), 45), d = dice();
    const P = ["Primero hacia adelante, después al costado", "Primero al costado, después hacia adelante"].map((tit) => { const l = D.lienzo(230); return { l, tit, c: D.el("div", { class: "panel sinmarca" }, [D.el("h4", { texto: tit }), l]) }; });
    caja.append(d, D.el("div", { class: "dos" }, P.map((p) => p.c))); const V = por(giraX(18 * GR), giraY(-28 * GR)), T = [0.62, 0.9, 0.16];
    function dibujar() {
      const g = a.v * GR, p = Math.min(1, (2 * t.v) / K) * g, q = Math.max(0, (2 * t.v) / K - 1) * g;
      P.forEach((o, i) => {
        const L = D.abrir(o.l), r = Math.min(L.w, L.h) / 2.45, M = por(V, i ? por(giraX(q), giraY(p)) : por(giraY(q), giraX(p))), pos = (v) => { const w = ap(M, v); return [L.w / 2 + r * w[0], L.h / 2 - r * w[1]]; };
        for (const [e, sg, c, al] of [[2, 1, "uno", 1], [2, -1, "dos", 1], [0, -1, "tinta", 0.75], [0, 1, "gris", 0.35], [1, 1, "gris", 0.35], [1, -1, "gris", 0.35]]) {
          const n = [0, 0, 0]; n[e] = sg; if (ap(M, n)[2] <= 1e-9) continue; const [f, h] = [0, 1, 2].filter((x) => x !== e), Q = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([x, y]) => { const v = [0, 0, 0]; v[e] = sg * T[e]; v[f] = x * T[f]; v[h] = y * T[h]; return pos(v); });
          L.g.save(); L.g.beginPath(); Q.forEach((z, k) => (k ? L.g.lineTo(...z) : L.g.moveTo(...z))); L.g.closePath(); L.g.globalAlpha = al; L.g.fillStyle = col(c); L.g.fill(); L.g.globalAlpha = 1; L.g.strokeStyle = col("tinta"); L.g.lineWidth = 1.2; L.g.stroke(); L.g.restore();
          if (c === "uno") [[0.55, 0.42], [0.35, 0.3]].forEach(([y, x]) => D.trazo(L.g, [pos([-x, y, T[2]]), pos([x, y, T[2]])], "#fff", 3.5));
        }
        o.l.setAttribute("aria-label", `Un libro girado: ${o.tit.toLowerCase()}`);
      });
      d.textContent = t.v < K ? "Girando…" : `Los mismos dos giros de ${num(a.v, 0)} grados. Los dos libros terminan a ${num(N.desorden(g) / GR, 1)} grados uno del otro.`;
    }
    return dibujar;
  });

  // 2. El camino en el plano y el área que deja
  D.registrar("camino", (caja) => {
    const T = 48, m = mandos(caja), f = D.opciones(m, "Las dos series", [["sube", "suben"], ["loma", "suben y bajan"]], () => dibujar()), k = D.deslizador(m, "Demora de la verde (negativa: va antes)", -8, 8, 1, 5, 0, () => dibujar()), t = D.deslizador(m, "Pasos", 0, T, 1, T, 0, () => { parar(); dibujar(); }), parar = D.animador(botones(caja), t, T, () => dibujar(), 60);
    const d = dice(), a = D.lienzo(240), b = D.lienzo(260); caja.append(leyenda([["la violeta", "uno"], ["la verde", "dos"]]), d, D.el("div", { class: "dos apila" }, [a, b]));
    const sig = (x) => 1 / (1 + Math.exp(-x / 1.6));
    function dibujar() {
      const g = f.v === "sube" ? (q) => sig(q - 24) : (q) => sig(q - 16) - sig(q - 32), n = t.v, x = [], y = []; for (let i = 0; i <= T; i++) { x.push(g(i)); y.push(g(i - k.v)); }
      const u = x.slice(1).map((v, i) => v - x[i]), v = y.slice(1).map((w, i) => w - y[i]), A = N.area(u, v, n), quien = Math.abs(A) < 0.005 ? null : A > 0 ? "uno" : "dos"; let L = D.abrir(a), E = D.ejes(L, { x0: 0, x1: T, y0: -0.05, y1: 1.08, iz: 6, marcasX: [0, 12, 24, 36, 48] });
      [y, x].forEach((w, i) => { D.trazo(L.g, w.slice(0, n + 1).map((q, j) => [E.X(j), E.Y(q)]), col(i ? "uno" : "dos"), 2.5); D.punto(L.g, E.X(n), E.Y(w[n]), 4.5, col(i ? "uno" : "dos")); });
      L = D.abrir(b); const r = Math.min(L.w - 50, L.h - 44), x0 = (L.w - r) / 2, y0 = L.h - 24, p = (i) => [x0 + r * x[i], y0 - r * y[i]], C = []; for (let i = 0; i <= n; i++) C.push(p(i));
      D.trazo(L.g, [[x0, y0], [x0 + r, y0]], col("eje"), 1); D.trazo(L.g, [[x0, y0], [x0, y0 - r]], col("eje"), 1); D.texto(L.g, "violeta", x0 + r, y0 + 16, "right"); D.texto(L.g, "verde", x0 - 4, y0 - r - 6, "left");
      if (quien) { L.g.save(); L.g.globalAlpha = 0.28; L.g.fillStyle = col(quien); L.g.beginPath(); C.forEach((q, i) => (i ? L.g.lineTo(...q) : L.g.moveTo(...q))); L.g.closePath(); L.g.fill(); L.g.restore(); }
      D.trazo(L.g, [C[0], C[n]], col("suave"), 1.5, 1, [6, 4]); D.trazo(L.g, C, col("tinta"), 2.5); D.punto(L.g, ...C[n], 5, col("tinta"));
      d.textContent = `Área: ${num(A)}. ` + (quien ? `Va antes la ${quien === "uno" ? "violeta" : "verde"}.` : "Van juntas: el camino no se sale de la recta."); a.setAttribute("aria-label", "Las dos series en el tiempo"); b.setAttribute("aria-label", "El camino de las dos series en el plano. " + d.textContent);
    }
    return dibujar;
  });

  // 3. El abanico en la esfera: la altura es el orden
  D.registrar("esfera", (caja) => {
    const M = 2000, VER = 150, T = 16, s = 0.2, m = mandos(caja), q = D.opciones(m, "Quién va antes", [["1", "la violeta"], ["0", "ninguna: van juntas"], ["-1", "la verde"]], () => dibujar()), n = D.deslizador(m, "Pasos", 1, T, 1, 12, 0, () => { parar(); dibujar(); }), o = D.deslizador(m, "Mirar desde", -90, 90, 5, 30, 0, () => dibujar()), parar = D.animador(botones(caja), n, T, () => dibujar(), 220);
    const d = dice(), a = D.lienzo(320), b = D.lienzo(240); caja.append(leyenda([["una historia", "gris"], ["promedio, si va antes la violeta", "uno"], ["si va antes la verde", "dos"]]), d, D.el("div", { class: "dos apila" }, [a, b])); const hechas = {};
    const datos = (c) => (hechas[c] = hechas[c] || (() => { const [u, v] = N.parejas(M, T, 41, +c, 0.9), z = [], ar = []; for (let i = 0; i <= T; i++) { const p = [0, 0, 0]; let w = 0; for (let h = 0; h < M; h++) { const e = N.esfera(u[h], v[h], s, i); p[0] += e[1] / M; p[1] += e[2] / M; p[2] += e[3] / M; w += N.area(u[h], v[h], i) / M; } z.push(p); ar.push(w); } return { u, v, z, ar }; })());
    function dibujar() {
      const X = datos(q.v), k = n.v, tono = col(q.v === "1" ? "uno" : q.v === "-1" ? "dos" : "tinta"), L = D.abrir(a), R = Math.min(L.w, L.h) / 2 - 16, cx = L.w / 2, cy = L.h / 2, az = o.v * GR, el = 14 * GR;
      const p = ([x, y, z]) => { const h = x * Math.cos(az) - y * Math.sin(az), f = x * Math.sin(az) + y * Math.cos(az); return [cx + R * h, cy - R * (z * Math.cos(el) + f * Math.sin(el))]; };
      L.g.strokeStyle = col("eje"); L.g.lineWidth = 1; L.g.beginPath(); L.g.arc(cx, cy, R, 0, 7); L.g.stroke(); const ec = []; for (let i = 0; i <= 72; i++) ec.push(p([Math.cos(i * 5 * GR), Math.sin(i * 5 * GR), 0])); D.trazo(L.g, ec, col("eje"), 1.2);
      D.trazo(L.g, [p([-1, 0, 0]), p([1, 0, 0])], col("uno"), 1.4, 0.7); D.trazo(L.g, [p([0, -1, 0]), p([0, 1, 0])], col("dos"), 1.4, 0.7); D.trazo(L.g, [p([0, 0, -1]), p([0, 0, 1])], col("eje"), 1.2, 1, [4, 4]);
      for (let h = 0; h < VER; h++) { const e = N.esfera(X.u[h], X.v[h], s, k); D.punto(L.g, ...p([e[1], e[2], e[3]]), 2.3, col("gris"), 0.6); }
      const f = p(X.z[k]); D.trazo(L.g, [[cx, cy], f], tono, 6); D.punto(L.g, ...f, 5.5, tono); D.texto(L.g, "altura: el orden", cx + 6, cy - R * Math.cos(el) + 14);
      const Q = D.abrir(b), E = D.ejes(Q, { x0: 0, x1: T, y0: -0.4, y1: 0.4, marcasX: [0, 4, 8, 12, 16], marcasY: [-0.3, 0, 0.3], decY: 1 }); D.trazo(Q.g, X.z.map((v, i) => [E.X(i), E.Y(v[2])]), tono, 2.5); D.punto(Q.g, E.X(k), E.Y(X.z[k][2]), 5.5, tono); D.texto(Q.g, "altura de la flecha promedio", E.X(0) + 4, 14);
      d.textContent = `${k === 1 ? "Con 1 paso" : `Con ${k} pasos`}, la flecha promedio está a una altura de ${num(X.z[k][2])}. El área promedio es ${num(X.ar[k], 1)}.`; a.setAttribute("aria-label", "Una bola con 150 historias y la flecha promedio. " + d.textContent); b.setAttribute("aria-label", "La altura de la flecha promedio según los pasos");
    }
    return dibujar;
  });

  // Correlación corrida (izquierda) y área según el largo de la ventana (derecha)
  function cruce(a, b, r, areas, banda, tope) {
    const H = 6; let L = D.abrir(a), E = D.ejes(L, { x0: -H - 0.6, x1: H + 0.6, y0: -0.3, y1: 1.12, marcasX: [-6, -4, -2, 0, 2, 4, 6], rotX: (h) => (h === 0 ? "0" : num(Math.abs(h), 0)), marcasY: [0, 0.5, 1], decY: 1 }); const w = (E.X(1) - E.X(0)) * 0.66;
    for (let h = -H; h <= H; h++) { const v = r(h); L.g.fillStyle = col(h > 0 ? "uno" : h < 0 ? "dos" : "gris"); L.g.fillRect(E.X(h) - w / 2, Math.min(E.Y(0), E.Y(v)), w, Math.max(1.5, Math.abs(E.Y(v) - E.Y(0)))); }
    D.texto(L.g, "verde antes", E.X(-H) - 4, 12, "left"); D.texto(L.g, "violeta antes", E.X(H) + 6, 12, "right");
    L = D.abrir(b); E = D.ejes(L, { x0: 2, x1: 12, y0: -tope, y1: tope, marcasX: [2, 4, 6, 8, 10, 12], marcasY: [-tope / 2, 0, tope / 2], decY: tope % 2 ? 1 : 0 });
    if (banda) { L.g.save(); L.g.globalAlpha = 0.22; L.g.fillStyle = col("gris"); L.g.beginPath(); banda.forEach((v, i) => (i ? L.g.lineTo(E.X(i + 2), E.Y(v)) : L.g.moveTo(E.X(2), E.Y(v)))); [...banda].reverse().forEach((v, i) => L.g.lineTo(E.X(12 - i), E.Y(-v))); L.g.closePath(); L.g.fill(); L.g.restore(); }
    D.trazo(L.g, areas.map((v, i) => [E.X(i + 2), E.Y(v)]), col("tinta"), 2.5); areas.forEach((v, i) => D.punto(L.g, E.X(i + 2), E.Y(v), 4, col(Math.abs(v) <= (banda ? banda[i] : 0.005) ? "gris" : v > 0 ? "uno" : "dos"))); D.texto(L.g, "área, según el largo del tramo", E.X(2) + 4, 12);
    a.setAttribute("aria-label", "Correlación corrida entre las dos series, de seis pasos antes a seis después"); b.setAttribute("aria-label", "Área promedio en tramos de 2 a 12 pasos: " + areas.map((v) => num(v, 1)).join("; "));
  }

  // 4. La lenta y la que llega tarde
  D.registrar("lenta", (caja) => {
    const m = mandos(caja), c = D.opciones(m, "La verde", [["0", "es lenta: el golpe le llega a tiempo"], ["1", "llega tarde: el golpe le llega un paso después"]], () => dibujar()), f = D.deslizador(m, "Memoria de la verde", 0, 0.9, 0.05, 0.7, 2, () => dibujar()), l = D.opciones(m, "Se comparan", [["cruda", "tal cual"], ["limpia", "sin la memoria de cada una"]], () => dibujar());
    const d = dice(), a = D.lienzo(220), b = D.lienzo(220); caja.append(d, D.el("div", { class: "dos apila" }, [a, b]));
    function dibujar() {
      const j = +c.v, p = l.v === "limpia" ? 0 : f.v, r = (h) => (h < j ? 0 : p ** (h - j) * Math.sqrt(1 - p * p)), A = []; for (let k = 2; k <= 12; k++) A.push(N.areaEsperada(r, k)); cruce(a, b, r, A, null, 10);
      d.textContent = `Área en tramos de 8 pasos: ${num(A[6], 1)}. ` + (A[6] < 0.005 ? "Ninguna va antes." : j ? "La violeta va antes, y es verdad." : "Parece que la violeta va antes, pero el golpe les llegó a las dos a la vez.");
    }
    return dibujar;
  });

  // 5. Consumo, producto y desempleo
  D.registrar("reales", (caja) => {
    const m = mandos(caja), c = D.opciones(m, "Violeta y verde", [["pbi_desempleo", "producto y desempleo (con el signo cambiado)"], ["consumo_pbi", "consumo y producto"]], () => dibujar()), l = D.opciones(m, "Se comparan", [["tal_cual", "tal cual"], ["limpias", "sin la memoria de cada una"]], () => dibujar());
    const d = dice(), a = D.lienzo(220), b = D.lienzo(220); caja.append(leyenda([["lo que da el azar, 95 de cada 100 veces", "gris"]]), d, D.el("div", { class: "dos apila" }, [a, b]));
    function dibujar() {
      const P = Datos.orden.pares[c.v][l.v], [x, y] = c.v === "consumo_pbi" ? ["el consumo", "el producto"] : ["el producto", "el desempleo"], A = P.area[6], B = P.banda[6]; cruce(a, b, (h) => P.rho[h + 6], P.area, P.banda, 5);
      d.textContent = `En tramos de 8 trimestres, el área es ${num(A)}; el azar llega hasta ${num(B)}. ` + (Math.abs(A) <= B ? "No se puede decir quién va antes." : `Va antes ${A > 0 ? x : y}.`);
    }
    return dibujar;
  });

  // 6. ¿Cuál es la película al revés?
  D.registrar("pelicula", (caja) => {
    const J = Datos.orden.pelicula, L0 = 150, c = D.opciones(mandos(caja), "Película", [["manchas", "manchas solares"], ["copia", "una copia pareja"]], () => { ver = false; dibujar(); }), bs = botones(caja), u = N.azar(3); let ver = false, arriba = u() < 0.5;
    D.boton(bs, "Mostrar cuál está al revés", () => { ver = true; dibujar(); }); D.boton(bs, "Mezclar de nuevo", () => { ver = false; arriba = u() < 0.5; dibujar(); }); const d = dice(), a = D.lienzo(130), b = D.lienzo(130); caja.append(d, a, b);
    function dibujar() {
      const x = J[c.v].slice(-L0), r = [...x].reverse(), top = Math.max(...x) * 1.05;
      [[a, arriba], [b, !arriba]].forEach(([l, rev], i) => { const L = D.abrir(l), E = D.ejes(L, { x0: 0, x1: L0 - 1, y0: 0, y1: top, iz: 6, ab: 8, ar: 18 }); D.trazo(L.g, (rev ? r : x).map((v, t) => [E.X(t), E.Y(v)]), col(ver && rev ? "queda" : "tinta"), 1.8); D.texto(L.g, (i ? "Abajo" : "Arriba") + (ver ? (rev ? ": al revés" : ": al derecho") : ""), 8, 12); l.setAttribute("aria-label", `150 años de la serie${ver ? (rev ? ", al revés" : ", al derecho") : ""}`); });
      const [s, q] = c.v === "manchas" ? [J.sube, J.baja] : [J.copia_sube, J.copia_baja];
      d.textContent = ver ? `Al revés está la de ${arriba ? "arriba" : "abajo"}. Al derecho, cada ciclo sube en ${num(s, 1)} años y baja en ${num(q, 1)}, en promedio.` : "Es la misma serie dos veces, y una pasa la película al revés. ¿Cuál?";
    }
    return dibujar;
  });
})();
