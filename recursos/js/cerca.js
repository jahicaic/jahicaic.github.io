/* Cercador local: busca a JHC_INDEX (cerca-index.js), sense cap servidor. */
(function () {
  "use strict";
  var quadre = document.getElementById("q"), llista = document.getElementById("resultats"), estat = document.getElementById("estat");
  function net(t) { return t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f·']/g, function (c) { return c === "'" ? " " : ""; }); }
  var I = window.JHC_INDEX.map(function (x) { return { x: x, t: " " + net(x.t), k: " " + net(x.k), d: " " + net(x.m + " " + x.d) }; });
  function busca() {
    var ps = net(quadre.value).split(/[^a-z0-9]+/).filter(function (p) { return p.length > 1 || /\d/.test(p); });
    llista.textContent = "";
    if (!ps.length) { estat.textContent = "Escriu una paraula. Per exemple: volcà, fracció, apòstrof."; return; }
    var r = [];
    I.forEach(function (i) {
      var nota = 0, tots = ps.every(function (p) {
        // Una mica de tolerància: singular o plural
        var arrel = p.length > 5 ? p.slice(0, -1) : p, n = 0;
        if (i.t.indexOf(" " + p) >= 0) n = 9; else if (i.t.indexOf(arrel) >= 0) n = 6;
        else if (i.k.indexOf(" " + p) >= 0) n = 4; else if (i.k.indexOf(" " + arrel) >= 0 || i.d.indexOf(" " + arrel) >= 0) n = 2;
        nota += n; return n > 0;
      });
      if (tots) r.push([nota, i.x]);
    });
    r.sort(function (a, b) { return b[0] - a[0]; });
    estat.textContent = r.length ? (r.length === 1 ? "1 tema trobat" : r.length + " temes trobats") : "No hem trobat cap tema amb aquestes paraules. Prova-ho amb una de sola.";
    r.forEach(function (x) {
      var li = document.createElement("li"), a = document.createElement("a"), b = document.createElement("b"), s = document.createElement("small");
      li.className = "m-" + x[1].c; a.href = x[1].u; b.textContent = x[1].t; s.textContent = x[1].m + " · " + x[1].d;
      var d = document.createElement("span"); d.appendChild(b); d.appendChild(s); a.appendChild(d);
      a.insertAdjacentHTML("beforeend", '<span class="entra"><span>Entra</span><svg class="fletxa" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h13M12 5l7 7-7 7"/></svg></span>'); li.appendChild(a); llista.appendChild(li);
    });
  }
  // «#q=» no surt de l'aparell; «?q=» només hi és pels enllaços vells
  function adreca() {
    var q = new URLSearchParams(location.hash.slice(1)).get("q") || new URLSearchParams(location.search).get("q");
    if (q) quadre.value = q;
    busca();
  }
  window.addEventListener("hashchange", adreca);
  quadre.addEventListener("input", busca);
  quadre.form.addEventListener("submit", function (e) { e.preventDefault(); busca(); });
  adreca();
})();
