// Vídeos: fins que no es prem la portada no es demana res a YouTube. Sense JavaScript, la portada és un enllaç normal.
(function () {
  "use strict";
  var T = {}, t = document.getElementById("textos-videos");
  if (t) T = JSON.parse(t.textContent);
  function crea(n, c, x) { var e = document.createElement(n); if (c) e.className = c; if (x) e.textContent = x; return e; }

  function obre(a) {
    var caixa = crea("div", "video-obert" + (a.hasAttribute("data-llarg") ? " llarg" : "")), f = crea("iframe"), b = crea("button", "boto suau", T.tanca);
    f.title = a.getAttribute("data-titol");
    f.referrerPolicy = "strict-origin-when-cross-origin";        // YouTube ho demana per poder-se veure aquí
    f.allow = "autoplay; fullscreen; encrypted-media; picture-in-picture";
    f.allowFullscreen = true;
    f.src = "https://www.youtube-nocookie.com/embed/" + a.getAttribute("data-yt") + "?autoplay=1&playsinline=1&rel=0";
    b.type = "button";
    var fora = crea("a", "", T.fora); fora.href = a.href; fora.target = "_blank"; fora.rel = "noopener noreferrer";
    var peu = crea("p", "peu-obert"); peu.append(b, fora);
    caixa.append(f, peu);
    b.addEventListener("click", function () { caixa.remove(); a.hidden = false; a.focus(); });
    a.hidden = true; a.after(caixa); f.focus();
  }
  // Obert com a fitxer de l'ordinador, YouTube no deixa veure el vídeo a dins: llavors la portada fa d'enllaç
  if (/^http/.test(location.protocol)) document.addEventListener("click", function (e) {
    var a = e.target.closest("a[data-yt]");
    if (!a || e.ctrlKey || e.metaKey || e.shiftKey || e.button) return;
    e.preventDefault(); obre(a);
  });
  document.querySelectorAll("button.mira-video").forEach(function (b) {
    b.hidden = false;
    b.addEventListener("click", function () { var a = b.closest(".video-classe").querySelector("a[data-yt]"); if (!a.hidden) a.click(); });
  });

  // «Copia»
  function aMa(x) {
    var z = crea("textarea"); z.value = x; z.style.cssText = "position:fixed;top:0;left:0;opacity:0"; document.body.append(z); z.select();
    var ok = false; try { ok = document.execCommand("copy"); } catch (e) { /* no es pot */ } z.remove(); return ok;
  }
  document.querySelectorAll("button.copia").forEach(function (b) {
    var nom = b.firstChild.textContent, estat = b.closest(".videos-classe").querySelector(".estat-copia"), rellotge;
    b.hidden = false;
    b.addEventListener("click", function () {
      var x = b.getAttribute("data-text");
      function di(ok) {
        b.firstChild.textContent = ok ? T.copiat : nom; estat.textContent = ok ? T.copiat + ": " + b.getAttribute("data-nom") : T.nocopiat;
        b.focus({ preventScroll: true }); clearTimeout(rellotge); rellotge = setTimeout(function () { b.firstChild.textContent = nom; }, 2500);
      }
      if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(x).then(function () { di(true); }, function () { di(aMa(x)); });
      else di(aMa(x));
    });
  });
})();
