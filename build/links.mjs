/* UNICA fonte dos links de afiliado. Cada link base fica EXATAMENTE como o Michel
   enviou. Nunca escreva uma URL de afiliado a mao numa pagina: use affLink() do
   shell.mjs, que le daqui.

   Rastreio por posicao de CTA:
   - Eduzz: srcParam: false (a plataforma nao aceita parametro src).
     Rastreio so no GA4, via cta_source.
   Antes de publicar, siga cada link e confira o destino (loja, pais, tag).

   O seo-gate confere a saida: todo href para os dominios de AFFILIATE_HOSTS precisa
   ser igual a um link base. */

export const LINKS = {
  "biblia-comentada": {
    url: "https://edzz.la/A8T90?a=31583894",
    platform: "Eduzz",
    srcParam: false,
    recebidoEm: "2026-12-28",
  },
};

/* Dominios cujos links so podem ser os de cima. */
export const AFFILIATE_HOSTS = ["edzz.la", "sun.eduzz.com"];

/* Codigo de rastreio: so minusculas, numeros e underscore. */
export const srcCode = (ctaSource) => ctaSource.toLowerCase().replace(/[^a-z0-9]+/g, "_");

/* URL final de um link, ja com o rastreio quando a plataforma aceita. */
export function trackedUrl(key, ctaSource) {
  const l = LINKS[key];
  if (!l) throw new Error(`links.mjs: chave "${key}" nao existe`);
  if (!l.srcParam || !ctaSource) return l.url;
  return `${l.url}${l.url.includes("?") ? "&" : "?"}src=${srcCode(ctaSource)}`;
}

/* href escapado para HTML (o & precisa virar &amp;). */
export const hrefAttr = (key, ctaSource) => trackedUrl(key, ctaSource).replace(/&/g, "&amp;");

/* Remove o src= de um href, para comparar com o link base. */
export const withoutSrc = (href) =>
  href.replace(/([?&])src=[^&]*&?/, (m, sep) => (m.endsWith("&") ? sep : "")).replace(/[?&]$/, "");
