/* Test en línia. Una pregunta per pantalla, resposta immediata i repàs només del que ha fallat.
   L'única memòria és sessionStorage: s'esborra sola en tancar la pestanya. */
(function () {
  "use strict";
  var D = JSON.parse(document.getElementById("dades").textContent), T = D.t, L = "ABCD";
  var casa = document.getElementById("prova"), CLAU = "jhc-test-" + D.id;
  var perId = {}, vistes = {}, cua = [], i = 0, mal = [], pendents = [], total = 0, contestada = false, triada = {};
  function afegeix(qs) { qs.forEach(function (q) { perId[q.id] = q; }); }
  function existeix(x) { return !!perId[x]; }
  afegeix(D.q);
  var inici = casa.innerHTML;

  function desa() {
    try { if (pendents.length) sessionStorage.setItem(CLAU, JSON.stringify(pendents)); else sessionStorage.removeItem(CLAU); } catch (e) { /* sense memòria també va */ }
  }
  function llegeix() {
    try { return (JSON.parse(sessionStorage.getItem(CLAU)) || []).filter(function (x) { return D.amida || perId[x]; }); } catch (e) { return []; }
  }
  function barreja(a) {
    a = a.slice();
    for (var n = a.length - 1; n > 0; n--) { var k = Math.floor(Math.random() * (n + 1)), t = a[n]; a[n] = a[k]; a[k] = t; }
    return a;
  }
  function el(nom, atr, dins) {
    var e = document.createElement(nom);
    Object.keys(atr || {}).forEach(function (k) { if (k === "class") e.className = atr[k]; else if (k === "onclick") e.addEventListener("click", atr[k]); else e.setAttribute(k, atr[k]); });
    (Array.isArray(dins) ? dins : [dins]).forEach(function (d) { if (d == null) return; if (typeof d === "string") e.insertAdjacentHTML("beforeend", d); else e.appendChild(d); });
    return e;
  }
  function plural(n, u, m) { return n === 1 ? u : m.replace("#", n); }
  function mostra(node) {
    if (window.JHC) JHC.calla();
    casa.textContent = ""; casa.appendChild(node);
    var f = casa.querySelector("[tabindex='-1']");
    if (f) f.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }
  var ALTAVEU = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4z"/><path class="ones" d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12"/></svg>';
  function botoVeu(trossos) {
    // Només surt si hi ha veu per a l'idioma de la pregunta
    if (!window.JHC || !JHC.teVeu(trossos[0].l)) return null;
    return el("button", { type: "button", class: "escolta", "data-l": trossos[0].l, onclick: function (e) { JHC.parla(trossos, e.currentTarget); } }, ALTAVEU + "<span>" + T.escolta + "</span>");
  }

  /* ---- inici ---- */
  function comenca() {
    document.body.classList.remove("en-test");
    casa.innerHTML = inici;
    pendents = llegeix();
    if (D.amida) {
      return JHC_AMIDA.test(casa, { pendents: pendents.slice(), vistes: vistes, afegeix: afegeix, existeix: existeix, engega: engega, quantes: function (n) { return plural(n, T.pendent1, T.pendents); } });
    }
    var f = casa.querySelector("form"), p = pendents.slice(), b = casa.querySelector("#pendents");
    f.hidden = false;
    if (p.length) {
      b.hidden = false;
      b.querySelector("p").textContent = plural(p.length, T.pendent1, T.pendents);
      b.querySelector("button").addEventListener("click", function () { engega(p, true); });
    }
    f.addEventListener("submit", function (e) {
      e.preventDefault();
      var n = f.elements.nivell.value, q = f.elements.quantes.value;
      var bossa = D.q.filter(function (x) { return n === "tot" || String(x.n) === n; }).map(function (x) { return x.id; });
      // Primer les que encara no han sortit, perquè un altre test sigui de veritat un altre
      bossa = barreja(bossa).sort(function (a, b) { return (vistes[a] || 0) - (vistes[b] || 0); });
      engega(q === "tot" ? bossa : bossa.slice(0, +q), false);
    });
  }
  function engega(ids, repas) {
    cua = barreja(ids); i = 0; total = cua.length; mal = repas ? ids.slice() : [];
    pregunta();
  }

  /* ---- una pregunta ---- */
  function pregunta() {
    var q = perId[cua[i]], ordre = barreja(q.o.map(function (_, k) { return k; }));
    contestada = false; vistes[q.id] = (vistes[q.id] || 0) + 1;
    var botons = ordre.map(function (k, n) {
      return el("button", { type: "button", class: "opcio", "data-k": k, onclick: function () { respon(k); } },
        '<span class="lletra" aria-hidden="true">' + L[n] + '</span><span lang="' + q.o[k].l + '">' + q.o[k].h + "</span>");
    });
    var trossos = [{ t: q.x ? q.x.v : "", l: q.x ? q.x.l : q.l }, { t: q.v, l: q.l }].filter(function (x) { return x.t; })
      .concat(ordre.map(function (k, n) { return { t: q.o[k].v + ".", l: q.o[k].l }; }));
    document.body.classList.add("en-test");      // menys coses a la vista mentre es contesta
    mostra(el("div", { class: "pregunta" }, [
      el("div", { class: "recorregut" }, [
        '<div class="via" role="progressbar" aria-label="' + T.progres + '" aria-valuemin="0" aria-valuemax="' + total + '" aria-valuenow="' + i + '"><div class="cuc" style="width:' + (100 * i / total) + '%"><img src="' + D.img + '" alt="" width="45" height="48"></div></div>',
        "<p>" + T.pregunta + " " + (i + 1) + " " + T.de + " " + total + "</p>"]),
      q.m ? '<p class="dequin">' + q.m + "</p>" : null,
      q.x ? '<div class="lectura" lang="' + q.x.l + '">' + q.x.h + "</div>" : null,
      '<h2 tabindex="-1" lang="' + q.l + '">' + q.p + "</h2>",
      q.s || null,
      botoVeu(trossos),
      el("ul", { class: "opcions", "aria-label": T.tria }, botons.map(function (b) { return el("li", {}, b); })),
      '<div id="explica" aria-live="polite"></div>',
      '<p class="tecles">' + T.tecles + "</p>"]));
  }
  function respon(k) {
    if (contestada) return;
    contestada = true;
    var q = perId[cua[i]], be = k === q.r;
    triada[q.id] = k;
    var treu = function (x) { return x !== q.id; };
    mal = mal.filter(treu); pendents = pendents.filter(treu);      // si l'ha encertada, ja no cal repassar-la
    if (!be) { mal.push(q.id); pendents.push(q.id); }
    desa();
    casa.querySelectorAll(".opcio").forEach(function (b) {
      var j = +b.dataset.k;
      b.setAttribute("aria-disabled", "true");
      if (j === q.r) { b.classList.add("bona"); b.insertAdjacentHTML("beforeend", '<span class="nota">' + VIST + T.bona + "</span>"); }
      else if (j === k) { b.classList.add("meva"); b.insertAdjacentHTML("beforeend", '<span class="nota">' + CREU + T.teva + "</span>"); }
    });
    var seg = el("button", { type: "button", class: "boto", id: "seguent", onclick: seguent }, i + 1 < total ? T.seguent : T.acaba);
    var tr = [{ t: be ? "" : q.o[q.r].v + ". ", l: q.o[q.r].l }, { t: q.ev, l: q.el }].filter(function (x) { return x.t; });
    var e = casa.querySelector("#explica");
    e.appendChild(el("div", { class: "explica " + (be ? "be" : "encara") }, [
      "<h3>" + (be ? VIST + T.be : CREU + T.encara) + "</h3>" + (be ? "" : '<p class="sr">' + T.era + " " + q.o[q.r].h + "</p>") + "<p>" + q.e + "</p>", botoVeu(tr)]));
    e.parentNode.insertBefore(el("div", { class: "botons" }, seg), e.nextSibling);
    seg.focus({ preventScroll: true });
    var r = seg.getBoundingClientRect();
    if (r.bottom > window.innerHeight) window.scrollBy({ top: r.bottom - window.innerHeight + 24, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  }
  function seguent() { i++; if (i < total) pregunta(); else final(); }

  /* ---- final: tot a la vista, sense haver d'obrir res ---- */
  function final() {
    document.body.classList.remove("en-test");
    var saps = total - mal.length, tot = !mal.length;
    var b = el("div", { class: "botons" }, []);
    if (!tot) b.appendChild(el("button", { type: "button", class: "boto", id: "repeteix", onclick: function () { engega(mal, true); } }, T.repeteix));
    b.appendChild(el("button", { type: "button", class: "boto" + (tot ? "" : " suau"), id: "altre", onclick: comenca }, T.altre));
    b.appendChild(el("a", { class: "boto suau", href: "index.html" }, T.torna));
    mostra(el("div", { class: "final" }, [
      '<img class="mascota" src="' + D.mascota + '" alt="" width="225" height="240">',
      '<h2 tabindex="-1">' + (tot ? T.fet : plural(saps, T.saps1, saps ? T.saps : T.saps0)) + "</h2>",
      '<p class="gran">' + (tot ? T.fet2 : plural(mal.length, T.queda1, T.queden).replace("Torna-hi", '<span class="junt">Torna-hi</span>')) + "</p>", b,
      llista(mal, T.dolentes, falla), llista(cua.filter(function (x) { return mal.indexOf(x) < 0; }), T.bones, encert)]));
  }
  /* Tot obert: el que ha contestat (en gris, amb una X al costat, mai ratllat), la bona i per què */
  function llista(ids, titol, fes) {
    return ids.length ? '<section class="resultat-test"><h3>' + titol.replace("#", ids.length) + '</h3><ul class="repas">' + ids.map(function (x) { return fes(perId[x]); }).join("") + "</ul></section>" : null;
  }
  var CREU = '<svg class="signe" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg>', VIST = '<svg class="signe" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 13l5 5L20 6"/></svg>';
  function cap(q) {
    return (q.m ? '<p class="dequin">' + q.m + "</p>" : "") + (q.x ? '<div class="lectura" lang="' + q.x.l + '">' + q.x.h + "</div>" : "") + '<p class="p-repas" lang="' + q.l + '">' + q.p + "</p>" + (q.s || "");
  }
  function linia(classe, signe, nom, o) { return '<p class="linia ' + classe + '">' + signe + "<span><small>" + nom + '</small> <span class="r" lang="' + o.l + '">' + o.h + "</span></span></p>"; }
  function falla(q) {
    return '<li class="fallada">' + cap(q) + linia("seva", CREU, T.has, q.o[triada[q.id]]) + linia("bona", VIST, T.bona, q.o[q.r]) + '<p class="perque" lang="' + q.el + '"><b lang="' + document.documentElement.lang + '">' + T.perque + ".</b> " + q.e + "</p></li>";
  }
  function encert(q) { return '<li class="encertada">' + cap(q) + linia("bona", VIST, T.has, q.o[q.r]) + "</li>"; }

  document.addEventListener("keydown", function (e) {
    if (e.ctrlKey || e.altKey || e.metaKey || contestada || !casa.querySelector(".pregunta")) return;
    var k = "1234".indexOf(e.key);
    if (k < 0) k = "abcd".indexOf(e.key.toLowerCase());
    var b = casa.querySelectorAll(".opcio")[k];
    if (e.key.length === 1 && b) { e.preventDefault(); b.click(); }
  });
  comenca();
})();
