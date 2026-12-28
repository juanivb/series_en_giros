// Las figuras del capítulo 8. Violeta y verde: el dueño y el perro. Azul: lo que se frena. Naranja: lo que no para.
(function () {
  "use strict";
  const D = Dibujo, N = Nucleo, num = D.num, col = D.color, GR = Math.PI / 180;
  const mandos = (caja) => { const m = D.el("div", { class: "mandos" }); caja.appendChild(m); return m; };
  const botones = (caja) => { const b = D.el("div", { class: "botones" }); caja.appendChild(b); return b; };
  const leyenda = (l) => D.el("div", { class: "leyenda" }, l.map(([texto, c, cl]) => D.el("span", { texto, class: cl || "", style: `--c:var(--${c})` })));
  const dice = () => D.el("p", { class: "rotulo", "aria-live": "polite" });
  const correa = (k) => [[1, 0], [k, 1 - k]];
  const CASOS = [["punto", "Estables las dos", [[0.8, 0], [0, 0.8]]], ["recta", "Atadas", correa(0.2)], ["plano", "Dos paseos sueltos", [[1, 0], [0, 1]]]];

  // 1. El dueño, el perro y sus dos flechas
  D.registrar("paseo", (caja) => {
    const T = 150, s = 0.12, m = mandos(caja), k = D.deslizador(m, "Correa: qué parte de la distancia corrige el perro", 0, 0.5, 0.02, 0.2, 2, () => dibujar()), t = D.deslizador(m, "Pasos", 0, T, 1, 110, 0, () => { parar(); dibujar(); });
    const bs = botones(caja), parar = D.animador(bs, t, T, () => dibujar(), 70), d = dice(), a = D.lienzo(240), b = D.lienzo(240); let semilla = 5;
    D.boton(bs, "Otro paseo", () => { semilla += 1; dibujar(); }); caja.append(leyenda([["el dueño", "uno"], ["el perro", "dos"]]), d, D.el("div", { class: "dos", style: "grid-template-columns:3fr 2fr" }, [a, b]));
    function dibujar() {
      const e = N.golpes(2, T, semilla, "parejos"), X = N.camino2(e[0], e[1], correa(k.v)), n = t.v, lim = Math.max(5, ...X.map((x) => Math.max(...x.map(Math.abs)))) * 1.08, L = D.abrir(a), E = D.ejes(L, { x0: 0, x1: T, y0: -lim, y1: lim, marcasX: [0, 50, 100, 150], marcasY: [0] });
      X.forEach((x, i) => { D.trazo(L.g, Array.from(x.subarray(0, n + 1), (v, j) => [E.X(j), E.Y(v)]), col(i ? "dos" : "uno"), 2); D.punto(L.g, E.X(n), E.Y(x[n]), 4.5, col(i ? "dos" : "uno")); });
      const Q = D.abrir(b), g = Q.g, R = Math.min(Q.w, Q.h) / 2 - 8, cx = Q.w / 2, cy = Q.h / 2, p = (r, an) => [cx + R * r * Math.cos(an), cy - R * r * Math.sin(an)], an = X.map((x) => s * x[n]);
      g.strokeStyle = col("eje"); g.lineWidth = 1; g.beginPath(); g.arc(cx, cy, R, 0, 7); g.stroke();
      const arco = []; for (let i = 0; i <= 40; i++) arco.push(p(0.45, an[0] + ((an[1] - an[0]) * i) / 40)); D.trazo(g, arco, col("suave"), 2);
      an.forEach((w, i) => { D.trazo(g, [[cx, cy], p(1, w)], col(i ? "dos" : "uno"), 4); D.punto(g, ...p(1, w), 4.5, col(i ? "dos" : "uno")); }); D.punto(g, cx, cy, 3, col("tinta"));
      const f = X[1].map((v, i) => v - X[0][i]).subarray(0, n + 1), mx = Math.max(...f.map(Math.abs));
      d.textContent = `Ahora están a ${num(Math.abs(f[n]), 1)} uno del otro. Lo más lejos que estuvieron: ${num(mx, 1)}. El dueño está a ${num(Math.abs(X[0][n]), 1)} de donde salió.`;
      a.setAttribute("aria-label", d.textContent); b.setAttribute("aria-label", `El ángulo entre las dos flechas es de ${num(Math.abs((an[1] - an[0]) / GR), 0)} grados`);
    }
    return dibujar;
  });

  // 2. Punto, recta o plano: tres nubes
  D.registrar("nubes", (caja) => {
    const M = 200, T = 120, m = mandos(caja), n = D.deslizador(m, "Pasos", 1, T, 1, 60, 0, () => { parar(); dibujar(); }), parar = D.animador(botones(caja), n, T, () => dibujar(), 60);
    const e = [N.golpes(M, T, 61, "parejos"), N.golpes(M, T, 62, "parejos")], tres = D.el("div", { class: "tres" });
    const P = CASOS.map(([id, tit, A]) => { const p = { A, tit, dice: D.el("p"), l: D.lienzo(260), X: e[0].map((r, i) => N.camino2(r, e[1][i], A)) }; tres.appendChild(D.el("div", { class: "panel sinmarca" }, [D.el("h4", { texto: tit }), p.dice, p.l])); return p; });
    caja.append(leyenda([["ancho que se frena", "olvida"], ["ancho que no para", "queda"]]), tres);
    function dibujar() {
      const k = n.v, LIM = 34;
      P.forEach((p, i) => {
        p.l.style.height = Math.min(280, p.l.clientWidth) + "px"; const L = D.abrir(p.l), r = Math.min(L.w, L.h) / 2, cx = L.w / 2, cy = L.h / 2, q = (x, y) => [cx + (r * x) / LIM, cy - (r * y) / LIM];
        D.trazo(L.g, [[cx - r, cy], [cx + r, cy]], col("linea"), 1); D.trazo(L.g, [[cx, cy - r], [cx, cy + r]], col("linea"), 1);
        L.g.save(); L.g.beginPath(); L.g.rect(cx - r, cy - r, 2 * r, 2 * r); L.g.clip(); p.X.forEach(([x, y]) => D.punto(L.g, ...q(x[k], y[k]), 2.2, col("gris"), 0.6));
        const S = N.nube(p.A, k), me = (S[0] + S[2]) / 2, de = Math.hypot((S[0] - S[2]) / 2, S[1]), an = 0.5 * Math.atan2(2 * S[1], S[0] - S[2]), W = [2 * Math.sqrt(me + de), 2 * Math.sqrt(Math.max(0, me - de))];
        [[an, W[0], i === 0 ? "olvida" : "queda"], [an + Math.PI / 2, W[1], i === 2 ? "queda" : "olvida"]].forEach(([g, w, c]) => D.trazo(L.g, [q(-w * Math.cos(g), -w * Math.sin(g)), q(w * Math.cos(g), w * Math.sin(g))], col(c), 3.5)); L.g.restore();
        D.texto(L.g, "dueño", cx + r - 2, cy - 5, "right"); D.texto(L.g, "perro", cx + 5, cy - r + 12, "left");
        p.dice.textContent = `Anchos: ${num(W[0], 1)} y ${num(W[1], 1)}`; p.l.setAttribute("aria-label", `${p.tit}: 200 parejas a los ${k} pasos. ${p.dice.textContent}`);
      });
    }
    return dibujar;
  });

  // 3. Buscar la dirección en que el abanico se frena
  D.registrar("direccion", (caja) => {
    const M = 120, s = 0.2, NS = [10, 40, 120], m = mandos(caja), caso = D.opciones(m, "Pareja", [["1", "atadas"], ["0", "estables las dos"], ["2", "dos paseos sueltos"]], () => dibujar()), g = D.deslizador(m, "Dirección de la mezcla, en grados", 0, 180, 1, 60, 0, () => dibujar()), n = D.deslizador(m, "Pasos", 1, 120, 1, 120, 0, () => dibujar());
    const d = dice(), a = D.lienzo(250), b = D.lienzo(250); const crece = (i, q) => N.aperturaMezcla(N.nube(CASOS[i][2], 120), q * GR) - N.aperturaMezcla(N.nube(CASOS[i][2], 40), q * GR);      // cuánto se abre entre los 40 y los 120 pasos
    D.boton(botones(caja), "Llevar a la que se frena", () => { if (caso.v === "1") { let o = 0; for (let q = 0; q <= 180; q++) if (crece(1, q) < crece(1, o)) o = q; g.v = o; } dibujar(); });
    caja.append(d, D.el("div", { class: "dos desparejo" }, [a, b])); const e = [N.golpes(M, 120, 71, "parejos"), N.golpes(M, 120, 72, "parejos")], X = CASOS.map(([, , A]) => e[0].map((r, i) => N.camino2(r, e[1][i], A)));
    function dibujar() {
      const i = +caso.v, A = CASOS[i][2], an = g.v * GR, c = Math.cos(an), q = Math.sin(an), k = n.v, frena = crece(i, g.v) < 0.1, tono = col(frena ? "olvida" : "queda"), v = X[i].map(([x, y]) => s * (c * x[k] + q * y[k])), z = N.flecha(v, 1); D.abanico(D.abrir(a), v, z, tono);
      const L = D.abrir(b), E = D.ejes(L, { x0: 0, x1: 180, y0: 0, y1: 1.05, de: 62, marcasX: [0, 45, 90, 135, 180], rotX: (t) => (t === 0 ? "dueño" : t === 90 ? "perro" : t === 135 ? "la resta" : ""), marcasY: [0, 0.5, 1], decY: 1 });
      D.trazo(L.g, [[E.X(g.v), E.Y(0)], [E.X(g.v), E.Y(1.05)]], col("eje"), 1.5, 1, [6, 4]);
      const fin = []; NS.forEach((K, j) => { const S = N.nube(A, K), f = (t) => Math.exp((-s * s * N.aperturaMezcla(S, t * GR)) / 2), o = []; for (let t = 0; t <= 180; t++) o.push([E.X(t), E.Y(f(t))]); D.trazo(L.g, o, col("tinta"), 1.2 + 0.8 * j, 0.45 + 0.25 * j); let y = E.Y(f(180)); for (const w of fin) if (Math.abs(w - y) < 13) y = w + 13; fin.push(y); D.texto(L.g, `${K} pasos`, E.X(180) + 5, y + 4, "left"); });
      D.punto(L.g, E.X(g.v), E.Y(z.largo), 6, tono); D.texto(L.g, "largo de z", E.X(0) + 4, 12);
      const ap = N.aperturaMezcla(N.nube(A, k), an), sg = q < 0 ? "−" : "+";
      d.textContent = `Mezcla: ${num(c)} · dueño ${sg} ${num(Math.abs(q))} · perro. ${k === 1 ? "Con 1 paso" : `Con ${k} pasos`}, la apertura es ${num(ap, 1)} y la flecha promedio mide ${num(z.largo)}. ${i === 0 ? "Se frena en todas las direcciones." : i === 2 ? "No se frena en ninguna dirección." : frena ? "En esta dirección se frena." : "En esta dirección no se frena."}`; a.setAttribute("aria-label", d.textContent); b.setAttribute("aria-label", `Largo de la flecha promedio según la dirección, a 10, 40 y 120 pasos, para ${CASOS[i][1].toLowerCase()}`);
    }
    return dibujar;
  });

  // 4. Dos paseos sueltos que parecen parientes
  D.registrar("sueltos", (caja) => {
    const T = 100, R = 1000, m = mandos(caja), que = D.opciones(m, "Se comparan", [["niveles", "las dos series"], ["pasos", "sus pasos"]], () => dibujar()); let par = 0; const e = N.golpes(2 * R, T, 81, "parejos"), W = e.map((r) => Array.from(N.camino(r, 1)));
    const corr = (x, y) => { const n = x.length; let a = 0, b = 0, xx = 0, yy = 0, xy = 0; for (let i = 0; i < n; i++) { a += x[i] / n; b += y[i] / n; } for (let i = 0; i < n; i++) { xx += (x[i] - a) ** 2; yy += (y[i] - b) ** 2; xy += (x[i] - a) * (y[i] - b); } return xy / Math.sqrt(xx * yy); };
    const C = { niveles: [], pasos: [] }; for (let i = 0; i < R; i++) { C.niveles.push(corr(W[2 * i], W[2 * i + 1])); C.pasos.push(corr(e[2 * i], e[2 * i + 1])); }
    const d = dice(), a = D.lienzo(200), b = D.lienzo(200); D.boton(botones(caja), "Otra pareja", () => { par = (par + 1) % R; dibujar(); }); caja.append(d, D.el("div", { class: "dos" }, [a, b]));
    function dibujar() {
      const v = que.v, c = C[v], x = v === "pasos" ? [e[2 * par], e[2 * par + 1]] : [W[2 * par], W[2 * par + 1]], lo = Math.min(...x[0], ...x[1]), hi = Math.max(...x[0], ...x[1]); let L = D.abrir(a), E = D.ejes(L, { x0: 0, x1: T, y0: lo, y1: hi, iz: 6, marcasX: [0, 50, 100] });
      x.forEach((w, i) => D.trazo(L.g, Array.from(w, (y, t) => [E.X(t), E.Y(y)]), col(i ? "dos" : "uno"), 1.8));
      const B = 20, h = Array(B).fill(0); for (const r of c) h[Math.min(B - 1, Math.floor(((r + 1) / 2) * B))]++; const top = Math.max(...h);
      L = D.abrir(b); E = D.ejes(L, { x0: -1, x1: 1, y0: 0, y1: top * 1.1, iz: 6, marcasX: [-1, -0.5, 0, 0.5, 1], rotX: (t) => num(t, t % 1 ? 1 : 0) }); L.g.fillStyle = col("gris"); h.forEach((q, i) => { const x0 = E.X(-1 + (2 * i) / B), x1 = E.X(-1 + (2 * (i + 1)) / B); L.g.globalAlpha = 0.6; L.g.fillRect(x0 + 1, E.Y(q), x1 - x0 - 2, E.Y(0) - E.Y(q)); L.g.globalAlpha = 1; });
      D.trazo(L.g, [[E.X(c[par]), E.Y(0)], [E.X(c[par]), E.Y(top * 1.1)]], col("tinta"), 2.5); const f = (100 * c.filter((r) => Math.abs(r) > 0.5).length) / R;
      d.textContent = `Esta pareja tiene una correlación de ${num(c[par])} y no tienen nada que ver. De 1.000 parejas así, el ${num(f, 0)} % pasa de 0,5 para un lado o para el otro.`; a.setAttribute("aria-label", "Dos series independientes"); b.setAttribute("aria-label", "Cuántas parejas dan cada correlación. " + d.textContent);
    }
    return dibujar;
  });

  // 5. Consumo e ingreso
  D.registrar("consumo", (caja) => {
    const J = Datos.consumo, S = 0.3, MAX = 16, LC = J.c.map((v) => 100 * Math.log(v)), LY = J.y.map((v) => 100 * Math.log(v)), per = D.opciones(mandos(caja), "Período", [["corte", "1959 a mediados de 1981"], ["todo", "1959 a 2009"]], () => dibujar());
    const d = dice(), a = D.lienzo(170), b = D.lienzo(170), c = D.lienzo(220); caja.append(leyenda([["consumo", "uno"], ["ingreso disponible", "dos"], ["lo que las separa", "olvida"], ["un paseo al azar puro", "gris", "guiones"]]), D.el("div", { class: "dos" }, [a, b]), d, c);
    function dibujar() {
      const n = per.v === "corte" ? J.corte : LC.length, x = LC.slice(0, n), y = LY.slice(0, n), mx = x.reduce((q, v) => q + v / n, 0), my = y.reduce((q, v) => q + v / n, 0); let xy = 0, yy = 0; for (let i = 0; i < n; i++) { xy += (x[i] - mx) * (y[i] - my); yy += (y[i] - my) ** 2; }
      const p = xy / yy, sep = x.map((v, i) => v - mx - p * (y[i] - my)), marcas = [0, 40, 80, 120, 160, 200].filter((t) => t < n), rot = (t) => String(J.desde + t / 4);
      let L = D.abrir(a), lo = Math.min(...x, ...y), hi = Math.max(...x, ...y), E = D.ejes(L, { x0: 0, x1: n - 1, y0: lo - 3, y1: hi + 3, iz: 6, marcasX: marcas, rotX: rot }); D.trazo(L.g, y.map((v, t) => [E.X(t), E.Y(v)]), col("dos"), 2); D.trazo(L.g, x.map((v, t) => [E.X(t), E.Y(v)]), col("uno"), 2);
      L = D.abrir(b); E = D.ejes(L, { x0: 0, x1: n - 1, y0: -7, y1: 7, marcasX: marcas, rotX: rot, marcasY: [-5, 0, 5] }); D.trazo(L.g, sep.map((v, t) => [E.X(t), E.Y(v)]), col("olvida"), 2); D.texto(L.g, "en por ciento", E.X(0) + 4, 14);
      const f = (w) => { const u = N.pasoTipico(w), o = []; for (let i = 1; i <= MAX; i++) o.push(N.abertura(N.flecha(N.ventanas(w, i, u), S).largo, S)); return o.map((q) => q / o[0]); }, A = f(x), G = f(sep);
      L = D.abrir(c); E = D.ejes(L, { x0: 1, x1: MAX, y0: 0, y1: 40, marcasX: [1, 4, 8, 12, 16], marcasY: [0, 10, 20, 30, 40] }); D.trazo(L.g, [[E.X(1), E.Y(1)], [E.X(MAX), E.Y(MAX)]], col("suave"), 1.5, 1, [7, 5]); D.trazo(L.g, A.map((v, i) => [E.X(i + 1), E.Y(v)]), col("uno"), 2.5); D.trazo(L.g, G.map((v, i) => [E.X(i + 1), E.Y(v)]), col("olvida"), 2.5); D.texto(L.g, "apertura, según el largo de la ventana en trimestres", E.X(1) + 4, 14);
      d.textContent = `Por cada 1 % de ingreso, ${num(p)} % de consumo. En 16 trimestres, el consumo se abre ${num(A[15], 1)} veces lo de uno; lo que las separa, ${num(G[15], 1)}.`; a.setAttribute("aria-label", "Consumo e ingreso, en logaritmos"); b.setAttribute("aria-label", "Lo que separa al consumo de lo que le tocaría por el ingreso"); c.setAttribute("aria-label", d.textContent);
    }
    return dibujar;
  });
})();
