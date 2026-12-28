// Ayudas de dibujo, comunes a todas las figuras.
(function () {
  "use strict";
  const color = (v) => getComputedStyle(document.documentElement).getPropertyValue("--" + v).trim();
  const num = Nucleo.num;
  function el(tag, attrs, hijos) {
    const e = document.createElement(tag);
    for (const k in attrs || {}) k === "texto" ? (e.textContent = attrs[k]) : e.setAttribute(k, attrs[k]);
    for (const h of hijos || []) e.appendChild(h);
    return e;
  }
  let serial = 0;
  // Un mando deslizante con su rótulo y su valor. dec: cuántos decimales, o una función que escribe el valor.
  function deslizador(caja, rotulo, min, max, paso, valor, dec, alCambiar) {
    const id = "m" + ++serial, i = el("input", { type: "range", id, min, max, step: paso }), o = el("output", { for: id });
    i.value = valor;
    const mostrar = () => (o.textContent = typeof dec === "function" ? dec(+i.value) : num(+i.value, dec));
    i.addEventListener("input", () => { mostrar(); alCambiar(true); });
    caja.appendChild(el("div", { class: "mando" }, [el("label", { for: id, texto: rotulo }), o, i])); mostrar();
    return { get v() { return +i.value; }, set v(x) { i.value = x; mostrar(); } };
  }
  function opciones(caja, rotulo, lista, alCambiar) {
    const id = "m" + ++serial, s = el("select", { id }, lista.map(([v, t]) => el("option", { value: v, texto: t })));
    s.addEventListener("change", () => alCambiar(true));
    caja.appendChild(el("div", { class: "mando" }, [el("label", { for: id, texto: rotulo }), el("span"), s]));
    return { get v() { return s.value; } };
  }
  function boton(caja, texto, alTocar) { const b = el("button", { type: "button", texto }); b.addEventListener("click", alTocar); caja.appendChild(b); return b; }
  // Avanza un deslizador de a un paso. Sólo se mueve si el lector lo pide.
  function animador(caja, mando, max, dibujar, ms) {
    let reloj = null;
    const parar = () => { clearInterval(reloj); reloj = null; b.textContent = "Avanzar"; };
    const b = boton(caja, "Avanzar", () => {
      if (reloj) return parar();
      if (mando.v >= max) mando.v = 0;
      b.textContent = "Pausar";
      reloj = setInterval(() => { if (mando.v >= max) return parar(); mando.v = mando.v + 1; dibujar(); }, ms || 60);
    });
    return parar;
  }
  function lienzo(alto, rotulo) { const c = el("canvas", { role: "img", "aria-label": rotulo || "" }); c.style.height = alto + "px"; return c; }
  function abrir(c) {
    const d = window.devicePixelRatio || 1, w = c.clientWidth, h = c.clientHeight;
    if (c.width !== Math.round(w * d) || c.height !== Math.round(h * d)) { c.width = Math.round(w * d); c.height = Math.round(h * d); }
    const g = c.getContext("2d"); g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, w, h); g.font = "12px system-ui, sans-serif"; g.lineJoin = g.lineCap = "round";
    return { g, w, h };
  }
  function trazo(g, pts, col, ancho, alfa, guiones) {
    g.save(); g.strokeStyle = col; g.lineWidth = ancho || 1; g.globalAlpha = alfa === undefined ? 1 : alfa; g.setLineDash(guiones || []);
    g.beginPath(); pts.forEach((p, i) => (i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]))); g.stroke(); g.restore();
  }
  function punto(g, x, y, r, col, alfa) { g.save(); g.globalAlpha = alfa === undefined ? 1 : alfa; g.fillStyle = col; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); g.restore(); }
  function texto(g, t, x, y, alin, col) { g.fillStyle = col || color("suave"); g.textAlign = alin || "left"; g.fillText(t, x, y); }
  // Escalas de un gráfico con ejes sobrios. Devuelve funciones de datos a píxeles.
  function ejes(L, o) {
    const { g, w, h } = L, iz = o.iz === undefined ? 34 : o.iz, de = o.de || 10, ar = o.ar || 8, ab = o.ab || 20;
    const X = (t) => iz + ((t - o.x0) / (o.x1 - o.x0)) * (w - iz - de), Y = (v) => h - ab - ((v - o.y0) / (o.y1 - o.y0)) * (h - ar - ab);
    for (const v of o.marcasY || []) { trazo(g, [[iz, Y(v)], [w - de, Y(v)]], color("linea"), 1); texto(g, o.rotY ? o.rotY(v) : num(v, o.decY || 0), iz - 6, Y(v) + 4, "right"); }
    for (const t of o.marcasX || []) texto(g, o.rotX ? o.rotX(t) : String(t), X(t), h - 4, t === o.x0 ? "left" : t === o.x1 ? "right" : "center");
    return { X, Y };
  }
  // El abanico: un círculo, una flecha por serie y la flecha promedio encima.
  function abanico(L, angulos, z, col, rastro) {
    const { g, w, h } = L, R = Math.min(w, h) / 2 - 8, cx = w / 2, cy = h / 2, P = (r, a) => [cx + R * r * Math.cos(a), cy - R * r * Math.sin(a)];
    g.save(); g.strokeStyle = color("eje"); g.beginPath(); g.arc(cx, cy, R, 0, 7); g.stroke(); g.restore();
    for (const a of angulos) { const p = P(1, a); trazo(g, [[cx, cy], p], color("gris"), 1, 0.16); punto(g, p[0], p[1], 2.4, color("gris"), 0.75); }
    if (rastro) trazo(g, rastro.map((q) => [cx + R * q.c, cy - R * q.k]), col, 2, 0.6);
    const f = [cx + R * z.c, cy - R * z.k]; trazo(g, [[cx, cy], f], col, 5); punto(g, f[0], f[1], 4.5, col); punto(g, cx, cy, 3, color("tinta"));
  }
  const figuras = {};
  function registrar(nombre, armar) { figuras[nombre] = armar; }
  function iniciar() {
    const todas = [];
    document.querySelectorAll("[data-figura]").forEach((c) => { const f = figuras[c.dataset.figura]; if (f) todas.push(f(c)); });
    const redibujar = () => todas.forEach((d) => d());
    redibujar(); let espera; window.addEventListener("resize", () => { cancelAnimationFrame(espera); espera = requestAnimationFrame(redibujar); });
    matchMedia("(prefers-color-scheme: dark)").addEventListener("change", redibujar);
  }
  document.addEventListener("DOMContentLoaded", iniciar);
  window.Dibujo = { color, num, el, deslizador, opciones, boton, animador, lienzo, abrir, trazo, punto, texto, ejes, abanico, registrar };
})();
