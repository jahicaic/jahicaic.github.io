/* Exercicis que es fan a la pantalla: unir parelles i ordenar. Amb el dit, el ratolí o el teclat.
   Sense JavaScript es veuen com al paper. No es desa res. */
(function () {
  "use strict";
  var dt = document.getElementById("textos-practica"), T = dt ? JSON.parse(dt.textContent) : null, SVG = "http://www.w3.org/2000/svg", n = 0;
  if (!T) return;
  var SIGNE = { be: '<svg class="signe" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 13l5 5L20 6"/></svg>', mal: '<svg class="signe" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg>' };
  function el(nom, classe, text) { var e = document.createElement(nom); if (classe) e.className = classe; if (text) e.textContent = text; return e; }
  function boto(classe, text, fes) { var b = el("button", classe, text); b.type = "button"; b.addEventListener("click", fes); return b; }
  function pla(e) { return e.textContent.trim().replace(/\s+/g, " "); }
  function posa(t, a, b) { return t.replace("#", a).replace("@", b); }
  function peu(comprova, neteja) {
    var p = el("div", "peu-practica"), e = el("p", "estat-practica");
    e.setAttribute("role", "status");
    p.comprova = boto("boto", T.comprova, comprova); p.neteja = boto("boto suau", T.neteja, neteja); p.neteja.hidden = true; p.estat = e;
    p.appendChild(p.comprova); p.appendChild(p.neteja); p.appendChild(e);
    return p;
  }
  function mou(b, e) { if (b && e && e.detail === 0) b.focus(); }        // només amb el teclat: amb el dit no s'ha de moure res

  /* ---- unir ---- */
  function uneix(caixa) {
    var bo = JSON.parse(caixa.dataset.bo), uls = caixa.querySelectorAll("ul"), id = ++n;
    var cos = el("div", "uneix"), fils = document.createElementNS(SVG, "svg"), cols = [[], []], parella = {}, triat = null, fet = false;
    fils.setAttribute("class", "fils-uneix"); fils.setAttribute("aria-hidden", "true"); cos.appendChild(fils);
    [0, 1].forEach(function (c) {
      var ul = el("ul");
      [].forEach.call(uls[c].children, function (li, k) {
        var nou = el("li"), b = boto("peca", "", function (e) { toca(c, k, e); });
        nou.style.gridColumn = c ? 3 : 1; nou.style.gridRow = k + 1;
        b.innerHTML = '<span class="que">' + li.querySelector("span").innerHTML + '</span><b class="marca-parella" aria-hidden="true"></b>';
        b.nom = pla(b.querySelector(".que")); b.setAttribute("aria-pressed", "false");
        b.addEventListener("keydown", function (e) {
          var v = { ArrowDown: [c, k + 1], ArrowUp: [c, k - 1], ArrowLeft: [0, k], ArrowRight: [1, k] }[e.key];
          if (e.key === "Escape") { triat = null; pinta(); }
          if (v) { e.preventDefault(); var x = cols[v[0]][Math.max(0, Math.min(v[1], cols[v[0]].length - 1))]; if (x) x.focus(); }
        });
        cols[c].push(b); nou.appendChild(b); ul.appendChild(nou);
      });
      cos.appendChild(ul);
    });
    var p = peu(comprova, function () { parella = {}; triat = null; fet = false; pinta(); p.estat.textContent = ""; cols[0][0].focus(); });
    function deDreta(d) { return Object.keys(parella).filter(function (e) { return parella[e] === d; })[0]; }
    function toca(c, k, e) {
      if (fet) return;
      var ja = c ? deDreta(k) : (k in parella ? k : undefined);
      p.estat.textContent = "";
      if (triat && triat[0] !== c) {                       // la segona de la parella
        var a = c ? triat[1] : k, b = c ? k : triat[1], era = deDreta(b);
        if (era !== undefined) delete parella[era];
        parella[a] = b; triat = null; pinta();
        p.estat.textContent = posa(T.unides, cols[0][a].nom, cols[1][b].nom);
        mou(cols[0].filter(function (_, i) { return !(i in parella); })[0] || p.comprova, e);
        return;
      }
      if (triat && triat[1] === k) { triat = null; pinta(); return; }
      if (ja !== undefined) { delete parella[ja]; p.estat.textContent = T.solta; }
      triat = [c, k]; pinta();
      var lliure = cols[1 - c].filter(function (_, i) { return c ? !(i in parella) : deDreta(i) === undefined; })[0];
      if (ja === undefined) p.estat.textContent = posa(T.tria, cols[c][k].nom);
      mou(lliure, e);
    }
    function pinta() {
      var num = {}, q = 0;
      cols[0].forEach(function (_, i) { if (i in parella) num[i] = ++q; });
      cols.forEach(function (bs, c) {
        bs.forEach(function (b, k) {
          var e = c ? deDreta(k) : (k in parella ? k : undefined), m = b.querySelector(".marca-parella"), tr = triat && triat[0] === c && triat[1] === k;
          b.className = "peca" + (tr ? " triada" : "") + (e !== undefined ? " unida" : "");
          b.setAttribute("aria-pressed", tr ? "true" : "false");
          b.removeAttribute("aria-disabled");
          b.setAttribute("aria-label", b.nom + (e !== undefined ? ". " + posa(T.unides, cols[0][e].nom, cols[1][parella[e]].nom) : ""));
          m.textContent = e !== undefined ? num[e] : "";
          if (fet && e !== undefined) {
            var be = bo[e].indexOf(parella[e]) >= 0;
            b.classList.add(be ? "be" : "mal"); b.setAttribute("aria-disabled", "true");
            m.innerHTML = be ? SIGNE.be : SIGNE.mal; b.setAttribute("aria-label", b.getAttribute("aria-label") + " " + (be ? T.bona : T.mala) + ".");
          }
        });
      });
      p.neteja.hidden = !Object.keys(parella).length; p.comprova.hidden = fet; clau.hidden = !fet;
      if (!fet) p.neteja.textContent = T.neteja;
      dibuixa();
    }
    function cap() {                            // si una paraula no hi cap sencera, una columna sota l'altra
      cos.classList.remove("apilada");
      if (cos.clientWidth && (cos.scrollWidth > cos.clientWidth + 1 || [].some.call(cos.querySelectorAll(".peca"), function (b) { return b.scrollWidth > b.clientWidth + 1; }))) cos.classList.add("apilada");
    }
    function dibuixa() {
      cap();
      var r = cos.getBoundingClientRect();
      fils.textContent = ""; fils.setAttribute("viewBox", "0 0 " + r.width + " " + r.height);
      Object.keys(parella).forEach(function (e) {
        var a = cols[0][e].getBoundingClientRect(), b = cols[1][parella[e]].getBoundingClientRect(), l = document.createElementNS(SVG, "path");
        l.setAttribute("d", "M" + (a.right - r.left) + " " + (a.top + a.height / 2 - r.top) + "L" + (b.left - r.left) + " " + (b.top + b.height / 2 - r.top));
        if (fet && bo[e].indexOf(parella[e]) < 0) l.setAttribute("class", "mal");
        fils.appendChild(l);
      });
    }
    function comprova(e) {
      var k = Object.keys(parella), falten = Math.min(cols[0].length, cols[1].length) - k.length;
      if (falten > 0) { p.estat.textContent = falten === 1 ? T.falta1 : posa(T.falten, falten); return; }
      var be = k.filter(function (x) { return bo[x].indexOf(parella[x]) >= 0; }).length;
      fet = true; triat = null; pinta();
      p.estat.textContent = be === k.length ? T.be : posa(T.part, be, k.length);
      p.neteja.textContent = T.neteja;
      if (be < k.length) {
        var t = boto("boto", T.repeteix, function () {
          k.forEach(function (x) { if (bo[x].indexOf(parella[x]) < 0) delete parella[x]; });
          fet = false; t.remove(); p.estat.textContent = ""; pinta();
          (cols[0].filter(function (_, i) { return !(i in parella); })[0] || cols[0][0]).focus();
        });
        p.insertBefore(t, p.neteja); mou(t, e);
        p.neteja.addEventListener("click", function () { t.remove(); }, { once: true });
      } else mou(p.neteja, e);
    }
    var ajuda = el("p", "ajuda-practica", T.uneix), clau = el("p", "clau-practica");
    clau.innerHTML = "<span>" + SIGNE.be + T.bona + "</span><span>" + SIGNE.mal + T.mala + "</span>"; clau.setAttribute("aria-hidden", "true");
    ajuda.id = "ajuda-p" + id;
    caixa.parentNode.insertBefore(ajuda, caixa); caixa.parentNode.insertBefore(cos, caixa); caixa.parentNode.insertBefore(p, caixa); caixa.parentNode.insertBefore(clau, caixa);
    caixa.hidden = true; pinta();
    if (window.ResizeObserver) new ResizeObserver(dibuixa).observe(cos);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(dibuixa);
  }

  /* ---- ordenar ---- */
  function ordena(caixa) {
    var bo = JSON.parse(caixa.dataset.bo), ul = caixa.querySelector("ul"), fet = false, triades = [];
    var meu = el("ol", "meu-ordre"), pool = el("div", "peces-ordre");
    meu.setAttribute("aria-label", T.teu); pool.setAttribute("role", "group"); pool.setAttribute("aria-label", T.peces);
    var peces = [].map.call(ul.children, function (li, k) {
      var b = boto("peca", "", function (e) { toca(k, e); });
      b.innerHTML = '<span class="que">' + li.innerHTML + "</span>"; b.v = +li.dataset.v; b.nom = pla(b);
      return b;
    });
    var p = peu(comprova, function () { triades = []; fet = false; p.estat.textContent = ""; pinta(); peces[0].focus(); });
    function toca(k, e) {
      if (fet) return;
      var i = triades.indexOf(k);
      if (i >= 0) { triades.splice(i, 1); p.estat.textContent = posa(T.fora, peces[k].nom); } else { triades.push(k); p.estat.textContent = posa(T.lloc, peces[k].nom, triades.length); }
      pinta();
      mou(pool.querySelector("button") || p.comprova, e);
    }
    function pinta() {
      meu.textContent = ""; pool.textContent = "";
      peces.forEach(function (b, k) {
        b.className = "peca"; b.removeAttribute("aria-disabled"); b.querySelectorAll(".signe,.mot").forEach(function (x) { x.remove(); });
        if (triades.indexOf(k) < 0) pool.appendChild(b);
      });
      for (var i = 0; i < bo.length; i++) {
        var li = el("li"), b = peces[triades[i]];
        if (b) {
          li.appendChild(b); b.classList.add("posada");
          if (fet) {
            var be = b.v === bo[i];
            b.classList.add(be ? "be" : "mal"); b.setAttribute("aria-disabled", "true");
            b.insertAdjacentHTML("beforeend", '<span class="mot"> ' + (be ? T.bona : T.mala) + "</span>" + (be ? SIGNE.be : SIGNE.mal));
          }
        } else li.className = "buit-ordre";
        meu.appendChild(li);
      }
      pool.hidden = !pool.children.length; p.neteja.hidden = !triades.length; p.comprova.hidden = fet;
    }
    function comprova(e) {
      var falten = bo.length - triades.length;
      if (falten > 0) { p.estat.textContent = falten === 1 ? T.falta1 : posa(T.falten, falten); return; }
      var be = triades.filter(function (k, i) { return peces[k].v === bo[i]; }).length;
      fet = true; pinta();
      p.estat.textContent = be === bo.length ? T.be : posa(T.partord, be, bo.length);
      p.neteja.textContent = be === bo.length ? T.neteja : T.repeteixo;
      mou(p.neteja, e);
    }
    caixa.insertBefore(el("p", "ajuda-practica", T.ordena), ul);
    caixa.appendChild(meu); caixa.appendChild(pool); caixa.appendChild(p);
    ul.remove(); caixa.hidden = false;
    if ("amaga" in caixa.dataset) caixa.closest(".q").querySelector(".apartats").hidden = true;
    pinta();
  }
  document.querySelectorAll(".relaciona[data-bo]").forEach(uneix);
  document.querySelectorAll(".ordena[data-bo]").forEach(ordena);
})();
