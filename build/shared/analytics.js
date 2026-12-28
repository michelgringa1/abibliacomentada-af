/* Eventos de clique no GA4. O GA4 ja registra page_view sozinho; aqui entra o
   detalhe de clique.

   - affiliate_click  clique em link de afiliado (elemento com data-ga-event)
   - page_transition  clique em link interno
   - outbound_click   clique em qualquer outro link externo

   Parametros: page_path, link_text, link_url, link_domain/to_page,
   cta_source (posicao do CTA), offer (qual produto).

   NUNCA enviar o parametro "source": e reservado do GA4 e corrompe o relatorio
   de aquisicao. A posicao do CTA vai como cta_source.

   O rastreio NUNCA segura a navegacao: usa transport beacon e nenhum timeout. */

(function () {
  function send(name, params) {
    if (typeof gtag !== "function") return;
    params.transport_type = "beacon";
    gtag("event", name, params);
  }

  function params(el) {
    var p = {
      page_path: location.pathname,
      link_text: (el.textContent || "").replace(/\s+/g, " ").trim().slice(0, 100),
    };
    var cta = el.getAttribute("data-ga-source");
    if (cta) p.cta_source = cta;
    var offer = el.getAttribute("data-ga-offer");
    if (offer) p.offer = offer;

    var href = el.getAttribute("href");
    if (href) {
      p.link_url = href;
      try {
        var url = new URL(href, location.href);
        if (url.host === location.host) p.to_page = url.pathname;
        else p.link_domain = url.host;
      } catch (e) {
        /* href malformado: fica o valor cru */
      }
    }
    return p;
  }

  /* 1. Elementos marcados explicitamente (conversoes). */
  var tagged = document.querySelectorAll("[data-ga-event]");
  for (var i = 0; i < tagged.length; i++) {
    tagged[i].addEventListener("click", function () {
      send(this.getAttribute("data-ga-event"), params(this));
    });
  }

  /* 2. Demais links, classificados pelo destino. Delegado. */
  document.addEventListener("click", function (e) {
    if (!e.target || !e.target.closest) return;
    var a = e.target.closest("a[href]");
    if (!a || a.hasAttribute("data-ga-event")) return;

    var href = a.getAttribute("href");
    if (!href || href.charAt(0) === "#") return;

    var url;
    try {
      url = new URL(href, location.href);
    } catch (err) {
      return;
    }
    if (url.host === location.host && url.pathname === location.pathname) return;

    send(url.host === location.host ? "page_transition" : "outbound_click", params(a));
  });
})();
