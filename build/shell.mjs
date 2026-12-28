/* Casca compartilhada: <head>, cabeçalho, rodapé, schema e helpers.
   NÃO edite identidade aqui: ela vem de site.config.mjs. Textos fixos da interface
   vêm de i18n.mjs (SITE.ui). */

import { readFileSync, readdirSync, existsSync } from "node:fs";
import { createHash } from "node:crypto";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { hrefAttr } from "./links.mjs";
import { SITE, OPERADOR, EXPERTS as CFG_EXPERTS, PAGE as CFG_PAGE, NAV as CFG_NAV, LEGAL_NAV as CFG_LEGAL, MARCA_SVG } from "./site.config.mjs";
import { t } from "./i18n.mjs";

const here = dirname(fileURLToPath(import.meta.url));

export const T = t(SITE.ui);
export const SITE_URL = SITE.url;
export const SITE_NAME = SITE.name;
export const SITE_LANG = SITE.lang;
export const SITE_THEME_COLOR = SITE.themeColor;
export const GA_ID = SITE.gaId;
export const INDEXNOW_KEY = SITE.indexnowKey;
export const LASTMOD = SITE.lastmod;
export const REVISADO = SITE.revisado;
export { OPERADOR };
export const EXPERTS = CFG_EXPERTS;
export const PAGE = CFG_PAGE;
export const NAV = CFG_NAV;
export const LEGAL_NAV = CFG_LEGAL;

/* Assets versionados por hash NO NOME (o CDN cacheia /assets/* por semanas). O hash
   sai do conteúdo JÁ RENDERIZADO (consent.js recebe os textos do idioma). */
export const ASSET_FILES = ["review.css", "v2.css", "analytics.js", "consent.js"];

export function renderAsset(file) {
  let c = readFileSync(join(here, "shared", file), "utf8");
  if (file === "consent.js") {
    c = c
      .replaceAll("__CONSENT_KEY__", SITE.consentKey)
      .replaceAll("__CONSENT_TEXT__", T.consent.text)
      .replaceAll("__CONSENT_MORE__", T.consent.more)
      .replaceAll("__CONSENT_REJECT__", T.consent.reject)
      .replaceAll("__CONSENT_ACCEPT__", T.consent.accept)
      .replaceAll("__COOKIES_URL__", "/cookies/");
  }
  return c;
}

function hashed(file) {
  const hash = createHash("sha1").update(renderAsset(file)).digest("hex").slice(0, 8);
  const dot = file.lastIndexOf(".");
  return `${file.slice(0, dot)}.${hash}${file.slice(dot)}`;
}

export const ASSET = Object.fromEntries(ASSET_FILES.map((f) => [f, `/assets/${hashed(f)}`]));

/* Imagens (build/images/) com hash no nome. IMG["arquivo.webp"] devolve a rota pública. */
export const IMAGE_FILES = existsSync(join(here, "images")) ? readdirSync(join(here, "images")).filter((f) => !f.startsWith(".")) : [];
export const IMG = Object.fromEntries(
  IMAGE_FILES.map((f) => {
    const hash = createHash("sha1").update(readFileSync(join(here, "images", f))).digest("hex").slice(0, 8);
    const dot = f.lastIndexOf(".");
    return [f, `/images/${f.slice(0, dot)}.${hash}${f.slice(dot)}`];
  })
);

export const FAVICON = `<link rel="icon" href="/favicon.ico" sizes="32x32">
  <link rel="icon" href="/favicon.svg" type="image/svg+xml">
  <link rel="icon" href="/favicon-96x96.png" type="image/png" sizes="96x96">
  <link rel="apple-touch-icon" href="/apple-touch-icon.png">
  <link rel="manifest" href="/site.webmanifest">`;

/* Fonte hospedada no próprio site (sem Google Fonts antes do consentimento). */
export const FONTS = `<link rel="preload" href="/assets/fonts/inter-latin.woff2" as="font" type="font/woff2" crossorigin>`;

/* GA4 com Consent Mode v2: nasce NEGADO, page_view sem cookies ao abrir; o aviso
   (consent.js) promove para "granted" se o visitante aceitar. analytics.js manda
   affiliate_click / page_transition / outbound_click com cta_source e offer. */
export const ANALYTICS = `<script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('consent', 'default', {
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
      analytics_storage: 'denied',
      wait_for_update: 500
    });
    try { if (localStorage.getItem('${SITE.consentKey}') === 'granted') gtag('consent', 'update', { analytics_storage: 'granted' }); } catch (e) {}
    gtag('js', new Date());
    gtag('config', '${GA_ID}');
  </script>
  <script async src="https://www.googletagmanager.com/gtag/js?id=${GA_ID}"></script>
  <script defer src="${ASSET["analytics.js"]}"></script>
  <script defer src="${ASSET["consent.js"]}"></script>`;

/* ------------------------------------------------------------------ */
/* Entidades (schema). Definidas UMA vez; qualquer página referencia por @id. */

export const personId = (key) => `${SITE_URL}/#${key}`;

export function personNode(key) {
  const e = EXPERTS[key];
  return {
    "@type": "Person",
    "@id": personId(key),
    name: e.name,
    ...(e.alternateName ? { alternateName: e.alternateName } : {}),
    description: e.description,
    jobTitle: e.jobTitle,
    knowsAbout: e.knowsAbout,
    url: e.officialUrl,
    sameAs: [e.officialUrl, ...(e.sameAs || [])],
    ...(e.image && IMG[e.image] ? { image: `${SITE_URL}${IMG[e.image]}` } : {}),
  };
}

export const ORG_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

export function siteGraph() {
  return [
    {
      "@type": "Organization",
      "@id": ORG_ID,
      name: SITE_NAME,
      legalName: OPERADOR.nombre,
      url: `${SITE_URL}/`,
      email: OPERADOR.email,
      description: SITE.orgDescription,
    },
    {
      "@type": "WebSite",
      "@id": WEBSITE_ID,
      url: `${SITE_URL}/`,
      name: SITE_NAME,
      inLanguage: SITE_LANG,
      publisher: { "@id": ORG_ID },
    },
  ];
}

export function faqGraph(url, faq) {
  return {
    "@type": "FAQPage",
    "@id": `${url}#faq`,
    mainEntity: faq.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function breadcrumbGraph(items) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map(([name, path], i) => ({
      "@type": "ListItem",
      position: i + 1,
      name,
      item: `${SITE_URL}${path}`,
    })),
  };
}

/* ------------------------------------------------------------------ */
/* Helpers de marcação */

/* Link de afiliado rastreado. `key` = chave de LINKS (vai ao GA4 como offer);
   `source` = posição do CTA (vai como cta_source, NUNCA "source"). */
export function affLink(key, source, label, cls = "btn-acc") {
  return `<a href="${hrefAttr(key, source)}" class="${cls}" rel="sponsored noopener" target="_blank" data-ga-event="affiliate_click" data-ga-offer="${key}" data-ga-source="${source}">${label}</a>`;
}

export function faqSection(faq, heading = T.faq) {
  return `    <section class="section section-alt" id="faq">
      <div class="container narrow">
        <h2>${heading}</h2>
        <div class="faq-list">
${faq
  .map(
    (f) => `          <details>
            <summary><h3>${f.q}</h3></summary>
            <p>${f.a}</p>
          </details>`
  )
  .join("\n")}
        </div>
      </div>
    </section>`;
}

export const MARCA = MARCA_SVG;
export const MARCA_NOME = `<span>${SITE.nameHtml}</span>`;

/* Rodapé: ÚNICO lugar do aviso de afiliado (regra do modelo). */
export function siteFooter(nav = []) {
  const links = [...nav, ...LEGAL_NAV].map(([href, label]) => `<a href="${href}">${label}</a>`).join("\n        ");
  return `<footer class="site-footer">
  <div class="container foot-in">
    <a href="/" class="brand" aria-label="${T.homeOf(SITE_NAME)}">
      ${MARCA}
      ${MARCA_NOME}
    </a>
    <nav class="foot-nav" aria-label="${T.footerNav}">
        ${links}${links ? "\n        " : ""}<button type="button" class="foot-link" data-cookie-settings>${T.cookieSettings}</button>
    </nav>
    <p class="disclosure"><strong>${T.disclosureLabel}:</strong> ${SITE.footerDisclosure}${SITE.amazon ? ` ${T.amazon}` : ""}</p>
    <p class="fineprint">${SITE.fineprint}</p>
  </div>
</footer>`;
}

/* ------------------------------------------------------------------ */
/* <head> comum */

export function head({ slug, title, description, jsonLd = [], noindex = false, ogType = "website", extraHead = "", ogImage = "" }) {
  ogImage = ogImage || IMG[SITE.ogImage] || "";
  const canonical = `${SITE_URL}${slug ? `/${slug}/` : "/"}`;
  return `<meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="${SITE_THEME_COLOR}">
  ${FAVICON}
  <title>${title}</title>
  <meta name="description" content="${description}">
  <link rel="canonical" href="${canonical}">
  <meta name="robots" content="${noindex ? "noindex, follow" : "index, follow, max-image-preview:large, max-snippet:-1"}">
  <meta property="og:type" content="${ogType}">
  <meta property="og:url" content="${canonical}">
  <meta property="og:site_name" content="${SITE_NAME}">
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${description}">
  <meta property="og:locale" content="${SITE.locale}">
  ${ogImage ? `<meta property="og:image" content="${SITE_URL}${ogImage}">
  ` : ""}<meta name="twitter:card" content="${ogImage ? "summary_large_image" : "summary"}">
  <meta name="twitter:title" content="${title}">
  <meta name="twitter:description" content="${description}">
  ${ogImage ? `<meta name="twitter:image" content="${SITE_URL}${ogImage}">
  ` : ""}${FONTS}
  <link rel="stylesheet" href="${ASSET["review.css"]}">
  ${extraHead}
  ${ANALYTICS}
  <script type="application/ld+json">
${JSON.stringify({ "@context": "https://schema.org", "@graph": jsonLd }, null, 2)}
  </script>`;
}

export function siteHeader(current) {
  const links = NAV.map(
    ([href, label]) => `<a href="${href}"${href === current ? ' aria-current="page"' : ""}>${label}</a>`
  ).join("\n        ");
  return `<header class="v2-header">
  <div class="v2-wrap v2-header-in">
    <a href="/" class="v2-brand" aria-label="${T.homeOf(SITE_NAME)}">
      ${MARCA}
      ${MARCA_NOME}
    </a>
    <nav class="v2-nav" aria-label="${T.navMain}">
        ${links}
    </nav>
    <details class="v2-mnav">
      <summary aria-label="${T.openMenu}">
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M3 5.5h14M3 10h14M3 14.5h14" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
      </summary>
      <div class="v2-mnav-panel" role="navigation" aria-label="${T.menu}">
        ${links}
      </div>
    </details>
  </div>
</header>`;
}

export function crumbsHtml(crumbs = []) {
  if (!crumbs.length) return "";
  const parts = crumbs
    .map(([name, path], i) =>
      i === crumbs.length - 1 ? `<span aria-current="page">${name}</span>` : `<a href="${path}">${name}</a>`
    )
    .join(`<span class="sep" aria-hidden="true">›</span>`);
  return `<nav class="v2-crumbs" aria-label="${T.breadcrumb}">${parts}</nav>`;
}

/* Página simples (hub, sobre, legais): cabeçalho, breadcrumb, conteúdo, rodapé. */
export function reviewPage({ slug, title, description, jsonLd = [], body, noindex, footerNav = [], finalidade = "", ogImage = "", crumbs = [] }) {
  return `<!DOCTYPE html>
<html lang="${SITE_LANG}">
<head>
  ${finalidade ? `<!-- FINALIDADE: ${finalidade} -->\n  ` : ""}${head({ slug, title, description, jsonLd, noindex, ogType: "article", ogImage, extraHead: `<link rel="stylesheet" href="${ASSET["v2.css"]}">` })}
</head>
<body class="v2">
${siteHeader(`/${slug}/`)}
<div class="v2-wrap">${crumbsHtml(crumbs)}</div>
<main id="top" class="review v2-simple">
${body}
</main>
${siteFooter(footerNav)}
</body>
</html>
`;
}
