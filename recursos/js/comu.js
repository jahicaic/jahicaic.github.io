/* Veu del navegador i índex del tema. Cap petició a fora, cap galeta. */
(function () {
  "use strict";
  var S = window.speechSynthesis, veus = {}, actiu = null, acabat = false;
  var CODIS = { ca: ["ca-es", "ca"], es: ["es-es", "es"], en: ["en-gb", "en"] };

  function troba() {
    var totes = S ? S.getVoices() : [];
    Object.keys(CODIS).forEach(function (l) {
      var c = CODIS[l], millor = null, nota = 0;
      totes.forEach(function (v) {
        var x = v.lang.toLowerCase().replace("_", "-");
        if (x.split("-")[0] !== c[1]) return;
        // Primer una veu del mateix aparell; després l'accent
        var n = 1 + (v.localService ? 4 : 0) + (x === c[0] ? 2 : 0);
        if (n > nota) { nota = n; millor = v; }
      });
      veus[l] = millor;
    });
    mostra(document);
  }
  function mostra(dins) {
    dins.querySelectorAll(".escolta").forEach(function (b) { b.hidden = !veus[b.dataset.l]; });
    if (acabat) dins.querySelectorAll(".sense-veu").forEach(function (p) { p.hidden = !!veus[p.dataset.l]; });
  }
  function calla() {
    if (S) S.cancel();
    if (actiu) actiu.classList.remove("parla");
    actiu = null;
  }
  /* trossos: [{t: text o [[text, idioma], …], l: idioma}] */
  function obre(b) { return { t: b.dataset.trossos ? JSON.parse(b.dataset.trossos) : b.dataset.veu, l: b.dataset.l }; }
  function parla(trossos, boto) {
    var era = actiu === boto;
    calla();
    if (era || !S) return;
    actiu = boto; boto.classList.add("parla");
    trossos = trossos.reduce(function (r, x) {
      return r.concat(Array.isArray(x.t) ? x.t.map(function (y) { return { t: y[0], l: y[1] }; }) : [x]);
    }, []).filter(function (x) { return x.t && veus[x.l]; });
    trossos.forEach(function (x, i) {
      var u = new SpeechSynthesisUtterance(x.t);
      u.voice = veus[x.l]; u.lang = veus[x.l].lang; u.rate = 0.92;
      if (i === trossos.length - 1) u.onend = u.onerror = function () { if (actiu === boto) { boto.classList.remove("parla"); actiu = null; } };
      S.speak(u);
    });
  }
  window.JHC = { parla: parla, calla: calla, mostraVeu: mostra, teVeu: function (l) { return !!veus[l]; } };
  if (S) {
    troba();
    if (S.addEventListener) S.addEventListener("voiceschanged", troba); else S.onvoiceschanged = troba;
    window.addEventListener("pagehide", calla);
  }
  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest(".escolta[data-veu]");
    if (b) parla([obre(b)], b);
    b = e.target.closest && e.target.closest(".escolta[data-tot]");      // tot el resum, targeta per targeta
    if (b) parla([].map.call(document.querySelectorAll(b.dataset.tot), obre), b);
  });
  // Les veus poden trigar a arribar: abans de dir que no n'hi ha cap, esperem una mica
  setTimeout(function () { acabat = true; mostra(document); }, 1500);

  /* Índex: marca la part que s'està mirant */
  var enllacos = [].slice.call(document.querySelectorAll(".index a"));
  if (enllacos.length && "IntersectionObserver" in window) {
    var llista = document.querySelector(".index ol");
    var marca = function (id) {
      enllacos.forEach(function (a) {
        if (a.getAttribute("href") === "#" + id) {
          a.setAttribute("aria-current", "true");
          if (llista.scrollWidth > llista.clientWidth) llista.scrollLeft = a.offsetLeft - 20;
        } else a.removeAttribute("aria-current");
      });
    };
    var ob = new IntersectionObserver(function (es) {
      es.forEach(function (x) { if (x.isIntersecting) marca(x.target.id); });
    }, { rootMargin: "-25% 0px -65% 0px" });
    enllacos.forEach(function (a) { var s = document.querySelector(a.getAttribute("href")); if (s) ob.observe(s); });
  }
})();
