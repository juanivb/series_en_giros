// Las figuras del capítulo 10.
(function () {
  "use strict";
  const D = Dibujo, N = Nucleo, num = D.num, col = D.color, RAD = Math.PI / 180;
  const mandos = (caja) => { const m = D.el("div", { class: "mandos" }); caja.appendChild(m); return m; };
  const botones = (caja) => { const b = D.el("div", { class: "botones" }); caja.appendChild(b); return b; };
  const dice = () => D.el("p", { class: "rotulo", "aria-live": "polite" });
  const mostrar = (d, cs, t) => { d.textContent = t; cs.forEach((c) => c.setAttribute("aria-label", t)); };

  // 1. La rueda de la carreta
  D.registrar("rueda", (caja) => {
    const m = mandos(caja), giro = D.deslizador(m, "Cuánto gira entre foto y foto, en grados", 0, 720, 5, 350, 0, () => dibujar()), n = D.deslizador(m, "Foto", 1, 36, 1, 1, 0, () => { parar(); dibujar(); }), parar = D.animador(botones(caja), n, 36, () => dibujar(), 160), d = dice(), a = D.lienzo(240), b = D.lienzo(240); caja.append(d, D.el("div", { class: "dos" }, [a, b]));
    function rueda(c, desde, cuanto, color, titulo) {
      const L = D.abrir(c), g = L.g, R = Math.min(L.w, L.h) / 2 - 18, cx = L.w / 2, cy = L.h / 2 + 8, P = (r, x) => [cx + R * r * Math.cos(x), cy - R * r * Math.sin(x)], fin = desde + cuanto, k = Math.max(2, Math.ceil(Math.abs(cuanto) / 0.05)), arco = Array.from({ length: k + 1 }, (_, i) => P(0.5 + (0.22 * i * Math.abs(cuanto)) / (k * 4 * Math.PI), desde + (cuanto * i) / k));
      g.save(); g.strokeStyle = col("eje"); g.lineWidth = 3; g.beginPath(); g.arc(cx, cy, R, 0, 7); g.stroke(); g.restore(); for (let i = 1; i < 8; i++) D.trazo(g, [[cx, cy], P(1, fin + (i * Math.PI) / 4)], col("gris"), 1, 0.3);
      if (Math.abs(cuanto) > 1e-6) { D.trazo(g, arco, col(color), 3); const [x, y] = arco[k], [x0, y0] = arco[k - 1], t = Math.atan2(y - y0, x - x0); for (const s of [2.6, -2.6]) D.trazo(g, [[x, y], [x + 9 * Math.cos(t + s), y + 9 * Math.sin(t + s)]], col(color), 3); }
      D.trazo(g, [[cx, cy], P(1, fin)], col("tinta"), 4); D.punto(g, ...P(1, fin), 5, col("tinta")); D.punto(g, cx, cy, 4, col("tinta")); D.texto(g, titulo, 2, 12);
    }
    function dibujar() {
      const x = giro.v * RAD, v = N.visto(x), desde = 90 * RAD + (n.v - 1) * x; rueda(a, desde, x, "queda", "lo que giró"); rueda(b, desde, v, "uno", "lo que se ve"); const q = Math.round(v / RAD);
      mostrar(d, [a, b], `Entre foto y foto la rueda giró ${num(giro.v, 0)}°, siempre para adelante. ${q === 0 ? "Se la ve quieta." : Math.abs(q) === 180 ? "Quedó justo enfrente: no se sabe para qué lado fue." : `Se la ve girar ${num(Math.abs(q), 0)}° para ${q > 0 ? "adelante" : "atrás"}.`}`);
    }
    return dibujar;
  });

  // 2. Cuánto pesa un golpe
  D.registrar("peso", (caja) => {
    const X1 = 14, Y1 = 72, m = mandos(caja), x = D.deslizador(m, "Tamaño del golpe, en pasos típicos", 0, X1, 0.05, 8.05, 2, () => dibujar()), s = D.deslizador(m, "Sonda", 0.1, 1.5, 0.05, 0.5, 2, () => dibujar()), d = dice(), c = D.lienzo(290); caja.append(d, c);
    function dibujar() {
      const L = D.abrir(c), g = L.g, E = D.ejes(L, { x0: 0, x1: X1, y0: 0, y1: Y1, iz: 34, marcasX: [0, 2, 4, 6, 8, 10, 12, 14], marcasY: [0, 20, 40, 60] }), curva = (f) => Array.from({ length: 281 }, (_, i) => (i * X1) / 280).map((v) => [E.X(v), E.Y(f(v))]); g.save(); g.beginPath(); g.rect(E.X(0), E.Y(Y1), E.X(X1) - E.X(0), E.Y(-2) - E.Y(Y1)); g.clip();
      D.trazo(g, curva((v) => v * v), col("tinta"), 2, 1, [6, 5]); D.trazo(g, curva((v) => N.peso(v, s.v)), col("queda"), 3); D.trazo(g, [[E.X(x.v), E.Y(0)], [E.X(x.v), E.Y(Y1)]], col("suave"), 1, 1, [3, 4]); D.punto(g, E.X(x.v), E.Y(x.v ** 2), 5, col("tinta")); D.punto(g, E.X(x.v), E.Y(N.peso(x.v, s.v)), 6, col("queda")); g.restore();
      D.texto(g, "de trazos, la varianza; en color, la flecha", E.X(0) + 4, 12); mostrar(d, [c], `Un golpe de ${num(x.v, 2)} pasos pesa ${num(x.v ** 2, x.v < 3 ? 1 : 0)} en la varianza y ${num(N.peso(x.v, s.v), N.peso(x.v, s.v) < 9.95 ? 1 : 0)} en la flecha. Con esta sonda, lo máximo que puede pesar en la flecha es ${num(4 / s.v ** 2, 4 / s.v ** 2 < 9.95 ? 1 : 0)}.`);
    }
    return dibujar;
  });

  // 3. El mismo abanico con distintas sondas
  D.registrar("barrido", (caja) => {
    const EU = EuroDiario.x, p = EU.slice(1).map((v, i) => 100 * Math.log(v / EU[i])), u = N.desvio(p), euro = p.map((v) => v / u), S1 = 4, u0 = N.azar(6), F = { campana: { d: Array.from({ length: 90 }, () => N.normal(u0)), z: (s) => ({ c: Math.exp((-s * s) / 2), k: 0 }) }, moneda: { d: [1, -1], z: (s) => ({ c: Math.cos(s), k: 0 }) }, euro: { d: Array.from({ length: 90 }, (_, i) => euro[Math.floor((i * euro.length) / 90)]), z: (s) => N.flecha(euro, s) } };
    const NOM = { campana: "la campana", moneda: "una moneda: +1 o −1", euro: "el euro, por día" }, TR = { campana: ["gris", 2.5, [6, 5]], moneda: ["uno", 2.5, []], euro: ["queda", 2.5, []] }, m = mandos(caja), cual = D.opciones(m, "Los pasos", ["moneda", "campana", "euro"].map((k) => [k, NOM[k]]), () => dibujar()), s = D.deslizador(m, "Sonda", 0, S1, 0.02, 0.5, 2, () => dibujar()), d = dice(), a = D.lienzo(260), b = D.lienzo(260); caja.append(d, D.el("div", { class: "dos apila" }, [a, b]));
    const curvas = {}; for (const k in F) curvas[k] = Array.from({ length: 101 }, (_, i) => { const q = F[k].z((i * S1) / 100); return [(i * S1) / 100, Math.hypot(q.c, q.k)]; });
    function dibujar() {
      const f = F[cual.v], z = f.z(s.v), l = Math.hypot(z.c, z.k); D.abanico(D.abrir(a), f.d.map((v) => s.v * v), z, col(TR[cual.v][0] === "gris" ? "tinta" : TR[cual.v][0])); const L = D.abrir(b), E = D.ejes(L, { x0: 0, x1: S1, y0: 0, y1: 1.12, iz: 34, marcasX: [0, 1, 2, 3, 4], marcasY: [0, 0.5, 1], decY: 1 });
      for (const k in curvas) D.trazo(L.g, curvas[k].map(([x, y]) => [E.X(x), E.Y(y)]), col(TR[k][0]), k === cual.v ? 3.5 : 1.8, k === cual.v ? 1 : 0.65, TR[k][2]); D.trazo(L.g, [[E.X(s.v), E.Y(0)], [E.X(s.v), E.Y(1.05)]], col("suave"), 1, 1, [3, 4]); D.punto(L.g, E.X(s.v), E.Y(l), 6, col(TR[cual.v][0] === "gris" ? "tinta" : TR[cual.v][0])); D.texto(L.g, "largo de la flecha, según la sonda", E.X(0) + 4, 12);
      mostrar(d, [a, b], `Con sonda ${num(s.v)}, la flecha mide ${["campana", "moneda", "euro"].map((k) => { const q = F[k].z(s.v); return `${num(Math.hypot(q.c, q.k))} ${{ campana: "en la campana", moneda: "en la moneda", euro: "en el euro" }[k]}`; }).join(", ").replace(/, ([^,]*,[^,]*)$/, " y $1")}.`);
    }
    return dibujar;
  });

  // 4. Barajar
  D.registrar("barajar", (caja) => {
    const VECES = 300, LARGOS = Array.from({ length: 19 }, (_, i) => i + 2), dif = (x) => x.slice(1).map((v, i) => v - x[i]), SER = { moneda: null, pi: Array.from(Datos.azar.pi, (c) => +c - 4.5), nilo: dif(Datos.nilo.x), pbi: dif(Datos.pbi.x.map(Math.log)), manchas: dif(Datos.manchas.x) };
    const m = mandos(caja), cual = D.opciones(m, "La serie", [["moneda", "una moneda, 300 tiradas"], ["pi", "los decimales de π"], ["nilo", "el Nilo"], ["pbi", "el producto de EE. UU."], ["manchas", "las manchas del Sol"]], () => dibujar()), n = D.deslizador(m, "Largo del tramo, en pasos", 2, 20, 1, 5, 0, () => dibujar()), bs = botones(caja), d = dice(), c = D.lienzo(260), cache = {}; let semilla = 1;
    D.boton(bs, "Tirar otra moneda", () => { semilla++; delete cache.moneda; dibujar(); }); caja.append(d, c);
    function cuenta(k) {
      if (cache[k]) return cache[k]; const u = N.azar(800 + semilla), x = SER[k] || Array.from({ length: 300 }, () => (u() < 0.5 ? 1 : -1)), T = N.aparte(x, LARGOS, 0.3), w = N.azar(17), B = Array.from({ length: VECES }, () => N.aparte(N.mezclar(x, w), LARGOS, 0.3));
      const mu = LARGOS.map((_, i) => B.reduce((a, r) => a + r[i], 0) / VECES), sd = LARGOS.map((_, i) => N.desvio(B.map((r) => r[i]))), t = T.map((v, i) => (v - mu[i]) / sd[i]), tb = B.map((r) => r.map((v, i) => (v - mu[i]) / sd[i])), raro = t.reduce((a, v, i) => (Math.abs(v) > Math.abs(t[a]) ? i : a), 0), max = (r) => r.reduce((a, v) => Math.max(a, Math.abs(v)), 0);
      return (cache[k] = { t, tb, raro, busca: tb.filter((r) => max(r) >= Math.abs(t[raro])).length });
    }
    function dibujar() {
      const q = cuenta(cual.v), i = n.v - 2, v = q.tb.map((r) => r[i]), K = 24, h = Array(K).fill(0), X = 6; for (const a of v) h[Math.max(0, Math.min(K - 1, Math.floor(((a + X) / (2 * X)) * K)))]++; const y1 = Math.max(...h) * 1.25, L = D.abrir(c), E = D.ejes(L, { x0: -X, x1: X, y0: 0, y1, iz: 10, marcasX: [-4, 0, 4], rotX: (a) => (a === 0 ? "lo que da el azar" : a < 0 ? "se frena" : "se abre de más") });
      L.g.fillStyle = col("gris"); h.forEach((a, j) => { const w = (2 * X) / K; if (a) L.g.fillRect(E.X(-X + j * w) + 1, E.Y(a), E.X(w) - E.X(0) - 2, E.Y(0) - E.Y(a)); }); const x = Math.max(-X + 0.1, Math.min(X - 0.1, q.t[i])); D.trazo(L.g, [[E.X(x), E.Y(0)], [E.X(x), E.Y(y1 * 0.86)]], col("queda"), 4); D.punto(L.g, E.X(x), E.Y(y1 * 0.86), 6, col("queda")); D.texto(L.g, "en gris, 300 barajadas; en color, la serie", E.X(-X) + 4, 12);
      const iguales = v.filter((a) => Math.abs(a) >= Math.abs(q.t[i])).length, dec = (a) => (a === 0 ? "ninguna de las 300 barajadas se aparta" : a === 1 ? "1 de las 300 barajadas se aparta" : `${a} de las 300 barajadas se apartan`); mostrar(d, [c], `En tramos de ${n.v}, ${dec(iguales)} tanto como la serie. El largo más llamativo es ${LARGOS[q.raro]}; buscando también el más llamativo en cada barajada, ${q.busca === 0 ? "ninguna llega" : q.busca === 1 ? "1 llega" : `${q.busca} llegan`} a tanto.`);
    }
    return dibujar;
  });

  // 5. Las manchas del Sol, al derecho y al revés
  D.registrar("reves", (caja) => {
    const M = Datos.manchas, d0 = M.x.slice(1).map((v, i) => v - M.x[i]), u = N.desvio(d0), S = 0.4, base = N.mezclar(d0, N.azar(411)) /* de 500 barajadas, la más parecida a la del medio en todos los largos */, acum = (p, x0) => { const x = [x0]; for (const v of p) x.push(x[x.length - 1] + v); return x; }, SER = { fue: M.x, reves: M.x.slice().reverse(), mezcla: acum(base, M.x[0]) }, NMAX = 24, V = {};
    for (const k in SER) V[k] = Array.from({ length: NMAX }, (_, i) => N.abertura(N.flecha(N.ventanas(SER[k], i + 1, u), S).largo, S));
    const m = mandos(caja), cual = D.opciones(m, "Las manchas del Sol", [["fue", "como fueron"], ["reves", "al revés"], ["mezcla", "con los pasos barajados"]], () => dibujar()), n = D.deslizador(m, "Largo del tramo, en años", 1, NMAX, 1, 11, 0, () => dibujar()), d = dice(), c = D.lienzo(170), a = D.lienzo(250), b = D.lienzo(250); caja.append(d, c, D.el("div", { class: "dos apila" }, [a, b]));
    function dibujar() {
      const x = SER[cual.v], v = N.ventanas(x, n.v, u), z = N.flecha(v, S), y0 = Math.min(...x), y1 = Math.max(...x); let L = D.abrir(c), E = D.ejes(L, { x0: 0, x1: x.length - 1, y0: y0 - 5, y1: y1 * 1.12, iz: 10, marcasX: [0, 100, 200, 300], rotX: (t) => (cual.v === "mezcla" ? `${t} años` : String(cual.v === "fue" ? M.desde + t : M.desde + x.length - 1 - t)) }); D.trazo(L.g, x.map((q, t) => [E.X(t), E.Y(q)]), col("olvida"), 1.5); D.texto(L.g, "manchas del Sol, por año", E.X(0) + 2, 12);
      const paso = Math.max(1, Math.floor(v.length / 90)); D.abanico(D.abrir(a), v.filter((_, i) => i % paso === 0).map((q) => S * q), z, col("queda")); const tope = 20; L = D.abrir(b); E = D.ejes(L, { x0: 0, x1: NMAX, y0: 0, y1: tope, iz: 30, marcasX: [0, 6, 11, 22], marcasY: [0, 5, 10, 15] });
      D.trazo(L.g, V.mezcla.map((q, i) => [E.X(i + 1), E.Y(Math.min(q, tope))]), col("gris"), cual.v === "mezcla" ? 3.5 : 2, 1, [6, 5]); D.trazo(L.g, V.fue.map((q, i) => [E.X(i + 1), E.Y(Math.min(q, tope))]), col("queda"), cual.v === "mezcla" ? 1.8 : 3.5); D.punto(L.g, E.X(n.v), E.Y(Math.min(V[cual.v][n.v - 1], tope)), 6, col(cual.v === "mezcla" ? "gris" : "queda")); D.texto(L.g, "apertura; de trazos, con los pasos barajados", E.X(0) + 4, 12);
      mostrar(d, [c, a, b], `Tramos de ${n.v} ${n.v === 1 ? "año" : "años"}. La apertura es ${num(V.fue[n.v - 1])} como fueron, ${num(V.reves[n.v - 1])} al revés y ${num(V.mezcla[n.v - 1])} con los pasos barajados.`);
    }
    return dibujar;
  });
})();
