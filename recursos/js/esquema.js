/* Dibuixa els fils que van del nucli a cada branca (web i paper). */
(function () {
  "use strict";
  function dibuixa() {
    document.querySelectorAll(".esquema").forEach(function (e) {
      var svg = e.querySelector(".fils");
      if (getComputedStyle(svg).display === "none") return;
      var R = e.getBoundingClientRect(), n = e.querySelector(".nucli").getBoundingClientRect(), d = "";
      var cy = n.top + n.height / 2 - R.top;
      [["dre", n.right - R.left, "left"], ["esq", n.left - R.left, "right"]].forEach(function (c) {
        e.querySelectorAll("." + c[0] + " .branca").forEach(function (b) {
          var r = b.getBoundingClientRect(), x = r[c[2]] - R.left, y = r.top + r.height / 2 - R.top, m = (c[1] + x) / 2;
          d += "M" + c[1].toFixed(1) + " " + cy.toFixed(1) + "C" + m.toFixed(1) + " " + cy.toFixed(1) + " " + m.toFixed(1) + " " + y.toFixed(1) + " " + x.toFixed(1) + " " + y.toFixed(1);
        });
      });
      svg.innerHTML = '<path d="' + d + '"/>';
    });
  }
  window.dibuixaEsquema = dibuixa;
  dibuixa();
  window.addEventListener("resize", dibuixa);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(dibuixa);
})();
