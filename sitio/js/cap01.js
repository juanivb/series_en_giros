// Las figuras del capítulo 1.
(function () {
  "use strict";
  const D = Dibujo, N = Nucleo, num = D.num, col = D.color;
  const mandos = (caja) => { const m = D.el("div", { class: "mandos" }); caja.appendChild(m); return m; };
  const botones = (caja) => { const b = D.el("div", { class: "botones" }); caja.appendChild(b); return b; };
  const dice = () => D.el("p", { class: "rotulo", "aria-live": "polite" });
  const X = Datos.co2.x, ANIOS = [1960, 1970, 1980, 1990, 2000], mes = (a) => Math.round((a - Datos.co2.desde) * 12), fecha = (t) => { const m = Math.round(Datos.co2.desde * 12) + t; return `${["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"][m % 12]} de ${Math.floor(m / 12)}`; };
  // Un círculo con una sola flecha
  function reloj(L, ang, c) {
    const R = Math.min(L.w, L.h) / 2 - 10, cx = L.w / 2, cy = L.h / 2, p = [cx + R * Math.cos(ang), cy - R * Math.sin(ang)];
    L.g.strokeStyle = col("eje"); L.g.lineWidth = 1; L.g.beginPath(); L.g.arc(cx, cy, R, 0, 7); L.g.stroke(); D.trazo(L.g, [[cx, cy], [cx + R, cy]], col("suave"), 1.5, 1, [5, 4]);
    const esp = [], n = Math.min(900, Math.ceil(Math.abs(ang) / 0.08)); for (let i = 0; i <= n; i++) { const a = (ang * i) / (n || 1), r = R * (0.22 + (0.5 * i) / (n || 1) * Math.min(1, Math.abs(ang) / 12)); esp.push([cx + r * Math.cos(a), cy - r * Math.sin(a)]); }
    D.trazo(L.g, esp, col("suave"), 1.6); D.trazo(L.g, [[cx, cy], p], c, 5); D.punto(L.g, ...p, 5, c); D.punto(L.g, cx, cy, 3, col("tinta"));
  }

  // 1. Los mismos números, mezclados
  D.registrar("mezcla", (caja) => {
    const bs = botones(caja), d = dice(), a = D.lienzo(210), b = D.lienzo(210); let mezclada = false, s = 1, x = X;
    const bt = D.boton(bs, "Mezclar las fechas", () => { mezclada = !mezclada; if (mezclada) { const u = N.azar(s++); x = [...X]; for (let i = x.length - 1; i > 0; i--) { const j = Math.floor(u() * (i + 1)); [x[i], x[j]] = [x[j], x[i]]; } } else x = X; bt.textContent = mezclada ? "Volver al orden" : "Mezclar las fechas"; dibujar(); });
    caja.append(d, D.el("div", { class: "dos apila" }, [a, b]));
    function dibujar() {
      let L = D.abrir(a), E = D.ejes(L, { x0: 0, x1: X.length - 1, y0: 310, y1: 375, iz: 36, marcasX: ANIOS.map(mes), rotX: (t) => (mezclada ? "" : String(Math.round(Datos.co2.desde + t / 12))), marcasY: [320, 340, 360] }); D.trazo(L.g, x.map((v, t) => [E.X(t), E.Y(v)]), col(mezclada ? "gris" : "queda"), 1.4);
      const B = 13, h = Array(B).fill(0); for (const v of x) h[Math.min(B - 1, Math.floor((v - 310) / 5))]++; L = D.abrir(b); E = D.ejes(L, { x0: 310, x1: 375, y0: 0, y1: Math.max(...h) * 1.15, iz: 6, marcasX: [320, 340, 360] }); L.g.fillStyle = col("gris"); h.forEach((q, i) => { const w = E.X(310 + 5 * i); L.g.fillRect(w + 1, E.Y(q), E.X(315 + 5 * i) - w - 2, E.Y(0) - E.Y(q)); }); D.texto(L.g, "cuántos meses hay de cada valor", 8, 12);
      d.textContent = mezclada ? "Los mismos 526 números, con las fechas mezcladas. Las barras de la derecha no se movieron." : "Dióxido de carbono en el aire, por mes, en partes por millón."; a.setAttribute("aria-label", d.textContent); b.setAttribute("aria-label", "Cuántos meses hay de cada valor. No cambia al mezclar");
    }
    return dibujar;
  });

  // 2. Armá tu serie
  D.registrar("armar", (caja) => {
    const S = Math.PI / 6, MAX = 24; let e = [1, 1, -1, 1, 0, 1, -1, -1]; const bs = botones(caja), d = dice(), a = D.lienzo(230), b = D.lienzo(230), poner = (v) => () => { if (e.length < MAX) e.push(v); dibujar(); };
    D.boton(bs, "Sube", poner(1)); D.boton(bs, "Baja", poner(-1)); D.boton(bs, "Queda igual", poner(0)); D.boton(bs, "Sacar el último", () => { e.pop(); dibujar(); }); D.boton(bs, "Empezar de cero", () => { e = []; dibujar(); }); caja.append(d, D.el("div", { class: "dos apila" }, [a, b]));
    function dibujar() {
      const x = [0]; for (const v of e) x.push(x[x.length - 1] + v); const n = e.length, m = Math.max(4, ...x.map(Math.abs)) + 0.6; let L = D.abrir(a); const E = D.ejes(L, { x0: 0, x1: MAX, y0: -m, y1: m, marcasX: [0, 6, 12, 18, 24], marcasY: [0] });
      e.forEach((v, i) => D.trazo(L.g, [[E.X(i), E.Y(x[i])], [E.X(i + 1), E.Y(x[i + 1])]], col(v > 0 ? "queda" : v < 0 ? "olvida" : "gris"), 3)); x.forEach((v, i) => D.punto(L.g, E.X(i), E.Y(v), i === n ? 6 : 3, col("tinta"))); L = D.abrir(b); reloj(L, S * x[n], col("queda"));
      d.textContent = n ? `Pasos: ${e.map((v) => (v > 0 ? "+1" : v < 0 ? "−1" : "0")).join(" ")}. Suman ${num(x[n], 0)}: la flecha giró ${num(30 * x[n], 0)} grados.${n === MAX ? " No entran más." : ""}` : "Todavía no hay pasos. La flecha apunta a la derecha."; a.setAttribute("aria-label", d.textContent); b.setAttribute("aria-label", `Una flecha girada ${num(30 * x[n], 0)} grados`);
    }
    return dibujar;
  });

  // 3. La sonda
  D.registrar("sonda", (caja) => {
    const m = mandos(caja), s = D.deslizador(m, "Sonda: radianes por unidad", 0.02, 0.5, 0.02, 0.1, 2, () => dibujar()), t = D.deslizador(m, "Meses", 0, X.length - 1, 1, X.length - 1, 0, () => dibujar()), d = dice(), a = D.lienzo(230), b = D.lienzo(230); caja.append(d, D.el("div", { class: "dos apila" }, [a, b]));
    function dibujar() {
      const k = t.v, ang = s.v * (X[k] - X[0]), L = D.abrir(a), E = D.ejes(L, { x0: 0, x1: X.length - 1, y0: 310, y1: 375, marcasX: ANIOS.map(mes), rotX: (q) => String(Math.round(Datos.co2.desde + q / 12)), marcasY: [320, 340, 360] }); D.trazo(L.g, X.map((v, i) => [E.X(i), E.Y(v)]), col("gris"), 1, 0.5); D.trazo(L.g, X.slice(0, k + 1).map((v, i) => [E.X(i), E.Y(v)]), col("queda"), 1.8); D.punto(L.g, E.X(k), E.Y(X[k]), 5, col("queda")); reloj(D.abrir(b), ang, col("queda"));
      d.textContent = `En ${fecha(k)} había ${num(X[k] - X[0], 1)} unidades más que al principio. La flecha giró ${num(ang / (2 * Math.PI), 1)} vueltas.`; a.setAttribute("aria-label", d.textContent); b.setAttribute("aria-label", "La flecha y las vueltas que dio");
    }
    return dibujar;
  });

  // 4. Qué es promediar flechas
  D.registrar("promedio", (caja) => {
    const K = 13, G = Math.PI / 180, m = mandos(caja), a = D.deslizador(m, "Cuánto se abren, en grados", 0, 360, 10, 80, 0, () => dibujar()), g = D.deslizador(m, "Hacia dónde apuntan, en grados", -90, 90, 5, 20, 0, () => dibujar()), d = dice(), l = D.lienzo(280); caja.append(d, l);
    function dibujar() {
      const an = []; for (let i = 0; i < K; i++) an.push(G * (g.v + a.v * ((i + 0.5) / K - 0.5))); const z = N.flecha(an, 1); D.abanico(D.abrir(l), an, z, col("queda")); d.textContent = z.largo < 0.005 ? "Las trece flechas se cancelan: el promedio mide 0." : `La flecha promedio mide ${num(z.largo)} y apunta a ${num(z.angulo / G, 0)} grados.`; l.setAttribute("aria-label", "Trece flechas y su promedio. " + d.textContent);
    }
    return dibujar;
  });

  // 5. El abanico del CO2 se cierra cada doce meses
  D.registrar("anio", (caja) => {
    const S = 0.3, MAX = 36, m = mandos(caja), n = D.deslizador(m, "Largo de cada pedazo, en meses", 1, MAX, 1, 6, 0, () => { parar(); dibujar(); }), parar = D.animador(botones(caja), n, MAX, () => dibujar(), 350), d = dice(), a = D.lienzo(260), b = D.lienzo(260); caja.append(d, D.el("div", { class: "dos apila" }, [a, b]));
    const Z = []; for (let k = 1; k <= MAX; k++) Z.push(N.flecha(N.ventanas(X, k, 1), S));
    function dibujar() {
      const k = n.v, z = Z[k - 1], v = N.ventanas(X, k, 1), sube = (100 * v.filter((q) => q > 0).length) / v.length; D.abanico(D.abrir(a), v.map((q) => S * q), z, col("queda"));
      const L = D.abrir(b), E = D.ejes(L, { x0: 0, x1: MAX, y0: 0, y1: 1.08, marcasX: [0, 12, 24, 36], marcasY: [0, 0.5, 1], decY: 1 }); for (const q of [12, 24]) D.trazo(L.g, [[E.X(q), E.Y(0)], [E.X(q), E.Y(1.05)]], col("eje"), 1, 1, [4, 4]); D.trazo(L.g, Z.map((q, i) => [E.X(i + 1), E.Y(q.largo)]), col("queda"), 2.5); D.punto(L.g, E.X(k), E.Y(z.largo), 6, col("queda")); D.texto(L.g, "largo de la flecha promedio, según los meses", E.X(0) + 4, 12);
      d.textContent = `Pedazos de ${k === 1 ? "1 mes" : `${k} meses`}: el ${num(sube, 0)} % sube. La flecha promedio mide ${num(z.largo)} y su giro equivale a ${num(z.angulo / S, 1)} unidades.`; a.setAttribute("aria-label", "Una flecha por cada pedazo y la flecha promedio. " + d.textContent); b.setAttribute("aria-label", "Largo de la flecha promedio: baja y vuelve a subir cada doce meses");
    }
    return dibujar;
  });
})();
