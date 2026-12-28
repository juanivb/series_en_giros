// La portada: los dos abanicos del capítulo 3, quietos.
(function () {
  const D = Dibujo, N = Nucleo, s = 0.2, T = 60;
  D.registrar("portada", (caja) => {
    const e = N.golpes(90, T, 4, "parejos"), dos = D.el("div", { class: "dos" }), L = [];
    for (const [phi, col, tit] of [[0.8, "olvida", "Una serie que olvida"], [1, "queda", "Una que no olvida"]]) {
      const d = e.map((r) => N.camino(r, phi)[T]), z = N.flecha(d, s), c = D.lienzo(240, `${tit}: la flecha promedio mide ${D.num(z.largo)}`);
      dos.appendChild(D.el("div", { class: "panel", style: `--c:var(--${col})` }, [D.el("h4", { texto: tit }), c])); L.push([c, d, z, col]);
    }
    caja.appendChild(dos);
    return () => L.forEach(([c, d, z, col]) => D.abanico(D.abrir(c), d.map((x) => s * x), z, D.color(col)));
  });
})();
