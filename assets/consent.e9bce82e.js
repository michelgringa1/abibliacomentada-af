/* Aviso de cookies minimalista (canto inferior direito) para o Google Consent
   Mode v2.

   COMO FUNCIONA: o shell.mjs declara o consentimento como NEGADO antes de
   carregar o gtag. Mesmo assim o GA4 envia o page_view sem cookies assim que a
   pagina abre (envio automatico, sem esperar clique). Se o visitante aceita, a
   medicao completa (cookies de analitica) passa a valer; se recusa, so seguem
   os envios sem cookie. A escolha fica em localStorage.

   Os textos (__CONSENT_*__) e a chave sao preenchidos pelo build a partir de
   site.config.mjs e i18n.mjs.

   So ha cookie de analitica (GA4). Nao ha anuncios: ad_storage, ad_user_data e
   ad_personalization ficam sempre negados. */

(function () {
  var KEY = "abc_consent";

  function read() {
    try {
      return localStorage.getItem(KEY);
    } catch (e) {
      return null;
    }
  }

  function save(v) {
    try {
      localStorage.setItem(KEY, v);
    } catch (e) {
      /* sem armazenamento: a escolha vale so ate fechar a pagina */
    }
  }

  function apply(granted) {
    if (typeof gtag !== "function") return;
    gtag("consent", "update", { analytics_storage: granted ? "granted" : "denied" });
  }

  var box = null;

  function close() {
    if (box && box.parentNode) box.parentNode.removeChild(box);
    box = null;
  }

  function open() {
    if (box) return;
    box = document.createElement("div");
    box.className = "cookie-box";
    box.setAttribute("role", "dialog");
    box.setAttribute("aria-label", "Cookies");
    box.innerHTML =
      "<p>Usamos um cookie de análise (Google Analytics) para medir as visitas. Você pode aceitar ou recusar. <a href=\"/cookies/\">Saiba mais</a></p>" +
      '<div class="cookie-actions">' +
      '<button type="button" class="cookie-no">Recusar</button>' +
      '<button type="button" class="cookie-yes">Aceitar</button>' +
      "</div>";
    box.querySelector(".cookie-yes").addEventListener("click", function () {
      save("granted");
      apply(true);
      close();
    });
    box.querySelector(".cookie-no").addEventListener("click", function () {
      save("denied");
      apply(false);
      close();
    });
    document.body.appendChild(box);
  }

  function init() {
    if (!read()) open();
    var again = document.querySelectorAll("[data-cookie-settings]");
    for (var i = 0; i < again.length; i++) {
      again[i].addEventListener("click", open);
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
