/* Examen a mida: munta el full i el solucionari al mateix navegador i els envia a imprimir. No hi ha cap servidor. */
(function () {
  "use strict";
  var A = window.JHC_AMIDA, casa = document.querySelector(".amida"), form = casa.querySelector("#amida"), res = casa.querySelector("#resultat");
  var ex = casa.querySelector("#full-examen"), sol = casa.querySelector("#full-solucions"), ensenya = casa.querySelector("#ensenya"), avis = casa.querySelector("#avis-examen");
  var tria = null, vistes = {};

  function fes() {
    var n = +tria.quantes, nivells = tria.nivell === "tot" ? ["1", "2", "3"] : [tria.nivell], hi = 0;
    var bosses = tria.temes.map(function (t) {
      var xs = [];
      nivells.forEach(function (k) { A.dades(t)[k].forEach(function (q, i) { xs.push({ id: t + k + "-" + i, k: +k, q: q }); }); });
      hi += xs.length;
      return A.barreja(xs).sort(function (a, b) { return (vistes[a.id] || 0) - (vistes[b.id] || 0); });
    });
    avis.hidden = hi >= n;
    if (hi < n) { avis.textContent = "D'aquest nivell només hi ha " + hi + " preguntes. L'examen en té 5, de 2 punts."; n = 5; }
    var qs = A.reparteix(bosses, n).sort(function (a, b) { return a.k - b.k; }), punts = 10 / n;
    qs.forEach(function (x) { vistes[x.id] = (vistes[x.id] || 0) + 1; });
    [[ex, 0], [sol, 1]].forEach(function (p) {
      var d = p[0].querySelector(".preguntes");
      d.innerHTML = qs.map(function (x, i) { return x.q[p[1]].replace(/@N@/g, i + 1); }).join("");
      d.querySelectorAll(".cap").forEach(function (c) {
        var s = document.createElement("span"); s.className = "punts"; s.textContent = punts === 1 ? "1 punt" : punts + " punts"; c.appendChild(s);
      });
    });
    var noms = tria.temes.map(function (t) { return form.querySelector('[value="' + t + '"]').parentNode.textContent.trim(); });
    casa.querySelectorAll(".temes-full").forEach(function (p) { p.textContent = noms.length > 4 ? noms.length + " temes barrejats" : noms.join(" · "); });
    obre(false);
    document.body.classList.add("amb-examen");
    form.hidden = true; res.hidden = false;
    casa.querySelector("#fet").focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }
  function obre(si) {
    sol.hidden = !si;
    ensenya.setAttribute("aria-expanded", String(si));
    ensenya.textContent = si ? "Amaga les solucions" : "Ensenya les solucions";
  }
  function imprimeix(que) {
    document.body.dataset.paper = que;
    window.print();
  }
  ensenya.addEventListener("click", function () { obre(sol.hidden); });
  casa.querySelector("#imprimeix").addEventListener("click", function () { imprimeix("examen"); });
  casa.querySelector("#imprimeix-sol").addEventListener("click", function () { imprimeix("solucions"); });
  casa.querySelector("#canvia").addEventListener("click", fes);
  casa.querySelector("#torna").addEventListener("click", function () {
    res.hidden = true; form.hidden = false; document.body.classList.remove("amb-examen"); window.scrollTo(0, 0);
    form.querySelector("summary").focus({ preventScroll: true });
  });
  A.munta(casa, function (tr) { tria = tr; fes(); });
})();
