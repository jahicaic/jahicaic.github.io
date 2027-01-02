
/* El que es busca va darrere de «#»: el navegador no ho envia al servidor que allotja la web. */
(function () {
  "use strict";
  var f = document.querySelector("form.cercador");
  if (f) f.addEventListener("submit", function (e) {
    e.preventDefault();
    location.href = f.getAttribute("action") + "#q=" + encodeURIComponent(document.getElementById("cerca").value.trim());
  });
})();
