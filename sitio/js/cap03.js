// Las figuras del capítulo 3. Azul: lo que olvida. Naranja: lo que queda. Gris: cada serie suelta.
(function () {
  "use strict";
  const D = Dibujo, N = Nucleo, num = D.num, col = D.color;
  const mandos = (caja) => { const m = D.el("div", { class: "mandos" }); caja.appendChild(m); return m; };
  const botones = (caja) => { const b = D.el("div", { class: "botones" }); caja.appendChild(b); return b; };

  // 1. Un golpe de más
  D.registrar("golpe", (caja) => {
    const T = 100, T0 = 20, G = 8, e = N.golpes(1, T, 21, "parejos")[0];
    const phi = D.deslizador(mandos(caja), "Memoria φ", 0, 1, 0.01, 0.9, 2, () => dibujar());
    const a = D.lienzo(200), b = D.lienzo(120), dice = D.el("p", { class: "rotulo", "aria-live": "polite" });
    caja.append(D.el("div", { class: "leyenda" }, [D.el("span", { texto: "la serie", style: "--c:var(--gris)" }), D.el("span", { texto: "la misma, con un golpe extra", style: "--c:var(--olvida)" })]), a, dice, b);
    const conGolpe = Float64Array.from(e); conGolpe[T0 - 1] += G;
    function dibujar() {
      const p = phi.v, x = N.camino(e, p), y = N.camino(conGolpe, p), c = col(p === 1 ? "queda" : "olvida");
      const lim = Math.max(8, ...Array.from(x).concat(Array.from(y)).map(Math.abs)) * 1.05;
      let L = D.abrir(a), E = D.ejes(L, { x0: 0, x1: T, y0: -lim, y1: lim, marcasX: [0, 20, 40, 60, 80, 100], marcasY: [0] });
      D.trazo(L.g, Array.from(y, (v, t) => [E.X(t), E.Y(v)]), c, 2); D.trazo(L.g, Array.from(x, (v, t) => [E.X(t), E.Y(v)]), col("gris"), 2);
      L = D.abrir(b); E = D.ejes(L, { x0: 0, x1: T, y0: 0, y1: 1.05, marcasX: [0, 20, 40, 60, 80, 100], marcasY: [0, 0.5, 1], decY: 1 });
      D.trazo(L.g, Array.from(y, (v, t) => [E.X(t), E.Y((v - x[t]) / G)]), c, 2.5);
      const q = 100 * Math.pow(p, 10), m = p === 1 ? "la mitad no se olvida nunca" : p < 0.01 ? "se olvida entero en un paso" : `la mitad se olvida en ${num(Math.log(0.5) / Math.log(p), 1)} pasos`;
      dice.textContent = `Lo que queda del golpe. A los 10 pasos, ${num(q, 1)} %; ${m}.`;
      a.setAttribute("aria-label", `Dos series con memoria ${num(p)}; una recibe un golpe extra en el paso 20`); b.setAttribute("aria-label", dice.textContent);
    }
    return dibujar;
  });

  // 2. Una serie y su flecha
  D.registrar("flecha", (caja) => {
    const T = 100, x = N.camino(N.golpes(1, T, 34, "parejos")[0], 0.95), m = mandos(caja);
    const t = D.deslizador(m, "Tiempo", 0, T, 1, 30, 0, () => { parar(); dibujar(); }), s = D.deslizador(m, "Sonda s: cuánto gira por unidad", 0.05, 1, 0.05, 0.25, 2, () => dibujar());
    const parar = D.animador(botones(caja), t, T, () => dibujar(), 90), a = D.lienzo(230), b = D.lienzo(230);
    const dos = D.el("div", { class: "dos" }, [a, b]); dos.style.gridTemplateColumns = "3fr 2fr"; caja.appendChild(dos);
    function dibujar() {
      const n = t.v, lim = Math.max(...x.map(Math.abs)) * 1.15, c = col("olvida"); let L = D.abrir(a);
      const E = D.ejes(L, { x0: 0, x1: T, y0: -lim, y1: lim, marcasX: [0, 50, 100], marcasY: [0] });
      D.trazo(L.g, Array.from(x, (v, i) => [E.X(i), E.Y(v)]), col("gris"), 1.5, 0.35); D.trazo(L.g, Array.from(x.slice(0, n + 1), (v, i) => [E.X(i), E.Y(v)]), col("gris"), 2);
      D.trazo(L.g, [[E.X(n), E.Y(0)], [E.X(n), E.Y(x[n])]], c, 2, 1); D.punto(L.g, E.X(n), E.Y(x[n]), 5, c);
      const z = N.flecha([x[n]], s.v); D.abanico(D.abrir(b), [], z, c);
      a.setAttribute("aria-label", `En el paso ${n} la serie está a ${num(x[n], 1)} de donde empezó`); b.setAttribute("aria-label", `La flecha giró ${num((s.v * x[n] * 180) / Math.PI, 0)} grados`);
    }
    return dibujar;
  });

  // 3 y 4. Dos abanicos con los mismos golpes: memoria a gusto contra memoria 1
  function dosAbanicos(caja, conTendencia) {
    const M = 120, T = 120, S = conTendencia ? 0.2 : null, m = mandos(caja); let semilla = conTendencia ? 8 : 3, e;
    const cambia = () => dibujar(), otra = () => { e = N.golpes(M, T, semilla, tipo ? tipo.v : "parejos"); };
    const phi = conTendencia ? { v: 0.8 } : D.deslizador(m, "Memoria φ (izquierda)", 0, 0.99, 0.01, 0.8, 2, cambia);
    const mu = conTendencia ? D.deslizador(m, "Tendencia por paso", 0, 0.8, 0.01, 0.35, 2, cambia) : { v: 0 };
    const n = D.deslizador(m, "Tiempo", 0, T, 1, conTendencia ? 70 : 40, 0, () => { parar(); dibujar(); });
    const s = S ? { v: S } : D.deslizador(m, "Sonda s", 0.05, 1, 0.05, 0.2, 2, cambia);
    const tipo = conTendencia ? null : D.opciones(m, "Golpes", [["parejos", "parejos"], ["enormes", "enormes, cada tanto"]], () => { otra(); dibujar(); });
    const bs = botones(caja), parar = D.animador(bs, n, T, cambia); D.boton(bs, "Otras series", () => { semilla += 1; otra(); dibujar(); });
    const dos = D.el("div", { class: "dos" }), P = [];
    for (const [tit, c] of conTendencia ? [["Tendencia más ruido (φ = 0,8)", "olvida"], ["Paseo con deriva (φ = 1)", "queda"]] : [["Olvida", "olvida"], ["Raíz unitaria (φ = 1)", "queda"]]) {
      const p = { c, cam: D.lienzo(150), aba: D.lienzo(210), dice: D.el("p") };
      dos.appendChild(D.el("div", { class: "panel", style: `--c:var(--${c})` }, [D.el("h4", { texto: tit }), p.dice, p.cam, p.aba])); P.push(p);
    }
    caja.appendChild(dos); let lar = null;
    if (!conTendencia) { lar = D.lienzo(150); caja.append(D.el("div", { class: "leyenda" }, [D.el("span", { texto: "largo de z, olvida", style: "--c:var(--olvida)" }), D.el("span", { texto: "largo de z, raíz unitaria", style: "--c:var(--queda)" }), D.el("span", { texto: "la cuenta", class: "punteada" })]), lar); }
    otra();
    function dibujar() {
      const k = n.v, sv = s.v, tp = tipo ? tipo.v : "parejos", mem = [phi.v, 1], X = mem.map((p) => e.map((r) => N.camino(r, p, mu.v)));
      const orden = X[1].map((x) => Math.max(...x.map(Math.abs))).sort((a, b) => a - b), lim = Math.max(2, tp === "enormes" ? orden[Math.floor(M * 0.8)] : orden[M - 1]) * 1.05;
      const Z = X.map((xs) => { const o = []; for (let t = 0; t <= k; t++) o.push(N.flecha(xs.map((x) => x[t]), sv)); return o; });
      P.forEach((p, i) => {
        let L = D.abrir(p.cam); const bajo = mu.v > 0 ? -lim * 0.35 : -lim, E = D.ejes(L, { x0: 0, x1: T, y0: bajo, y1: lim, iz: 4, de: 4, ab: 6 });
        L.g.save(); L.g.beginPath(); L.g.rect(0, 0, L.w, L.h); L.g.clip();
        for (const x of X[i]) D.trazo(L.g, Array.from(x.subarray(0, k + 1), (v, t) => [E.X(t), E.Y(v)]), col("gris"), 1, 0.3);
        L.g.restore();
        const z = Z[i][k]; D.abanico(D.abrir(p.aba), X[i].map((x) => sv * x[k]), z, col(p.c), conTendencia ? Z[i] : null);
        const des = N.desvio(X[i].map((x) => x[k])), giro = (sv * mu.v * k) / (2 * Math.PI);
        p.dice.textContent = conTendencia ? `Giró ${num(giro, 2)} vueltas. Largo: ${num(z.largo)}` : `Largo de z: ${num(z.largo)}. Desvío entre series: ${num(des, 1)}`;
        p.cam.setAttribute("aria-label", `120 caminos con memoria ${num(mem[i])} hasta el paso ${k}`); p.aba.setAttribute("aria-label", `120 flechas; ${p.dice.textContent}`);
      });
      if (lar) {
        const L = D.abrir(lar), E = D.ejes(L, { x0: 0, x1: T, y0: 0, y1: 1.03, marcasX: [0, 40, 80, 120], marcasY: [0, 0.5, 1], decY: 1 });
        const pi = N.piso(M); D.trazo(L.g, [[E.X(0), E.Y(pi)], [E.X(T), E.Y(pi)]], col("eje"), 1.5, 1, [6, 4]); D.texto(L.g, "piso de 120 flechas", E.X(0) + 4, E.Y(pi) - 5, "left");
        mem.forEach((p, i) => { const te = []; for (let t = 0; t <= T; t++) te.push([E.X(t), E.Y(N.largoTeorico(p, t, sv, tp))]); D.trazo(L.g, te, col(P[i].c), 2, 0.7, [1, 5]); D.trazo(L.g, Z[i].map((z, t) => [E.X(t), E.Y(z.largo)]), col(P[i].c), 2.5); D.punto(L.g, E.X(k), E.Y(Z[i][k].largo), 4.5, col(P[i].c)); });
        lar.setAttribute("aria-label", `Largo de la flecha promedio en el paso ${k}: ${num(Z[0][k].largo)} la que olvida, ${num(Z[1][k].largo)} la raíz unitaria`);
      }
    }
    return dibujar;
  }
  D.registrar("abanicos", (c) => dosAbanicos(c, false));
  D.registrar("tendencia", (c) => dosAbanicos(c, true));

  // El puente: un cuadrado por golpe. Lado, la respuesta; área, lo que abre el abanico.
  D.registrar("cuadrados", (caja) => {
    const MAX = 16, m = mandos(caja), phi = D.deslizador(m, "Memoria φ (arriba)", 0, 0.99, 0.01, 0.8, 2, () => dibujar()), n = D.deslizador(m, "Golpes acumulados", 1, MAX, 1, 10, 0, () => dibujar()), P = [];
    for (const [tit, c] of [["Olvida", "olvida"], ["Raíz unitaria (φ = 1)", "queda"]]) {
      const p = { c, dice: D.el("p", { "aria-live": "polite" }), l: D.lienzo(70) }, caj = D.el("div", { class: "panel", style: `--c:var(--${c});margin-top:14px` }, [D.el("h4", { texto: tit }), p.dice, p.l]);
      caja.appendChild(caj); P.push(p);
    }
    function dibujar() {
      const k = n.v;
      P.forEach((p, i) => {
        const f = i ? 1 : phi.v, u = p.l.clientWidth / MAX; p.l.style.height = Math.ceil(u) + 8 + "px";
        const L = D.abrir(p.l), g = L.g, base = L.h - 2, c = col(p.c);
        D.trazo(g, [[0, base], [L.w, base]], col("eje"), 1);
        for (let h = 0; h < k; h++) { const q = Math.pow(f, h) * (u - 2); g.globalAlpha = 0.28; g.fillStyle = c; g.fillRect(h * u + 1, base - q, q, q); g.globalAlpha = 1; g.strokeStyle = c; g.lineWidth = 1.5; if (q > 1) g.strokeRect(h * u + 1, base - q, q, q); }
        p.dice.textContent = `Área total con ${k} ${k === 1 ? "golpe" : "golpes"}: ${num(N.apertura(f, k, "parejos"), 2)}. ${i ? "No tiene techo." : `Techo: ${num(1 / (1 - f * f), 2)}.`}`;
        p.l.setAttribute("aria-label", `${k} cuadrados de lado ${i ? "igual" : "cada vez menor"}. ${p.dice.textContent}`);
      });
    }
    return dibujar;
  });

  // 5. Una sola serie, cortada en ventanas
  D.registrar("ventanas", (caja) => {
    const S = 0.3, MAX = 20, sim = (p, k) => Array.from(N.camino(N.golpes(1, 200, k, "parejos")[0], p));
    const F = {
      nilo: { x: Datos.nilo.x, c: "olvida", paso: "años", rot: (t) => String(Datos.nilo.desde + t), marcas: [0, 25, 50, 75, 99] },
      pbi: { x: Datos.pbi.x.map((v) => 100 * Math.log(v)), c: "queda", paso: "trimestres", rot: (t) => String(Datos.pbi.desde + t / 4), marcas: [0, 40, 80, 120, 160, 200] },
      estable: { x: sim(0.8, 61), c: "olvida", paso: "pasos", rot: String, marcas: [0, 50, 100, 150, 200] },
      paseo: { x: sim(1, 171), c: "queda", paso: "pasos", rot: String, marcas: [0, 50, 100, 150, 200] },
    };
    const m = mandos(caja), cual = D.opciones(m, "Serie", [["nilo", "Caudal del Nilo, 1871–1970"], ["pbi", "Producto de EE. UU., 1959–2009 (log)"], ["estable", "Simulada, φ = 0,8"], ["paseo", "Simulada, paseo al azar"]], () => dibujar());
    const n = D.deslizador(m, "Largo de la ventana N", 1, MAX, 1, 8, 0, () => dibujar());
    const a = D.lienzo(170), b = D.lienzo(220), c = D.lienzo(220), dice = D.el("p", { class: "rotulo", "aria-live": "polite" });
    caja.append(a, dice, D.el("div", { class: "dos desparejo" }, [b, c]));
    function dibujar() {
      const f = F[cual.v], x = f.x, T = x.length, u = N.pasoTipico(x), k = n.v, tono = col(f.c), lo = Math.min(...x), hi = Math.max(...x), mg = (hi - lo) * 0.08;
      let L = D.abrir(a), E = D.ejes(L, { x0: 0, x1: T - 1, y0: lo - mg, y1: hi + mg, iz: 6, marcasX: f.marcas.filter((t) => t < T), rotX: f.rot });
      const t0 = Math.floor(T * 0.45); L.g.fillStyle = tono; L.g.globalAlpha = 0.15; L.g.fillRect(E.X(t0), 4, E.X(t0 + k) - E.X(t0), L.h - 24); L.g.globalAlpha = 1;
      D.trazo(L.g, x.map((v, t) => [E.X(t), E.Y(v)]), col("gris"), 1.8); D.trazo(L.g, [[E.X(t0), E.Y(x[t0])], [E.X(t0 + k), E.Y(x[t0 + k])]], tono, 2.5); D.punto(L.g, E.X(t0), E.Y(x[t0]), 4, tono); D.punto(L.g, E.X(t0 + k), E.Y(x[t0 + k]), 4, tono);
      const d = N.ventanas(x, k, u), z = N.flecha(d, S); D.abanico(D.abrir(b), d.map((v) => S * v), z, tono);
      const A = []; for (let i = 1; i <= MAX; i++) A.push(N.abertura(N.flecha(N.ventanas(x, i, u), S).largo, S)); const ap = A.map((v) => v / A[0]), tope = Math.max(22, ...ap) * 1.05;
      L = D.abrir(c); E = D.ejes(L, { x0: 0, x1: MAX, y0: 0, y1: tope, marcasX: [1, 5, 10, 15, 20], marcasY: [0, 10, 20] });
      D.trazo(L.g, [[E.X(1), E.Y(1)], [E.X(MAX), E.Y(MAX)]], col("suave"), 1.5, 1, [6, 4]); D.texto(L.g, "paseo al azar puro", E.X(13), E.Y(13) + 18, "left");
      D.trazo(L.g, ap.map((v, i) => [E.X(i + 1), E.Y(v)]), tono, 2.5); D.punto(L.g, E.X(k), E.Y(ap[k - 1]), 5, tono); D.texto(L.g, "apertura", E.X(0) + 4, 14);
      dice.textContent = `${d.length} ventanas de ${k} ${k === 1 ? f.paso.replace(/s$/, "") : f.paso}. Apertura: ${num(ap[k - 1], 1)} veces la de un solo paso (un paseo puro daría ${k}).`;
      a.setAttribute("aria-label", "La serie elegida, con una ventana marcada"); b.setAttribute("aria-label", `Flechas de las ventanas; el promedio mide ${num(z.largo)}`); c.setAttribute("aria-label", `Apertura según el largo de la ventana: 1 con un paso, ${num(ap[MAX - 1], 1)} con ${MAX}. ${dice.textContent}`);
    }
    return dibujar;
  });

  // 6. Casi uno
  D.registrar("casi_uno", (caja) => {
    const T = 120, phi = D.deslizador(mandos(caja), "Memoria φ", 0.8, 0.99, 0.01, 0.95, 2, () => dibujar()), dice = D.el("p", { class: "rotulo", "aria-live": "polite" }), a = D.lienzo(240);
    caja.append(D.el("div", { class: "leyenda" }, [D.el("span", { texto: "la que olvida", style: "--c:var(--olvida)" }), D.el("span", { texto: "paseo al azar", style: "--c:var(--queda)" })]), dice, a);
    function dibujar() {
      const p = phi.v, L = D.abrir(a), E = D.ejes(L, { x0: 0, x1: T, y0: 0, y1: 122, marcasX: [0, 40, 80, 120], marcasY: [0, 40, 80, 120] }), c = (q) => { const o = []; for (let t = 0; t <= T; t++) o.push([E.X(t), E.Y(N.apertura(q, t, "parejos"))]); return o; };
      let n = 1; while (N.apertura(p, n, "parejos") > n / 2) n++;
      D.trazo(L.g, [[E.X(n), E.Y(0)], [E.X(n), E.Y(n)]], col("suave"), 1.5, 1, [6, 4]); D.trazo(L.g, c(1), col("queda"), 2.5); D.trazo(L.g, c(p), col("olvida"), 2.5); D.punto(L.g, E.X(n), E.Y(n), 4.5, col("queda")); D.punto(L.g, E.X(n), E.Y(N.apertura(p, n, "parejos")), 4.5, col("olvida")); D.texto(L.g, "apertura", E.X(0) + 4, 14);
      dice.textContent = `Con memoria ${num(p)}, la diferencia llega al doble recién en el paso ${n}.`; a.setAttribute("aria-label", dice.textContent);
    }
    return dibujar;
  });
})();
