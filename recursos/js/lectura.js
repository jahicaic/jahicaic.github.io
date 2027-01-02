/* Es carrega al cap de la pàgina, abans de pintar: colors, mida i tipus de lletra triats en aquesta pestanya. */
(function () {
  "use strict";
  var CLAU = "jhc-lectura", R = document.documentElement, P = {};
  try { P = JSON.parse(sessionStorage.getItem(CLAU)) || {}; } catch (e) { /* sense memòria també funciona */ }
  function aplica() {
    ["tema", "mida", "espai", "lletra"].forEach(function (k) {
      if (P[k] && P[k] !== "0") R.setAttribute("data-" + k, P[k]); else R.removeAttribute("data-" + k);
    });
  }
  aplica();
  document.addEventListener("DOMContentLoaded", function () {
    document.querySelectorAll(".lectura-op").forEach(function (d) {
      d.hidden = false;
      d.querySelectorAll("input").forEach(function (i) {
        i.checked = (P[i.name] || "0") === i.value;
        i.addEventListener("change", function () {
          P[i.name] = i.value; aplica();
          try { sessionStorage.setItem(CLAU, JSON.stringify(P)); } catch (e) { /* res */ }
          window.dispatchEvent(new Event("resize"));
        });
      });
      document.addEventListener("click", function (e) { if (!d.contains(e.target)) d.open = false; });
      d.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && d.open) { d.open = false; d.querySelector("summary").focus(); }
      });
    });
  });
})();
