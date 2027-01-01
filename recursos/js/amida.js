/* Eines a mida: tria de temes i càrrega de les seves preguntes. Cada tema és un fitxer .js de la mateixa web
   que només es demana si es tria; així també va obrint la pàgina des del disc. */
(function () {
  "use strict";
  var D = JSON.parse(document.getElementById("dades").textContent), magatzem = {}, darrera = null;
  window.JHC_DADES = function (id, d) { magatzem[id] = d; };

  function carrega(ids, fet, mal) {
    var falten = ids.filter(function (i) { return !magatzem[i]; }), n = falten.length, trencat = false;
    if (!n) return fet();
    function un() { if (!--n) { if (trencat) mal(); else fet(); } }
    falten.forEach(function (i) {
      var s = document.createElement("script");
      s.src = D.carpeta + i + ".js?" + D.v;
      s.onload = un;
      s.onerror = function () { trencat = true; s.remove(); un(); };
      document.head.appendChild(s);
    });
  }
  function barreja(a) {
    a = a.slice();
    for (var n = a.length - 1; n > 0; n--) { var k = Math.floor(Math.random() * (n + 1)), t = a[n]; a[n] = a[k]; a[k] = t; }
    return a;
  }
  /* Reparteix n preguntes entre les bosses: una de cada, per torns, fins que n'hi ha prou */
  function reparteix(bosses, n) {
    var r = [], viu = true;
    bosses = barreja(bosses).map(function (b) { return b.slice(); });
    while (r.length < n && viu) {
      viu = false;
      bosses.forEach(function (b) { if (b.length && r.length < n) { r.push(b.shift()); viu = true; } });
    }
    return r;
  }
  function triats(f) { return [].slice.call(f.querySelectorAll("[name=tema]:checked")).map(function (x) { return x.value; }); }
  function avis(f, t) { f.querySelector("#compte").textContent = t; }

  function munta(casa, envia) {
    var f = casa.querySelector("#amida"), boto = f.querySelector("[type=submit]");
    function compta() {
      var n = triats(f).length;
      boto.disabled = !n;
      avis(f, n ? (n === 1 ? "1 tema triat" : n + " temes triats") : "Encara no has triat cap tema.");
      f.querySelectorAll(".grup").forEach(function (g) {
        var q = g.querySelector(".quants"), k = g.querySelectorAll(":checked").length, de = +q.dataset.de;
        q.textContent = k ? k + " de " + de : de + (de === 1 ? " tema" : " temes");
      });
    }
    var ini = darrera;
    if (!ini) {
      var t = new URLSearchParams(location.search).get("tema");
      ini = { temes: t ? [t] : [] };
    }
    f.querySelectorAll("[name=tema]").forEach(function (x) {
      if (ini.temes.indexOf(x.value) >= 0) { x.checked = true; x.closest(".grup").open = true; }
    });
    if (ini.nivell) { f.elements.nivell.value = ini.nivell; f.elements.quantes.value = ini.quantes; }
    f.hidden = false;
    f.addEventListener("change", compta);
    f.addEventListener("submit", function (e) {
      e.preventDefault();
      var tr = { temes: triats(f), nivell: f.elements.nivell.value, quantes: f.elements.quantes.value };
      if (!tr.temes.length) return;
      darrera = tr; boto.disabled = true;
      carrega(tr.temes, function () { boto.disabled = false; envia(tr, f); }, function () { boto.disabled = false; avis(f, "No s'ha pogut carregar. Torna-ho a provar."); });
    });
    compta();
  }

  /* Test a mida: el motor és el mateix de sempre (test.js) */
  function test(casa, m) {
    munta(casa, function (tr) {
      var bosses = tr.temes.map(function (i) {
        var xs = magatzem[i].filter(function (q) { return tr.nivell === "tot" || String(q.n) === tr.nivell; });
        m.afegeix(xs);
        // Primer les que encara no han sortit
        return barreja(xs.map(function (q) { return q.id; })).sort(function (a, b) { return (m.vistes[a] || 0) - (m.vistes[b] || 0); });
      });
      m.engega(reparteix(bosses, +tr.quantes), false);
    });
    if (!m.pendents.length) return;
    var b = casa.querySelector("#pendents"), bt = b.querySelector("button");
    b.hidden = false;
    b.querySelector("p").textContent = m.quantes(m.pendents.length);
    bt.addEventListener("click", function () {
      var ts = m.pendents.map(function (x) { return x.split("/")[0]; }).filter(function (x, k, a) { return a.indexOf(x) === k; });
      carrega(ts, function () { ts.forEach(function (i) { m.afegeix(magatzem[i]); }); darrera = darrera || { temes: ts }; m.engega(m.pendents.filter(m.existeix), true); },
        function () { b.querySelector("p").textContent = "No s'ha pogut carregar. Torna-ho a provar."; });
    });
  }
  window.JHC_AMIDA = { munta: munta, test: test, barreja: barreja, reparteix: reparteix, dades: function (i) { return magatzem[i]; } };
})();
