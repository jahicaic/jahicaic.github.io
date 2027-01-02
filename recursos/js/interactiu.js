/* Exercicis i exàmens que es fan i es corregeixen a la pantalla. Les dades les posa interactiu.py (data-i) i les corregeix comprova.js.
   Sense JavaScript, i en paper, es veu el de sempre. No es desa ni s'envia res. */
(function () {
  "use strict";
  var C = window.JHC_COMPROVA, SVG = "http://www.w3.org/2000/svg", num = 0, es = false;
  var SIG = { be: "M4 13l5 5L20 6", mal: "M5 5l14 14M19 5L5 19" };
  function signe(q) { return '<svg class="signe" viewBox="0 0 24 24" aria-hidden="true"><path d="' + SIG[q] + '"/></svg>'; }

  var T = {
    comprova: ["Comprova", "Comprueba"], corregeix: ["Corregeix l'examen", "Corrige el examen"], neteja: ["Torna a començar", "Vuelve a empezar"],
    repeteix: ["Torna a provar les que no", "Vuelve a probar las que no"], com: ["Com es fa", "Cómo se hace"], exemple: ["Exemple resolt", "Ejemplo resuelto"],
    be: ["Ja hi caic! Tot bé.", "¡Ya caigo! Todo bien."], part: ["# de @ bé.", "# de @ bien."], bona: ["bé", "bien"], mala: ["encara no", "todavía no"],
    falta1: ["Te'n falta 1. Si no la saps, torna a tocar el botó.", "Te falta 1. Si no la sabes, vuelve a tocar el botón."],
    falten: ["Te'n falten #. Si no les saps, torna a tocar el botó.", "Te faltan #. Si no las sabes, vuelve a tocar el botón."],
    poc0: ["Mira-les amb calma i torna-hi.", "Míralas con calma y vuelve a intentarlo."], cap: ["Encara no has contestat res.", "Todavía no has contestado nada."],
    comenca: ["Encara no has contestat res. Comença per aquesta pregunta.", "Todavía no has contestado nada. Empieza por esta pregunta."],
    simplifica: ["Val el mateix, però es pot fer més curta.", "Vale lo mismo, pero se puede hacer más corta."], decimals: ["Mira quants decimals demana.", "Mira cuántos decimales pide."],
    accent: ["Ja gairebé ho tens. Mira l'accent.", "Ya casi lo tienes. Mira el acento."], dieresi: ["Ja gairebé ho tens. Mira la dièresi.", "Ya casi lo tienes. Mira la diéresis."],
    signes: ["Ja gairebé ho tens. Mira els signes.", "Ya casi lo tienes. Mira los signos."],
    operacio: ["El resultat és bo. Mira com demana que ho escriguis.", "El resultado está bien. Mira cómo pide que lo escribas."],
    casella: ["casella", "casilla"], de: ["de", "de"], dalt: ["a dalt", "arriba"], baix: ["a baix", "abajo"], base: ["base", "base"], exponent: ["exponent", "exponente"], hora: ["hora", "hora"], minuts: ["minuts", "minutos"],
    signe: ["Canvia el signe", "Cambia el signo"], tria: ["Tria…", "Elige…"], altra: ["Afegeix una casella", "Añade una casilla"], parentesi: ["Posa el parèntesi", "Pon el paréntesis"],
    ordre: ["Les pots escriure en l'ordre que vulguis.", "Puedes escribirlas en el orden que quieras."],
    explica: ["Explica-ho també en un paper. Després ho compares amb la solució.", "Explícalo también en un papel. Después lo comparas con la solución."],
    obert: ["Contesta-la en un paper. Després la compares tu.", "Contéstala en un papel. Después la comparas tú."],
    veure: ["Veure la resposta", "Ver la respuesta"], hadedir: ["La teva resposta ha de dir això, amb les teves paraules:", "Tu respuesta tiene que decir esto, con tus palabras:"],
    mesduna: ["N'hi ha més d'una de bona. Aquí en tens una:", "Hay más de una buena. Aquí tienes una:"],
    uneix: ["Toca una casella i després la seva parella.", "Toca una casilla y después su pareja."], solta: ["Separades.", "Separadas."], unides: ["Unides: # amb @.", "Unidas: # con @."],
    triada: ["Triada: #. Ara, la seva parella.", "Elegida: #. Ahora, su pareja."], lloc: ["# al lloc @.", "# en el lugar @."], fora: ["# torna a baix.", "# vuelve abajo."],
    teu: ["El teu ordre", "Tu orden"], peces: ["Per col·locar", "Por colocar"],
    repas: ["El teu repàs", "Tu repaso"], mira: ["Mira el repàs", "Mira el repaso"], fets: ["Has fet # de @ exercicis.", "Has hecho # de @ ejercicios."],
    dolentes: ["Les que et falta repassar (#)", "Las que te falta repasar (#)"], bones: ["Les que ja et surten (#)", "Las que ya te salen (#)"], obertes: ["Les que compares tu (#)", "Las que comparas tú (#)"],
    has: ["La teva resposta", "Tu respuesta"], labona: ["La bona", "La buena"], perque: ["Per què", "Por qué"], sense: ["Sense contestar", "Sin contestar"],
    torna: ["Ves a la pregunta", "Ve a la pregunta"], pregunta: ["Pregunta", "Pregunta"], exercici: ["Exercici", "Ejercicio"],
    volta: ["Primera volta feta", "Primera vuelta hecha"], saps: ["Ja te'n surten # de @", "Ya te salen # de @"], totes: ["Ja hi caic! T'han sortit totes", "¡Ya caigo! Te han salido todas"], poc: ["Les altres, mira-les amb calma i torna-hi.", "Las demás, míralas con calma y vuelve a intentarlo."]
  };
  function t(k, a, b) { return T[k][es ? 1 : 0].replace("#", a).replace("@", b); }

  /* Com es fa cada tipus, amb un exemple ja resolt */
  function c(x, y) { return '<b class="mostra-cas' + (y ? " " + y : "") + '">' + x + "</b>"; }
  function fr(a, b) { return '<span class="frac"><span>' + a + '</span><span class="barra">/</span><span>' + b + "</span></span>"; }
  var COM = {
    n: ["Escriu el nombre. Tant és coma com punt.", "Escribe el número. Da igual coma que punto.", function () { return "5 : 2 = " + c("2,5"); }],
    neg: ["Si el nombre és negatiu, toca ±.", "Si el número es negativo, toca ±.", function () { return "2 − 5 = " + c("−3"); }],
    f: ["Escriu el nombre de dalt i el de baix.", "Escribe el número de arriba y el de abajo.", function () { return (es ? "La mitad" : "La meitat") + " = " + fr(c("1"), c("2")); }],
    p: ["Escriu la base i, més amunt, l'exponent.", "Escribe la base y, más arriba, el exponente.", function () { return "5 · 5 · 5 = " + c("5") + "<sup>" + c("3") + "</sup>"; }],
    e: ["Escriu l'operació. Les tecles de sota t'ajuden.", "Escribe la operación. Las teclas de abajo te ayudan.", function () { return (es ? "Tres cajas de 4, más 1" : "Tres capses de 4, més 1") + ": " + c("3 · 4 + 1"); }],
    x: ["Escriu-ho amb la lletra. Les tecles de sota t'ajuden.", "Escríbelo con la letra. Las teclas de abajo te ayudan.", function () { return (es ? "El doble de un número" : "El doble d'un nombre") + ": " + c("2x"); }],
    h: ["Escriu l'hora i, després, els minuts.", "Escribe la hora y, después, los minutos.", function () { return (es ? "Las ocho y media" : "Dos quarts de nou") + ": " + c("8") + " : " + c("30"); }],
    t: ["Obre la llista i tria una paraula.", "Abre la lista y elige una palabra.", function () { return es ? "El 4 es un número " + c("par ▾") + "." : "El 4 és un nombre " + c("parell ▾") + "."; }],
    w: ["Escriu-ho. Els accents i les majúscules no compten.", "Escríbelo. Los acentos y las mayúsculas no cuentan.", function () { return es ? "Lo contrario de par: " + c("impar") : "El contrari de parell: " + c("senar"); }],
    W: ["Escriu-ho. Els accents i els signes compten. Les majúscules, no.", "Escríbelo. Los acentos y los signos cuentan. Las mayúsculas, no.", function () { return es ? "El plural de canción: " + c("canciones") : "El femení d'avi: " + c("àvia"); }],
    l: ["Un nombre a cada casella. L'ordre és igual.", "Un número en cada casilla. El orden da igual.", function () { return (es ? "Divisores de 5: " : "Divisors de 5: ") + c("1") + " " + c("5"); }],
    q: ["Toca el primer nombre del parèntesi i després l'últim.", "Toca el primer número del paréntesis y después el último.", function () { return "2 + 3 · 4 = 20 → (" + c("2", "on") + " + " + c("3", "on") + ") · 4"; }],
    c: ["Escriu primer la x i després la y.", "Escribe primero la x y después la y.", function () { return (es ? "3 a la derecha y 2 arriba" : "3 a la dreta i 2 amunt") + ": ( " + c("3") + " , " + c("2") + " )"; }],
    tria: ["Toca la bona. Per canviar, toca'n una altra.", "Toca la buena. Para cambiar, toca otra.", function () { return "2 + 2 = &nbsp;" + c("3") + " " + c("4", "on") + " " + c("5"); }],
    multi: ["Toca totes les que siguin bones. Si en toques una altra vegada, la treus.", "Toca todas las que sean buenas. Si vuelves a tocar una, la quitas.", function () { return (es ? "Números pares: " : "Nombres parells: ") + c("2", "on") + " " + c("3") + " " + c("4", "on"); }],
    svg: ["També pots tocar la lletra al dibuix.", "También puedes tocar la letra en el dibujo."],
    uneix: ["Toca una casella i després la seva parella. Surt una línia i el mateix número.", "Toca una casilla y después su pareja. Sale una línea y el mismo número.", function () { return c("2 + 2 <i>1</i>") + '<span class="ratlla-mostra"></span>' + c("<i>1</i> 4"); }],
    ordena: ["Toca-les en l'ordre bo. Si t'equivoques, torna-la a tocar i surt.", "Tócalas en el orden correcto. Si te equivocas, vuelve a tocarla y sale.", function () { return (es ? "De pequeño a grande: " : "De petit a gran: ") + c("1") + " " + c("2") + " " + c("3"); }]
  };
  function comEsFa(claus, obert, ex) {
    var d = el("details", "com-es-fa ii");
    d.open = obert;
    if (ex) {                                   // l'exemple de la mateixa pregunta (exemples-<matèria>.txt)
      d.innerHTML = "<summary>" + t("com") + "</summary><ul>" + claus.map(function (k) { return "<li>" + COM[k][es ? 1 : 0] + "</li>"; }).join("") + '</ul><p class="ex-i"><small>' + t("exemple") + "</small> <span>" + ex + "</span></p>";
      return d;
    }
    d.innerHTML = "<summary>" + t("com") + "</summary><ul>" + claus.map(function (k) { var x = COM[k]; return "<li><span>" + x[es ? 1 : 0] + "</span>" + (x[2] ? '<span class="ex-i"><small>' + t("exemple") + "</small> <span>" + x[2]() + "</span></span>" : "") + "</li>"; }).join("") + "</ul>";
    return d;
  }

  function el(nom, classe, text) { var e = document.createElement(nom); if (classe) e.className = classe; if (text) e.textContent = text; return e; }
  function boto(classe, text, fes) { var b = el("button", classe, text); b.type = "button"; if (fes) b.addEventListener("click", fes); return b; }
  function esc(s) { var d = el("i"); d.textContent = s; return d.innerHTML; }
  var DALT = "⁰¹²³⁴⁵⁶⁷⁸⁹", BAIX = "₀₁₂₃₄₅₆₇₈₉";
  function pla(h) {
    var d = el("div"); d.innerHTML = h;
    d.querySelectorAll("sup,sub").forEach(function (s) { s.textContent = s.textContent.replace(/\d/g, function (x) { return (s.tagName === "SUP" ? DALT : BAIX)[x]; }); });
    return d.textContent.trim().replace(/\s+/g, " ");
  }
  function mou(b, e) { if (b && e && e.detail === 0) b.focus(); }      // només amb el teclat: amb el dit no s'ha de moure res
  function amaga(e) { if (e) e.classList.add("orig-i"); }

  /* ---------- caselles ---------- */
  function camp(classe, nom, mode) {
    var i = el("input", "camp " + (classe || ""));
    i.type = "text"; i.autocomplete = "off"; i.spellcheck = false; i.setAttribute("autocapitalize", "off"); i.setAttribute("inputmode", mode || "decimal"); i.setAttribute("aria-label", nom);
    return i;
  }
  function mesMenys(i) {
    var b = boto("signe-i", "±", function () { i.value = /^\s*[-−]/.test(i.value) ? i.value.replace(/^\s*[-−]\s*/, "") : "−" + i.value; i.dispatchEvent(new Event("input", { bubbles: true })); i.focus(); });
    b.setAttribute("aria-label", t("signe") + ": " + i.getAttribute("aria-label"));
    return b;
  }
  /* Cada casella: node, llegeix(), posa(valor), bloqueja(si), diu(valor) */
  function casella(b, nom, llarga, q) {
    var n = el("span", "cas cas-" + b.k), xs = [], x = { b: b, node: n };
    function afegeix(cl, nm, mode) { var i = camp(cl, nm, mode); xs.push(i); n.appendChild(i); if (b.m && b.k !== "m") n.appendChild(mesMenys(i)); return i; }
    function text(s) { n.appendChild(el("span", "sep", s)); }
    x.llegeix = function () { return xs[0].value; };
    x.posa = function (v) { xs.forEach(function (i, k) { i.value = v == null ? "" : xs.length > 1 ? v[k] : v; }); };
    x.bloqueja = function (si) { n.querySelectorAll("input").forEach(function (i) { i.readOnly = si; }); n.querySelectorAll("button,select").forEach(function (i) { i.disabled = si; }); };
    x.diu = function (v) { return esc(C.net(v).replace(/^-/, "−")); };
    var parell = function () { return xs.map(function (i) { return i.value; }); };
    if (b.k === "t") {
      var s = el("select", "camp");
      s.setAttribute("aria-label", nom);
      s.appendChild(new Option(t("tria"), ""));
      b.o.forEach(function (o, i) { s.appendChild(new Option(pla(o), i)); });
      n.appendChild(s);
      x.llegeix = function () { return s.value === "" ? null : +s.value; };
      x.posa = function (v) { s.value = v == null ? "" : v; };
      x.diu = function (v) { return b.o[v]; };
    } else if (b.k === "f" || b.k === "m" && b.f) {
      n.classList.add("cas-frac"); afegeix("curt", nom + ", " + t("dalt"), "numeric"); n.appendChild(el("span", "barra-i")); afegeix("curt", nom + ", " + t("baix"), "numeric");
      x.llegeix = parell; x.diu = function (v) { return C.net(v[1]) ? fr(esc(v[0]), esc(v[1])) : esc(v[0]); };
    } else if (b.k === "p") {
      afegeix("curt", nom + ", " + t("base")); afegeix("expo", nom + ", " + t("exponent"), "numeric");
      x.llegeix = parell; x.diu = function (v) { return esc(v[0]) + (C.net(v[1]) ? "<sup>" + esc(v[1]) + "</sup>" : ""); };
    } else if (b.k === "h") {
      afegeix("curt", nom + ", " + t("hora"), "numeric"); text(":"); afegeix("curt", nom + ", " + t("minuts"), "numeric");
      x.llegeix = parell; x.diu = function (v) { v = C.hora(v); return esc(v[0]) + ":" + esc(v[1]); };
    } else if (b.k === "c") {
      text("("); afegeix("curt", nom + ", x"); text(","); afegeix("curt", nom + ", y"); text(")");
      x.llegeix = parell; x.diu = function (v) { return "(" + esc(v[0]) + ", " + esc(v[1]) + ")"; };
    } else if (b.k === "l") {
      var mes = boto("mes-i", "+", function (e) { una(); xs[xs.length - 1].focus(); });
      mes.setAttribute("aria-label", t("altra")); mes.title = t("altra");
      var una = function () { var i = camp("curt", nom + ", " + (xs.length + 1)); xs.push(i); n.insertBefore(i, mes); };
      n.appendChild(mes); una(); una(); una();
      x.llegeix = function () { return parell(); };
      x.posa = function (v) { v = v || []; while (xs.length > 3 && xs.length > v.length) xs.pop().remove(); while (xs.length < v.length) una(); xs.forEach(function (i, k) { i.value = v[k] || ""; }); };
      x.diu = function (v) { return v.filter(C.net).map(esc).join(", "); };
      x.pintaLlista = function (v) { var r = C.llista(b, v); xs.forEach(function (i, k) { i.classList.toggle("no", r[k] === 0); }); };
    } else if (b.k === "q") {
      var v = null, nums = [];
      n.setAttribute("role", "group"); n.setAttribute("aria-label", t("parentesi"));
      var pintaP = function () {
        n.querySelectorAll(".par").forEach(function (p) { p.remove(); });
        nums.forEach(function (bt, k) {
          var on = v && (k === v[0] || k === v[1]);
          bt.setAttribute("aria-pressed", on ? "true" : "false");
          if (v && v[1] != null && k === v[0]) n.insertBefore(el("b", "par", "("), bt);
          if (v && k === v[1]) n.insertBefore(el("b", "par", ")"), bt.nextSibling);
        });
      };
      C.trossos(b.v).filter(function (y) { return y !== "(" && y !== ")"; }).forEach(function (y) {
        if (!/\d/.test(y)) return text(y);
        var k = nums.length, bt = boto("num-i", y, function () {
          if (!v || v[1] != null) v = [k, null]; else if (v[0] === k) v = null; else v = [Math.min(v[0], k), Math.max(v[0], k)];
          pintaP(); q.canvia();
        });
        nums.push(bt); n.appendChild(bt);
      });
      x.llegeix = function () { return v && v[1] != null ? v : null; };
      x.posa = function (y) { v = y || null; pintaP(); };
      x.diu = function (y) { return esc(C.ambParentesis(b.v, y)); };
      pintaP();
    } else if (b.k === "e") {
      var i = afegeix("llarg", nom, "text");
      i.addEventListener("focus", function () { q.tecles(i, (/[a-z]/.exec(b.v) || [""])[0]); });
      x.diu = function (y) { return esc(y).replace(/\^(\d+)/g, "<sup>$1</sup>"); };
    } else afegeix(b.k === "w" ? "mig" : llarga ? "mig" : "", nom, b.k === "w" ? "text" : "decimal");
    x.pinta = function (r) {
      x.neta();
      n.classList.add(r === 1 ? "be" : "mal");
      n.insertAdjacentHTML("beforeend", '<span class="senyal">' + signe(r === 1 ? "be" : "mal") + '<span class="sr">' + t(r === 1 ? "bona" : "mala") + "</span></span>");
      if (x.pintaLlista) x.pintaLlista(x.llegeix());
    };
    x.neta = function () { n.classList.remove("be", "mal"); n.querySelectorAll(".senyal").forEach(function (s) { s.remove(); }); n.querySelectorAll(".no").forEach(function (s) { s.classList.remove("no"); }); };
    return x;
  }
  var MISSATGE = { s: "simplifica", d: "decimals", o: "operacio", a: "accent", u: "dieresi", g: "signes" };

  /* Omple un text amb forats (caràcters privats) amb el que digui f(i) */
  function omple(h, f) { return h.replace(/[\uE000-\uF8FF]/g, function (x) { return f(x.charCodeAt(0) - 0xE000); }); }

  function buits(d, ap, q, lletra) {
    var w = { d: d }, cos, p = ap.querySelector(":scope>.text"), nom = (lletra ? lletra + " " : "") + t("casella") + " ";
    var llarga = d.b.some(function (b) { return b.k === "n" && b.v.some(function (v) { return v.length > 7; }); });
    var cs = d.b.map(function (b, i) { return casella(b, nom + (d.b.length > 1 ? (i + 1) + " " + t("de") + " " + d.b.length : "").trim(), llarga, q); });
    if (d.t === "taula") {
      var or = ap.querySelector(".taula"), k = 0;
      cos = or.cloneNode(true); cos.classList.add("ii", "taula-i");
      cos.querySelectorAll("td.buida").forEach(function (td) { td.classList.remove("buida"); td.innerHTML = omple(d.c[k++], function (i) { return '<i data-c="' + i + '"></i>'; }); });
      amaga(or); or.parentNode.insertBefore(cos, or);
    } else {
      cos = el("p", "buits-i ii");
      cos.innerHTML = (d.x && lletra ? "<b>" + lletra + "</b> " : "") + omple(d.h, function (i) { return '<i data-c="' + i + '"></i>'; });
      if (d.x && p) { amaga(p); p.parentNode.insertBefore(cos, p); } else q.cua(ap, cos);
      // una sola casella al costat d'un text curt: a la mateixa ratlla no cal res més
    }
    cs.forEach(function (x, i) { var f = cos.querySelector('[data-c="' + i + '"]'); f.parentNode.replaceChild(x.node, f); });
    var nota = el("p", "nota-i ii");
    nota.textContent = d.b.some(function (b) { return b.g; }) ? t("ordre") : ""; nota.hidden = !nota.textContent;
    cos.parentNode.insertBefore(nota, cos.nextSibling);
    w.avis = el("p", "avis-i ii"); w.avis.hidden = true; nota.parentNode.insertBefore(w.avis, nota.nextSibling);
    w.valor = function () { return cs.map(function (x) { return x.llegeix(); }); };
    w.falten = function () { var v = w.valor(); return d.b.filter(function (b, i) { return C.buida(b, v[i]); }).length; };
    w.total = d.b.length;
    w.pinta = function (r) {
      var v = w.valor(), m = "";
      cs.forEach(function (x, i) { x.bloqueja(true); if (!C.buida(x.b, v[i])) x.pinta(r.parts[i]); m = m || MISSATGE[r.parts[i]]; });
      w.avis.textContent = m ? t(m) : ""; w.avis.hidden = !m;
    };
    w.solta = function (r) { cs.forEach(function (x, i) { if (r && r.parts[i] === 1) return; x.bloqueja(false); x.neta(); x.posa(null); }); w.avis.hidden = true; };
    w.primer = function () { return [].filter.call(cos.querySelectorAll("input,select,button"), function (x) { return !x.disabled && !x.readOnly; })[0]; };
    w.diu = function (v) {
      var f = function (i) { return C.buida(d.b[i], v[i]) ? "<u>……</u>" : '<b class="seu">' + cs[i].diu(v[i]) + "</b>"; };
      return d.t === "taula" ? d.c.map(function (h) { return omple(h, f); }).join(" · ") : omple(d.h, f);
    };
    w.posa = function (v) { cs.forEach(function (x, i) { x.posa(v[i]); }); };
    w.claus = [];
    d.b.forEach(function (b) { var k = b.k === "r" || b.k === "m" && !b.f ? "n" : b.k === "m" ? "f" : b.k === "e" && /[a-z]/.test(b.v) ? "x" : b.a ? "W" : b.k; w.claus.push(k); if (b.m && b.k !== "m") w.claus.push("neg"); });
    return w;
  }

  function tria(d, ap, q, lletra) {
    var w = { d: d, total: 1, claus: [d.v.length > 1 ? "multi" : "tria"] }, sel = [], fet = false, multi = d.v.length > 1;
    var curt = d.o.every(function (o) { return pla(o).length < 22; }), cos = el("div", "tria-i ii" + (curt ? " juntes" : ""));
    cos.setAttribute("role", "group"); cos.setAttribute("aria-label", (lletra ? lletra + " " : "") + COM[w.claus[0]][es ? 1 : 0]);
    var bs = d.o.map(function (o, k) {
      var b = boto("peca", "", function () { toca(k); });
      b.innerHTML = '<span class="que">' + o + "</span>";
      cos.appendChild(b); return b;
    });
    amaga(ap.querySelector(":scope>.caselles")); q.cua(ap, cos);
    function toca(k) {
      if (fet) return;
      var i = sel.indexOf(k);
      if (i >= 0) sel.splice(i, 1); else if (multi) sel.push(k); else sel = [k];
      pinta(); q.canvia();
    }
    function pinta() {
      bs.forEach(function (b, k) {
        var on = sel.indexOf(k) >= 0;
        b.className = "peca" + (on ? " triada" : ""); b.setAttribute("aria-pressed", on ? "true" : "false"); b.removeAttribute("aria-disabled");
        b.querySelectorAll(".senyal").forEach(function (s) { s.remove(); });
        if (fet) {
          b.setAttribute("aria-disabled", "true");
          if (on) { var be = d.v.indexOf(k) >= 0; b.classList.remove("triada"); b.classList.add(be ? "be" : "mal"); b.insertAdjacentHTML("beforeend", '<span class="senyal">' + signe(be ? "be" : "mal") + '<span class="sr"> ' + t(be ? "bona" : "mala") + "</span></span>"); }
        } else if (on) b.insertAdjacentHTML("beforeend", '<span class="senyal punt" aria-hidden="true"></span>');
        if (w.anells) w.anells[k].setAttribute("class", "anell" + (on ? " triada" : "") + (fet && on ? (d.v.indexOf(k) >= 0 ? " be" : " mal") : ""));
      });
    }
    w.toca = toca; w.opcions = d.o;
    w.valor = function () { return sel.slice(); };
    w.falten = function () { return sel.length ? 0 : 1; };
    w.pinta = function () { fet = true; pinta(); };
    w.solta = function (r) { if (r && r.be) return; fet = false; sel = multi && r ? sel.filter(function (k) { return d.v.indexOf(k) >= 0; }) : []; pinta(); };
    w.primer = function () { return bs[0]; };
    w.diu = function (v) { return v.map(function (k) { return '<b class="seu">' + d.o[k] + "</b>"; }).join(" · "); };
    w.posa = function (v) { sel = v.slice(); pinta(); };
    pinta();
    return w;
  }
  /* Si les opcions són lletres que surten al dibuix, també es poden tocar allà */
  function dibuix(art, ws) {
    var xs = ws.filter(function (w) { return w.d && w.d.t === "tria" && w.opcions.every(function (o) { return /^[A-Z]$/.test(o); }); }), s = art.querySelector(":scope>.dibuix svg");
    if (xs.length !== 1 || !s) return false;
    var w = xs[0], ts = w.opcions.map(function (o) { var r = [].filter.call(s.querySelectorAll("text"), function (x) { return x.textContent.trim() === o; }); return r.length === 1 ? r[0] : null; });
    if (ts.some(function (x) { return !x; })) return false;
    try {
      w.anells = ts.map(function (x, k) {
        var b = x.getBBox(), g = document.createElementNS(SVG, "circle");
        if (!b.width) throw 0;
        g.setAttribute("cx", b.x + b.width / 2); g.setAttribute("cy", b.y + b.height / 2); g.setAttribute("r", Math.max(b.height * .78, 13)); g.setAttribute("class", "anell");
        g.addEventListener("click", function () { w.toca(k); });
        x.parentNode.appendChild(g); return g;
      });
    } catch (e) { delete w.anells; return false; }
    w.solta();
    return true;
  }

  function uneix(d, ap, q) {
    var caixa = ap.querySelector(".relaciona"), uls = caixa.querySelectorAll("ul"), w = { d: d, claus: ["uneix"] };
    var cos = el("div", "uneix ii"), fils = document.createElementNS(SVG, "svg"), cols = [[], []], par = [], tri = null, fet = false;
    caixa.removeAttribute("data-bo"); amaga(caixa); caixa.parentNode.insertBefore(cos, caixa);
    fils.setAttribute("class", "fils-uneix"); fils.setAttribute("aria-hidden", "true"); cos.appendChild(fils);
    [0, 1].forEach(function (k) {
      var ul = el("ul");
      [].forEach.call(uls[k].children, function (li, i) {
        var nou = el("li"), b = boto("peca", "", function (e) { toca(k, i, e); });
        nou.style.gridColumn = k ? 3 : 1; nou.style.gridRow = i + 1;
        b.innerHTML = '<span class="que">' + li.querySelector("span").innerHTML + '</span><b class="marca-parella" aria-hidden="true"></b>';
        b.nom = pla(b.querySelector(".que").innerHTML);
        b.addEventListener("keydown", function (e) {
          var v = { ArrowDown: [k, i + 1], ArrowUp: [k, i - 1], ArrowLeft: [0, i], ArrowRight: [1, i] }[e.key];
          if (e.key === "Escape") { tri = null; pinta(); }
          if (v) { e.preventDefault(); var x = cols[v[0]][Math.max(0, Math.min(v[1], cols[v[0]].length - 1))]; if (x) x.focus(); }
        });
        cols[k].push(b); nou.appendChild(b); ul.appendChild(nou);
      });
      cos.appendChild(ul);
    });
    w.total = Math.min(cols[0].length, cols[1].length);
    function buida() { par = cols[0].map(function () { return null; }); }
    function toca(k, i, e) {
      if (fet) return;
      var ja = k ? par.indexOf(i) : par[i] == null ? -1 : i;
      if (tri && tri[0] !== k) {
        var a = k ? tri[1] : i, b = k ? i : tri[1], era = par.indexOf(b);
        if (era >= 0) par[era] = null;
        par[a] = b; tri = null; pinta(); q.canvia(t("unides", cols[0][a].nom, cols[1][b].nom));
        return mou(cols[0][par.indexOf(null)], e);
      }
      if (tri && tri[1] === i) { tri = null; pinta(); return q.canvia(); }
      if (ja >= 0) par[ja] = null;
      tri = [k, i]; pinta(); q.canvia(ja >= 0 ? t("solta") : t("triada", cols[k][i].nom));
      mou(cols[1 - k].filter(function (_, j) { return k ? par[j] == null : par.indexOf(j) < 0; })[0], e);
    }
    function pinta() {
      var nums = {}, n = 0;
      par.forEach(function (b, a) { if (b != null) nums[a] = ++n; });
      cols.forEach(function (bs, k) {
        bs.forEach(function (b, i) {
          var a = k ? par.indexOf(i) : par[i] == null ? -1 : i, m = b.querySelector(".marca-parella"), tr = tri && tri[0] === k && tri[1] === i;
          b.className = "peca" + (tr ? " triada" : "") + (a >= 0 ? " unida" : ""); b.setAttribute("aria-pressed", tr ? "true" : "false"); b.removeAttribute("aria-disabled");
          b.setAttribute("aria-label", b.nom + (a >= 0 ? ". " + t("unides", cols[0][a].nom, cols[1][par[a]].nom) : ""));
          m.textContent = a >= 0 ? nums[a] : "";
          if (fet) b.setAttribute("aria-disabled", "true");
          if (fet && a >= 0) {
            var be = d.v[a].indexOf(par[a]) >= 0;
            b.classList.add(be ? "be" : "mal"); m.innerHTML = signe(be ? "be" : "mal"); b.setAttribute("aria-label", b.getAttribute("aria-label") + " " + t(be ? "bona" : "mala") + ".");
          }
        });
      });
      fila();
    }
    function cap() {                            // si una paraula no hi cap sencera, una columna sota l'altra
      cos.classList.remove("apilada");
      if (cos.clientWidth && (cos.scrollWidth > cos.clientWidth + 1 || [].some.call(cos.querySelectorAll(".peca"), function (b) { return b.scrollWidth > b.clientWidth + 1; }))) cos.classList.add("apilada");
    }
    function fila() {
      cap();
      var r = cos.getBoundingClientRect();
      if (!r.width) return;
      fils.textContent = ""; fils.setAttribute("viewBox", "0 0 " + r.width + " " + r.height);
      par.forEach(function (k, e) {
        if (k == null) return;
        var a = cols[0][e].getBoundingClientRect(), b = cols[1][k].getBoundingClientRect(), l = document.createElementNS(SVG, "path");
        l.setAttribute("d", "M" + (a.right - r.left) + " " + (a.top + a.height / 2 - r.top) + "L" + (b.left - r.left) + " " + (b.top + b.height / 2 - r.top));
        if (fet && d.v[e].indexOf(k) < 0) l.setAttribute("class", "mal");
        fils.appendChild(l);
      });
    }
    w.valor = function () { return par.slice(); };
    w.falten = function () { return w.total - par.filter(function (x) { return x != null; }).length; };
    w.pinta = function () { fet = true; tri = null; pinta(); };
    w.solta = function (r) { fet = false; if (r) par = par.map(function (b, a) { return r.parts[a] ? b : null; }); else buida(); pinta(); };
    w.primer = function () { return cols[0][Math.max(0, par.indexOf(null))]; };
    w.diu = function (v) { return v.map(function (b, a) { return b == null ? "" : cols[0][a].querySelector(".que").innerHTML + ' → <b class="seu">' + cols[1][b].querySelector(".que").innerHTML + "</b>"; }).filter(Boolean).join("<br>"); };
    w.posa = function (v) { par = v.slice(); pinta(); };
    buida(); pinta();
    if (window.ResizeObserver) new ResizeObserver(fila).observe(cos);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fila);
    return w;
  }

  function ordena(d, ap, q, art) {
    var w = { d: d, total: d.v.length, claus: ["ordena"] }, tr = [], fet = false, cos = el("div", "ordena-i ii"), meu = el("ol", "meu-ordre"), pool = el("div", "peces-ordre");
    meu.setAttribute("aria-label", t("teu")); pool.setAttribute("role", "group"); pool.setAttribute("aria-label", t("peces"));
    cos.appendChild(meu); cos.appendChild(pool);
    art.querySelectorAll(".ordena").forEach(function (o) { o.removeAttribute("data-bo"); });
    if (d.q) { var aps = art.querySelector(".apartats"); amaga(aps); aps.parentNode.insertBefore(cos, aps); } else q.cua(ap, cos);
    var peces = d.o.map(function (o, k) {
      var b = boto("peca", "", function (e) {
        if (fet) return;
        var i = tr.indexOf(k);
        if (i >= 0) tr.splice(i, 1); else tr.push(k);
        pinta(); q.canvia(i >= 0 ? t("fora", b.nom) : t("lloc", b.nom, tr.length));
        mou(pool.querySelector("button"), e);
      });
      b.innerHTML = '<span class="que">' + o + "</span>"; b.nom = pla(o); return b;
    });
    function pinta() {
      meu.textContent = ""; pool.textContent = "";
      peces.forEach(function (b, k) { b.className = "peca"; b.removeAttribute("aria-disabled"); b.querySelectorAll(".signe,.sr").forEach(function (x) { x.remove(); }); if (tr.indexOf(k) < 0) pool.appendChild(b); });
      for (var i = 0; i < d.v.length; i++) {
        var li = el("li"), b = peces[tr[i]];
        if (b) {
          li.appendChild(b); b.classList.add("posada");
          if (fet) { var be = d.o[tr[i]] === d.o[d.v[i]]; b.classList.add(be ? "be" : "mal"); b.setAttribute("aria-disabled", "true"); b.insertAdjacentHTML("beforeend", '<span class="sr"> ' + t(be ? "bona" : "mala") + "</span>" + signe(be ? "be" : "mal")); }
        } else li.className = "buit-ordre";
        meu.appendChild(li);
      }
      pool.hidden = !pool.children.length;
    }
    w.valor = function () { return tr.slice(); };
    w.falten = function () { return d.v.length - tr.length; };
    w.pinta = function () { fet = true; pinta(); };
    w.solta = function () { fet = false; tr = []; pinta(); };                 // si se'n treu una, les altres es mouen: es torna a fer sencer
    w.primer = function () { return pool.querySelector("button"); };
    var llista = function (v) { return v.map(function (k, i) { return (i + 1) + ". " + d.o[k]; }).join("<br>"); };
    w.diu = function (v) { return '<span class="seu">' + llista(v) + "</span>"; };
    if (d.q) w.bona = llista(d.v);
    w.posa = function (v) { tr = v.slice(); pinta(); };
    pinta();
    return w;
  }

  function obert(ap, q, sol, d) {
    var cos = el("div", "obert-i ii"), de = el("details", "mostra"), mes = d && /més d'una|moltes/.test(d.r);
    cos.appendChild(el("p", "nota-i", t("obert")));
    de.innerHTML = "<summary>" + t("veure") + '</summary><p class="que-diu">' + t(mes ? "mesduna" : "hadedir") + "</p>";
    if (sol) de.appendChild(sol.cloneNode(true));
    cos.appendChild(de);
    amaga(ap.querySelector(":scope>.caselles")); q.cua(ap, cos);
  }

  /* ---------- una pregunta ---------- */
  function Pregunta(art, sols, examen, vistos, avisa) {
    var q = { art: art, ws: [], res: null }, aps = [].slice.call(art.querySelectorAll(".apartats>.apartat")), tec = null, avisat = false;
    var mostra = [].filter.call(art.querySelectorAll("details.mostra"), function () { return true; });
    var peu = el("div", "peu-practica ii"), estat = el("p", "estat-practica");
    q.cua = function (ap, n) { var m = ap.querySelector(":scope>.mostra"); ap.insertBefore(n, m); };
    q.canvia = function (x) { avisat = false; estat.textContent = x || ""; if (!examen) neteja.hidden = !q.ws.some(function (w) { return w.falten() < w.total; }); avisa(q, "canvi"); };
    q.tecles = function (i, lletra) {
      if (!tec) { tec = el("div", "tecles-i ii"); }
      if (tec.camp === i) return;
      tec.camp = i; tec.textContent = "";
      (lletra ? [lletra] : []).concat(["+", "−", "·", ":", "(", ")"], lletra ? ["²"] : []).forEach(function (x) {
        var b = boto("tecla-i", x, function () {
          var a = i.selectionStart, z = i.selectionEnd;
          if (i.readOnly) return;
          i.value = i.value.slice(0, a) + x + i.value.slice(z); i.focus(); i.setSelectionRange(a + 1, a + 1); q.canvia();
        });
        b.addEventListener("mousedown", function (e) { e.preventDefault(); });
        tec.appendChild(b);
      });
      var p = i.closest(".buits-i,.taula-i"); p.parentNode.insertBefore(tec, p.nextSibling);
    };
    var hiHa = aps.some(function (ap) { var d = ap.dataset.i && JSON.parse(ap.dataset.i); return d && d.t !== "obert"; });
    mostra.forEach(amaga);
    aps.forEach(function (ap, k) {
      var d = ap.dataset.i ? JSON.parse(ap.dataset.i) : null, b = ap.querySelector(":scope>.text>b"), ll = b && /^[a-z]\)$/.test(b.textContent) ? b.textContent : "", w;
      if (d && d.t === "dins") return;
      if (!d || d.t === "obert") { obert(ap, q, sols[k], d); q.oberts = (q.oberts || 0) + 1; return; }
      w = d.t === "tria" ? tria(d, ap, q, ll) : d.t === "uneix" ? uneix(d, ap, q) : d.t === "ordena" ? ordena(d, ap, q, art) : buits(d, ap, q, ll);
      if (d.e) { var n = el("p", "nota-i ii", t("explica")); q.cua(ap, n); }
      w.k = k; w.sol = sols[k]; w.text = d.q ? null : ap.querySelector(":scope>.text"); w.ll = ll;
      q.ws.push(w);
    });
    if (!hiHa) return q;
    var claus = [];
    q.ws.forEach(function (w) { w.claus.forEach(function (k) { if (claus.indexOf(k) < 0) claus.push(k); }); });
    q.total = q.ws.reduce(function (a, w) { return a + w.total; }, 0);
    q.falten = function () { return q.ws.reduce(function (a, w) { return a + w.falten(); }, 0); };
    q.corregeix = function () {
      q.res = q.ws.map(function (w) { var v = w.valor(), r = C.apartat(w.d, v); return { r: r, v: v, buit: w.falten() === w.total, falta: w.falten() }; });
      q.ws.forEach(function (w, i) { w.pinta(q.res[i].r); });
      q.be = q.res.every(function (x) { return x.r.be; });
      if (examen) q.ws.forEach(function (w, i) { if (q.res[i].buit) { w.blanc = el("p", "avis-i blanc-i ii", t("sense")); q.cua(aps[w.k], w.blanc); } });
      if (tec) { tec.remove(); tec = null; }
      mostra.forEach(function (m) { if (q.ws.length) m.classList.remove("orig-i"); });
      art.classList.add("corregida");
    };
    q.solta = function (tot) {
      q.ws.forEach(function (w, i) { if (w.blanc) { w.blanc.remove(); w.blanc = null; } w.solta(tot || !q.res ? null : q.res[i].r); });
      q.res = null; q.be = false; avisat = false; mostra.forEach(function (m) { m.open = false; amaga(m); }); art.classList.remove("corregida"); estat.textContent = "";
      if (!examen) { comprova.hidden = false; torna.hidden = true; neteja.hidden = tot || q.falten() === q.total; }
    };
    q.primer = function () { for (var i = 0; i < q.ws.length; i++) { if (q.ws[i].falten()) { var p = q.ws[i].primer(); if (p) return p; } } return q.ws[0].primer(); };
    var comprova = boto("boto", t("comprova"), function (e) {
      var f = q.falten();
      if (f === q.total) { estat.textContent = t("cap"); return mou(q.primer(), e); }
      if (f && !avisat) { avisat = true; estat.textContent = f === 1 ? t("falta1") : t("falten", f); return; }
      q.corregeix();
      var be = 0, n = 0;
      q.res.forEach(function (x, i) { if (q.ws[i].d.t === "tria") { n++; be += x.r.be ? 1 : 0; } else { n += x.r.parts.length; be += x.r.parts.filter(function (y) { return y === 1; }).length; } });
      estat.textContent = q.be ? t("be") : t("part", be, n);
      comprova.hidden = true; torna.hidden = q.be; neteja.hidden = false;
      mou(q.be ? neteja : torna, e); avisa(q, "fet");
    });
    var torna = boto("boto", t("repeteix"), function () { q.solta(false); var p = q.primer(); if (p) p.focus({ preventScroll: true }); avisa(q, "canvi"); });
    var neteja = boto("boto suau", t("neteja"), function (e) { q.solta(true); mou(q.primer(), e); avisa(q, "canvi"); });
    estat.setAttribute("role", "status"); torna.hidden = neteja.hidden = true;
    peu.appendChild(comprova); peu.appendChild(torna); peu.appendChild(neteja); peu.appendChild(estat);
    var ma = art.querySelector(":scope>.mostra") || art.querySelector(".apartat>.mostra");
    if (!examen) { if (ma) ma.parentNode.insertBefore(peu, ma); else art.appendChild(peu); }
    art.addEventListener("input", function () { q.canvia(); });
    art.addEventListener("change", function () { q.canvia(); });
    art.addEventListener("keydown", function (e) {
      if (e.key !== "Enter" || e.target.tagName !== "INPUT") return;
      e.preventDefault();
      var xs = [].filter.call(art.querySelectorAll("input:not([readonly]),select:not([disabled])"), function (x) { return x.offsetParent; }), s = xs[xs.indexOf(e.target) + 1];
      if (s) s.focus(); else if (!examen && !comprova.hidden) comprova.focus();
    });
    q.ajuda = function () {
      if (dibuix(art, q.ws)) claus.push("svg");
      var nous = claus.filter(function (k) { return vistos.indexOf(k) < 0; });
      nous.forEach(function (k) { vistos.push(k); });
      var cl = nous.length ? nous : claus, a = art.querySelector(".apartats");
      var ex = q.ws.map(function (w) { return w.d.ex; }).filter(Boolean)[0];
      a.parentNode.insertBefore(comEsFa(cl, !!nous.length, ex), q.ws[0].d.q ? a.previousElementSibling : a);
    };
    q.ajuda();
    return q;
  }

  /* ---------- repàs ---------- */
  function linia(classe, sg, nom, h) { return '<p class="linia ' + classe + '">' + (sg ? signe(sg) : "") + "<span><small>" + nom + '</small> <span class="r">' + h + "</span></span></p>"; }
  function sensePrefix(s) { var x = s.cloneNode(true); x.querySelectorAll(".sr").forEach(function (y) { y.remove(); }); return x.innerHTML; }
  function fitxa(q, k, nom) {
    var li = el("li", q.be ? "encertada" : "fallada"), n = q.art.querySelector(".num").textContent, h = "";
    h += '<p class="p-repas"><span class="dequin">' + nom + " " + n + "</span> " + q.art.querySelector(".enunciat").innerHTML + "</p>";
    q.ws.forEach(function (w, i) {
      var x = q.res[i], r = w.bona || (w.sol ? sensePrefix(w.sol.querySelector(".resposta")) : ""), pas = w.sol ? [].map.call(w.sol.querySelectorAll(".pas,.passos>li"), function (p) { return p.innerHTML; }) : [];
      var tx = w.text && !w.d.x ? w.text.innerHTML : w.ll ? "<b>" + w.ll + "</b>" : "";
      h += '<div class="part-repas">' + (tx ? '<p class="tx-repas">' + tx + "</p>" : "");
      if (x.r.be) h += linia("bona", "be", t("has"), w.diu(x.v)); else {
        h += x.buit ? linia("seva", "", t("has"), t("sense")) : linia("seva", "mal", t("has"), w.diu(x.v));
        h += linia("bona", "be", t("labona"), r) + (pas.length ? '<p class="perque"><b>' + t("perque") + ".</b> " + pas.join("<br>") + "</p>" : "");
      }
      h += "</div>";
    });
    li.innerHTML = h;
    li.appendChild(boto("enllac-i", t("torna") + " " + n, function () { ves(q.art); }));
    return li;
  }
  function ves(art) {
    art.scrollIntoView({ block: "start", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    var e = art.querySelector(".enunciat"); e.tabIndex = -1; e.focus({ preventScroll: true });
  }
  function repas(casa, qs, nom, botons) {
    var fetes = qs.filter(function (q) { return q.res; }), mal = fetes.filter(function (q) { return !q.be; }), be = fetes.filter(function (q) { return q.be; });
    casa.textContent = "";
    casa.appendChild(el("h2", "", !be.length ? t("volta") : mal.length ? t("saps", be.length, fetes.length) : t("totes"))).tabIndex = -1;
    if (mal.length) casa.appendChild(el("p", "gran", t(be.length ? "poc" : "poc0")));
    casa.appendChild(botons(mal));
    [[mal, "dolentes"], [be, "bones"]].forEach(function (g) {
      if (!g[0].length) return;
      var s = el("section", "resultat-test"), ul = el("ul", "repas");
      s.appendChild(el("h3", "", t(g[1], g[0].length)));
      g[0].forEach(function (q) { ul.appendChild(fitxa(q, 0, nom)); });
      s.appendChild(ul); casa.appendChild(s);
    });
  }

  /* arrel: on hi ha les preguntes. op.examen: un sol botó al final. op.sols(article, k): les solucions. op.peu: on va el botó i el repàs. */
  function munta(arrel, op) {
    es = ((arrel.closest("[lang]") || document.documentElement).lang || "ca").slice(0, 2) === "es";
    var vistos = [], m = {}, peu = el("div", "final-i ii"), casa = el("div", "repas-i"), estat = el("p", "estat-practica"), avisat = false;
    estat.setAttribute("role", "status"); casa.hidden = true;
    var qs = [].map.call(arrel.querySelectorAll("article.q"), function (a, k) {
      return Pregunta(a, op.sols ? op.sols(a, k) : [].slice.call(a.querySelectorAll(".solucio")), op.examen, vistos, avisa);
    });
    var fan = qs.filter(function (q) { return q.ws.length; }), oberts = qs.length - fan.length;
    m.preguntes = qs;
    function avisa(q, que) {
      avisat = false; buit.remove();
      if (op.examen) { estat.textContent = ""; return; }
      var n = fan.filter(function (x) { return x.res; }).length;
      peu.hidden = !n && casa.hidden; estat.textContent = t("fets", n, fan.length); mira.hidden = !n;
      if (!casa.hidden) { if (n) pintaRepas(); else casa.hidden = true; }
    }
    var buit = el("p", "avis-i res-i ii", t("comenca"));
    buit.setAttribute("role", "status");
    function repetir(mal) {
      if (op.examen) { fan.forEach(function (q) { if (mal.indexOf(q) < 0) return; q.solta(false); }); acaba.hidden = false; estat.textContent = ""; } else mal.forEach(function (q) { q.solta(false); });
      casa.hidden = true; ves(mal[0].art); if (!op.examen) avisa();
    }
    function botons(mal) {
      var b = el("div", "botons");
      if (mal.length) b.appendChild(boto("boto", t("repeteix"), function () { repetir(mal); }));
      b.appendChild(boto("boto suau", t("neteja"), function () { fan.forEach(function (q) { q.solta(true); }); casa.hidden = true; acaba.hidden = false; estat.textContent = ""; ves(fan[0].art); if (!op.examen) avisa(); }));
      return b;
    }
    function pintaRepas() { repas(casa, fan, t(op.examen ? "pregunta" : "exercici"), botons); casa.hidden = false; }
    var mira = boto("boto", t("mira"), function () { pintaRepas(); casa.querySelector("h2").focus({ preventScroll: true }); casa.scrollIntoView({ block: "start" }); });
    var acaba = boto("boto", t("corregeix"), function () {
      var f = fan.reduce(function (a, q) { return a + (q.res ? 0 : q.falten()); }, 0), tot = fan.reduce(function (a, q) { return a + q.total; }, 0);
      if (f === tot) {
        var ap = fan[0].art.querySelector(".enunciat");
        estat.textContent = t("cap"); ap.parentNode.insertBefore(buit, ap.nextSibling); ves(fan[0].art); return;
      }
      if (f && !avisat) { avisat = true; estat.textContent = f === 1 ? t("falta1") : t("falten", f); return; }
      fan.forEach(function (q) { if (!q.res) q.corregeix(); });
      acaba.hidden = true; estat.textContent = ""; pintaRepas();
      casa.querySelector("h2").focus({ preventScroll: true }); casa.scrollIntoView({ block: "start" });
    });
    if (!fan.length) return m;
    var fila = el("div", "peu-practica"); fila.appendChild(op.examen ? acaba : mira); fila.appendChild(estat);
    peu.appendChild(fila); peu.appendChild(casa); peu.hidden = !op.examen;
    if (op.peu) op.peu.appendChild(peu); else { var u = qs[qs.length - 1].art; u.parentNode.insertBefore(peu, u.nextSibling); }
    return m;
  }

  window.JHC_INTERACTIU = { munta: munta };
  var i = document.querySelector("article.q [data-i]");
  if (i) {
    var ex = document.getElementById("exercicis"), arrel = ex || i.closest("article.q").parentNode;
    window.JHC_INTERACTIU.pagina = munta(arrel, { examen: !ex });
    document.documentElement.classList.add("amb-interactiu");
  }
})();
