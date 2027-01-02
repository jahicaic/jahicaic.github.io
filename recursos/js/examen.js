/* Munta el teu examen: temes, nivell i quantes preguntes. El mateix examen es fa a la pantalla o s'imprimeix. No hi ha cap servidor. */
(function () {
  "use strict";
  var A = window.JHC_AMIDA, I = window.JHC_INTERACTIU, casa = document.querySelector(".amida"), form = casa.querySelector("#amida"), res = casa.querySelector("#resultat");
  var ex = casa.querySelector("#full-examen"), sol = casa.querySelector("#full-solucions"), pant = casa.querySelector("#pantalla"), avis = casa.querySelector("#avis-examen");
  var D = JSON.parse(document.getElementById("dades").textContent), altre = form.querySelector("#quantes-altre"), hiha = form.querySelector("#hi-ha");
  var tria = null, vistes = {}, MAX = 50;

  function triats() { return [].map.call(form.querySelectorAll("[name=tema]:checked"), function (x) { return x.value; }); }
  function nivells(n) { return n === "tot" ? ["1", "2", "3"] : [n]; }
  function quantes() {
    var r = form.querySelector("[name=quantes]:checked"), n = r ? +r.value : 0;
    if (r && r.value === "altre") n = Math.floor(+altre.value.replace(/\D/g, "")) || 0;
    return Math.min(MAX, n);
  }
  function disponibles(ts, n) { return ts.reduce(function (a, i) { return a + nivells(n).reduce(function (b, k) { return b + D.n[i][k - 1]; }, 0); }, 0); }
  function compta() {
    var ts = triats(), hi = ts.length ? disponibles(ts, form.elements.nivell.value) : 0, n = quantes(), r = form.querySelector("[name=quantes]:checked"), boto = form.querySelector("[type=submit]");
    altre.parentNode.hidden = r.value !== "altre";
    var x = !ts.length ? "Quan triïs els temes, veuràs quantes preguntes hi ha." : "Disponibles: " + hi + " preguntes.";
    if (ts.length) {
      if (!n) x += " Escriu quantes en vols, fins a " + Math.min(MAX, hi) + ".";
      else if (n > hi) x += " L'examen en tindrà " + hi + ".";
      else if (n < ts.length) x += " Amb " + n + " no n'hi ha una per a cada tema.";
      boto.disabled = !n || !hi;
    }
    hiha.textContent = x;
  }
  /* Punts: sumen 10 justos, en quarts de punt (o dècimes, si són moltes). Les més difícils en valen una mica més. */
  function punts(qs) {
    var u = qs.length <= 40 ? 4 : 10, total = 10 * u, pes = qs.map(function (q) { return .8 + q.k * .2; }), s = pes.reduce(function (a, b) { return a + b; }, 0);
    var iguals = total % qs.length === 0;
    var p = pes.map(function (x) { return iguals ? total / qs.length : Math.max(1, Math.floor(total * x / s)); }), queda = total - p.reduce(function (a, b) { return a + b; }, 0);
    for (var i = p.length - 1; queda > 0; i = i ? i - 1 : p.length - 1) { p[i]++; queda--; }
    for (i = 0; queda < 0; i = (i + 1) % p.length) if (p[i] > 1) { p[i]--; queda++; }
    return p.map(function (x) { return x / u; });
  }
  function fes() {
    var hi = disponibles(tria.temes, tria.nivell), vol = tria.n, n = Math.min(vol, hi);
    var bosses = tria.temes.map(function (i) {
      var xs = [];
      nivells(tria.nivell).forEach(function (k) { A.dades(i)[k].forEach(function (q, j) { xs.push({ id: i + k + "-" + j, k: +k, q: q }); }); });
      return A.barreja(xs).sort(function (a, b) { return (vistes[a.id] || 0) - (vistes[b.id] || 0); });
    });
    avis.hidden = hi >= vol;
    avis.textContent = hi < vol ? "D'aquests temes i nivell només hi ha " + hi + " preguntes. Són totes aquí." : "";
    var qs = A.reparteix(bosses, n).sort(function (a, b) { return a.k - b.k; }), ps = punts(qs);
    qs.forEach(function (x) { vistes[x.id] = (vistes[x.id] || 0) + 1; });
    [[ex, 0], [sol, 1], [pant, 0]].forEach(function (p, w) {
      var d = p[0].querySelector(".preguntes");
      d.innerHTML = qs.map(function (x, i) {
        var h = x.q[p[1]].replace(/@N@/g, i + 1);
        // els dibuixos de la pantalla no poden tenir els mateixos noms interns que els del paper
        if (w === 2 && x.q[2]) h = h.replace("</p></div>", function (z) { return z + x.q[2].replace(/@N@/g, i + 1); });
        return w === 2 ? h.replace(/(\sid=|aria-labelledby=|url\(|href=)(["']?)(#?)([\w-]+)/g, "$1$2$3$4-p") : h;
      }).join("");
      d.querySelectorAll(".cap").forEach(function (c, i) {
        var s = document.createElement("span"); s.className = "punts"; s.textContent = String(ps[i]).replace(".", ",") + (ps[i] === 1 ? " punt" : " punts"); c.appendChild(s);
      });
    });
    var solus = [].map.call(sol.querySelectorAll(".preguntes>article"), function (a) { return [].slice.call(a.querySelectorAll(".solucio")); });
    var peu = pant.querySelector(".peu-pantalla"); peu.textContent = "";
    I.pagina = I.munta(pant.querySelector(".preguntes"), { examen: true, peu: peu, sols: function (_, k) { return solus[k]; } });
    if (window.JHC) { JHC.calla(); JHC.mostraVeu(pant); }
    var noms = tria.temes.map(function (i) { return form.querySelector('[value="' + i + '"]').parentNode.textContent.trim(); });
    casa.querySelectorAll(".temes-full").forEach(function (p) { p.textContent = noms.length > 4 ? noms.length + " temes barrejats" : noms.join(" · "); });
    casa.querySelector("#fet").textContent = "El teu examen: " + n + (n === 1 ? " pregunta" : " preguntes");
    document.body.classList.add("amb-examen");
    form.hidden = true; res.hidden = false;
    casa.querySelector("#fet").focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }
  function imprimeix(que) { document.body.dataset.paper = que; window.print(); }
  casa.querySelector("#imprimeix").addEventListener("click", function () { imprimeix("examen"); });
  casa.querySelector("#imprimeix-sol").addEventListener("click", function () { imprimeix("solucions"); });
  casa.querySelector("#canvia").addEventListener("click", fes);
  casa.querySelector("#torna").addEventListener("click", function () {
    if (window.JHC) JHC.calla();
    res.hidden = true; form.hidden = false; document.body.classList.remove("amb-examen"); window.scrollTo(0, 0);
    form.querySelector("summary").focus({ preventScroll: true });
  });
  altre.addEventListener("input", compta);
  altre.addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); altre.blur(); } });
  A.munta(casa, function (tr) { tria = { temes: tr.temes, nivell: tr.nivell, n: quantes() }; if (tria.n) fes(); });
  form.addEventListener("change", compta);
  compta();
})();
