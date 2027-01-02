/* Comprova respostes. Només càlcul: no toca la pàgina, i així es pot provar a part.
   1 = bé · 0 = encara no · "s" = val el mateix, però es pot simplificar · "d" = li falten o sobren decimals · "o" = s'ha de veure l'operació */
(function (arrel) {
  "use strict";
  function net(s) { return String(s == null ? "" : s).replace(/[\u2212\u2013\u2014]/g, "-").replace(/[\s\u00a0\u202f]+/g, " ").trim(); }
  /* Un nombre tal com surt a la solució: punt de milers, coma decimal */
  function nostre(s) {
    s = net(s).replace(/…/g, "").replace(/[. ](?=\d{3}(?!\d))/g, "").replace(",", ".");
    if (/^-?\d+\/\d+$/.test(s)) { var p = s.split("/"); return p[0] / p[1]; }
    return Number(s);
  }
  /* Les lectures possibles del que ha escrit: «1.700» és mil set-cents, però qui fa servir el punt decimal també es pot entendre */
  function lectures(s) {
    var s0 = s;
    s = net(s).replace(/^\+/, "").replace(/^-\s+/, "-").replace(/\s*(?:°C|[a-zà-ÿ€%°]+[²³]?)\s*\.?$/i, "").replace(/\.$/, "").replace(/ /g, "").replace(/['’´]/g, ",").replace(/['’´]/g, ",");
    var r = [], m, apostrof = /^\s*-?[1-9]\d{0,2}['’]\d{3}(?!\d)/.test(net(String(s0)));
    if (apostrof) r.push(Number(s.replace(",", "")));
    if (/^-?\d+$/.test(s)) r.push(Number(s));
    if (/^-?\d{1,3}(\.\d{3})+(,\d+)?$/.test(s)) r.push(Number(s.replace(/\./g, "").replace(",", ".")));
    if (/^-?\d{1,3}(,\d{3}){2,}$/.test(s)) r.push(Number(s.replace(/,/g, "")));
    if (/^-?\d*[.,]\d+$/.test(s)) r.push(Number(s.replace(",", ".")));
    if ((m = /^(-?\d+)\/(\d+)$/.exec(s)) && +m[2]) r.push(m[1] / m[2]);
    return r;
  }
  function igual(a, b) { return Math.abs(a - b) <= 1e-9 + 1e-12 * Math.max(Math.abs(a), Math.abs(b)); }
  function enter(s) { s = net(s).replace(/[. ](?=\d{3}(?!\d))/g, "").replace(/ /g, ""); return /^-?\d+$/.test(s) ? Number(s) : NaN; }
  function mcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a; }
  function mot(s) {
    return net(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[’']/g, "'").replace(/^(?:l'|d'|(?:el|la|els|les|un|una|uns|unes|los|las)\s+)/, "").replace(/[\s.\-·]+/g, "");
  }

  /* Una hora, en dues caselles o tota a la primera: 18:15 i 18.15 valen igual */
  var HORA = /^(\d{1,2})\s*[:.,h]\s*(\d{2})\s*(?:h|min)?\.?$/i;
  function hora(v) { var m = !net(v[1]) && HORA.exec(net(v[0])); return m ? [m[1], m[2]] : v; }
  /* Una paraula on els accents i els signes compten: 1 · 0 · "a" = només falla l'accent · "u" = la dièresi · "g" = els signes */
  function estricte(bona, v) {
    var f = function (x, re) { return net(x).toLowerCase().replace(/[’´`]/g, "'").replace(/\.$/, "").normalize("NFD").replace(re || /$^/, "").normalize("NFC"); };
    var A = /[\u0300\u0301]/g, U = /[\u0300\u0301\u0308]/g, lletres = function (x) { return f(x, U).replace(/[^a-zçñ0-9]+/g, ""); };
    if (f(bona) === f(v)) return 1;
    if (f(bona, A) === f(v, A)) return "a";
    if (f(bona, U) === f(v, U)) return "u";
    return lletres(bona) && lletres(bona) === lletres(v) ? "g" : 0;
  }

  /* Expressions: + − · : / ^ parèntesis, una lletra, i el producte que no s'escriu (3x) */
  function expressio(s, lletres) {
    s = net(s).toLowerCase().replace(/√/g, "r").replace(/\^(-?\d+)\^/g, "^$1").replace(/²/g, "^2").replace(/³/g, "^3").replace(/[×*•∙]/g, "·").replace(/[÷/]/g, ":").replace(/[[{]/g, "(").replace(/[\]}]/g, ")");
    s = s.replace(/^[a-z]\s*=\s*/, "").replace(/=\s*$/, "").replace(/ /g, "").replace(/\.(?=\d{3}(?!\d))/g, "").replace(/(\d),(\d)/g, "$1.$2");
    if (!lletres) s = s.replace(/x/g, "·");
    var i = 0, termes = 1, signes = 0, var1 = null, nivell = 0;
    function mal() { throw new Error("no s'entén"); }
    function suma() {
      var a = producte();
      while (s[i] === "+" || s[i] === "-") { var o = s[i++]; signes++; if (!nivell) termes++; a = una(a, producte(), o); }
      return a;
    }
    function una(a, b, o) { return function (x) { var p = a(x), q = b(x); return o === "+" ? p + q : o === "-" ? p - q : o === "·" ? p * q : p / q; }; }
    function producte() {
      var a = signe();
      for (;;) {
        if (s[i] === "·" || s[i] === ":") { var o = s[i++]; signes++; a = una(a, signe(), o); } else if (i < s.length && /[a-z(\d]/.test(s[i])) { signes++; a = una(a, potencia(), "·"); } else return a;
      }
    }
    function signe() { if (s[i] === "-") { i++; var a = signe(); return function (x) { return -a(x); }; } if (s[i] === "+") i++; return potencia(); }
    function potencia() {
      var a = atom();
      if (s[i] === "^") { i++; signes++; var b = atom(); return function (x) { return Math.pow(a(x), b(x)); }; }
      return a;
    }
    function atom() {
      var m = /^\d+(?:\.\d+)?/.exec(s.slice(i));
      if (m) { i += m[0].length; return function () { return +m[0]; }; }
      if (s[i] === "(") { i++; nivell++; var a = suma(); nivell--; if (s[i++] !== ")") mal(); return a; }
      if (lletres && /[a-z]/.test(s[i] || "")) { if (var1 && var1 !== s[i]) mal(); var1 = s[i++]; return function (x) { return x; }; }
      return mal();
    }
    var f = suma();
    if (i < s.length) mal();
    return { f: f, termes: termes, signes: signes, paren: s.indexOf("(") >= 0, text: s };
  }
  function compara(b, v) {
    var lletres = /[a-z]/.test(b.v), bo = expressio(b.v, lletres), seu;
    try { seu = expressio(v, lletres); } catch (e) { return 0; }
    if (![1.37, 2.11, -0.73, 5.9, 11].every(function (x) { return igual(bo.f(x), seu.f(x)); })) return 0;
    if (!lletres && bo.signes && !seu.signes) return "o";
    if (b.p === 1 && !seu.paren || b.p === 0 && seu.paren) return "o";
    if (b.r && (seu.termes > bo.termes || seu.paren)) return "s";
    return 1;
  }
  /* Parèntesis: els nombres de l'operació i on van */
  function trossos(t) { return t.match(/\d+(?:,\d+)?|[^\d()]+|[()]/g); }
  function parentesis(t) {
    var nums = 0, r = [0, 0];
    trossos(t).forEach(function (x) { if (x === "(") r[0] = nums; else if (x === ")") r[1] = nums - 1; else if (/\d/.test(x)) nums++; });
    return r;
  }
  function ambParentesis(t, v) {
    var k = -1;
    return trossos(t).filter(function (x) { return x !== "(" && x !== ")"; }).map(function (x) {
      if (!/\d/.test(x)) return x;
      k++; return (v && k === v[0] ? "(" : "") + x + (v && k === v[1] ? ")" : "");
    }).join("");
  }

  function buida(b, v) {
    if (v == null || v === "") return true;
    if (b.k === "l") return !v.some(function (x) { return net(x); });
    if (b.k === "p") return !net(v[0]);
    if (b.k === "f" || b.k === "m" && b.f) return !net(v[0]);
    if (b.k === "h") v = hora(v);
    if (b.k === "h" || b.k === "c") return !net(v[0]) || !net(v[1]);
    return typeof v === "string" && !net(v);
  }
  function casella(b, v) {
    if (buida(b, v)) return 0;
    var xs, a, n, d;
    switch (b.k) {
      case "t": return b.v.indexOf(v) >= 0 ? 1 : 0;
      case "w":
        if (b.a) { xs = b.v.map(function (x) { return estricte(x, v); }); return [1, "a", "u", "g"].filter(function (x) { return xs.indexOf(x) >= 0; })[0] || 0; }
        a = HORA.exec(net(v));
        return b.v.some(function (x) { return mot(x) === mot(v) || a && HORA.test(x) && x.replace(HORA, "$1:$2") === a[1] + ":" + a[2]; }) ? 1 : 0;
      case "n":
        xs = lectures(v);
        return b.v.some(function (x) {
          var bo = nostre(x);
          if (/…/.test(x)) { d = (net(x).split(",")[1] || "").replace("…", "").length; return xs.some(function (y) { return Math.abs(y - bo) < Math.pow(10, -Math.min(d, 2)); }); }
          return xs.some(function (y) { return igual(y, bo); });
        }) ? 1 : 0;
      case "r":
        if (b.d != null && (net(v).split(/[.,]/)[1] || "").replace(/\D+$/, "").length !== b.d) return lectures(v).some(function (y) { return y >= nostre(b.v[0]) && y <= nostre(b.v[1]); }) ? "d" : 0;
        return lectures(v).some(function (y) { return y >= nostre(b.v[0]) - 1e-9 && y <= nostre(b.v[1]) + 1e-9; }) ? 1 : 0;
      case "m":
        xs = b.f ? [enter(v[0]) / (net(v[1]) ? enter(v[1]) : 1)] : lectures(v);
        return xs.some(function (y) { return y > nostre(b.v[0]) + 1e-9 && y < nostre(b.v[1]) - 1e-9; }) ? 1 : 0;
      case "f":
        n = enter(v[0]); d = net(v[1]) ? enter(v[1]) : 1; a = b.v.split("/").map(Number);
        if (!d || isNaN(n) || isNaN(d) || n * a[1] !== d * a[0]) return 0;
        return b.s && (mcd(n, d) > 1 || d < 0 || d === 1 && a[1] !== 1 && a[0] % a[1]) ? "s" : 1;
      case "h": {
        v = hora(v);
        var hm = [enter(v[0]), enter(v[1])];
        return b.v.some(function (x) { var p = x.split(":"); return +p[0] === hm[0] && +p[1] === hm[1]; }) ? 1 : 0;
      }
      case "c": return [0, 1].every(function (i) { return lectures(v[i]).some(function (y) { return igual(y, nostre(b.v[i])); }); }) ? 1 : 0;
      case "p":
        n = enter(v[0]); d = net(v[1]) ? enter(v[1]) : 1; a = b.v.map(enter);
        if (n === a[0] && d === a[1]) return 1;
        return !b.g && !isNaN(n) && !isNaN(d) && (d !== 1 || a[1] === 1) && igual(Math.pow(n, d), Math.pow(a[0], a[1])) ? 1 : 0;
      case "e": return compara(b, v);
      case "q": { if (v[1] == null) return 0; var q = expressio(ambParentesis(b.v, v)); return igual(q.f(0), expressio(b.v).f(0)) ? 1 : 0; }
      case "l": return llista(b, v.filter(net)).every(function (x) { return x === 1; }) && v.filter(net).length === b.v.length ? 1 : 0;
    }
    return 0;
  }
  /* Una llista: cada casella, bé o no; una de repetida no compta dues vegades */
  function llista(b, v) {
    var queden = b.v.map(nostre);
    return v.map(function (x) {
      if (!net(x)) return "";
      var k = -1;
      lectures(x).forEach(function (y) { queden.forEach(function (z, i) { if (k < 0 && igual(y, z)) k = i; }); });
      if (k < 0) return 0;
      queden.splice(k, 1); return 1;
    });
  }
  /* Totes les caselles d'un apartat. Les d'un mateix grup es poden escriure en l'ordre que es vulgui. */
  function buits(bs, vs) {
    var r = bs.map(function (b, i) { return b.g ? 0 : casella(b, vs[i]); }), grups = {};
    bs.forEach(function (b, i) { if (b.g) (grups[b.g] = grups[b.g] || []).push(i); });
    Object.keys(grups).forEach(function (g) {
      var xs = grups[g], de = {};              // de[casella bona] = casella escrita
      function troba(i, vist) {
        return xs.some(function (j) {
          if (vist[j] || casella(bs[j], vs[i]) !== 1) return false;
          vist[j] = 1;
          if (de[j] === undefined || troba(de[j], vist)) { de[j] = i; return true; }
          return false;
        });
      }
      xs.forEach(function (i) { troba(i, {}); });
      xs.forEach(function (j) { if (de[j] !== undefined) r[de[j]] = 1; });
      xs.forEach(function (i) { if (r[i] === 0) xs.forEach(function (j) { var y = casella(bs[j], vs[i]); if (typeof y === "string") r[i] = y; }); });
    });
    return r;
  }
  function mateixos(a, b) { return a.length === b.length && a.every(function (x) { return b.indexOf(x) >= 0; }); }
  /* L'apartat sencer: {be, parts} */
  function apartat(d, v) {
    var p;
    if (d.t === "tria") return { be: mateixos(v, d.v), parts: v.map(function (x) { return d.v.indexOf(x) >= 0 ? 1 : 0; }) };
    if (d.t === "uneix") { p = d.v.map(function (x, i) { return v[i] == null ? 0 : x.indexOf(v[i]) >= 0 ? 1 : 0; }); return { be: p.every(Boolean), parts: p }; }
    if (d.t === "ordena") { p = d.v.map(function (x, i) { return v[i] != null && d.o[v[i]] === d.o[x] ? 1 : 0; }); return { be: p.every(Boolean), parts: p }; }
    p = buits(d.b, v);
    return { be: p.every(function (x) { return x === 1; }), parts: p };
  }
  arrel.JHC_COMPROVA = { apartat: apartat, casella: casella, buits: buits, llista: llista, buida: buida, hora: hora, lectures: lectures, nostre: nostre, parentesis: parentesis, ambParentesis: ambParentesis, trossos: trossos, net: net };
})(typeof window === "undefined" ? globalThis : window);
