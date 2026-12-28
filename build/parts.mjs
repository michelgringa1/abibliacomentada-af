/* Peças compartilhadas pelas páginas de conteúdo. */

import { SITE_URL, SITE_LANG, REVISADO, siteGraph, breadcrumbGraph, affLink, reviewPage, T } from "./shell.mjs";

export const arrow = `<svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M2 8h11M9 4l4 4-4 4" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

/* Caixa de CTA com link de afiliado (sem aviso de afiliado: ele vive no rodapé). */
export function ctaBox(key, source, label, note = "") {
  return `<div class="cta-box">
          ${affLink(key, source, `${label} ${arrow}`)}${note ? `\n          <span class="cta-note">${note}</span>` : ""}
        </div>`;
}

/* Página de conteúdo simples (hub, sobre): WebPage + BreadcrumbList + schema extra. */
export function contentPage({ slug, title, description, jsonLd = [], body, finalidade, ogImage, crumbs, type = "WebPage", datePublished = "2026-01-01" }) {
  const url = `${SITE_URL}/${slug}/`;
  const graph = [
    ...siteGraph(),
    {
      "@type": type,
      "@id": `${url}#webpage`,
      url,
      name: title,
      description,
      inLanguage: SITE_LANG,
      isPartOf: { "@id": `${SITE_URL}/#website` },
      breadcrumb: { "@id": `${url}#breadcrumb` },
      datePublished: `${datePublished}T09:00:00+00:00`,
      dateModified: `${datePublished}T09:00:00+00:00`,
    },
    { ...breadcrumbGraph(crumbs), "@id": `${url}#breadcrumb` },
    ...jsonLd,
  ];
  return reviewPage({ slug, title, description, jsonLd: graph, body, footerNav: [["/", T.home]], finalidade, ogImage, crumbs });
}

export const hero = ({ eyebrow, h1, lead, ctaHtml = "", meta = "" }) => `    <section class="page-hero">
      <div class="container narrow">
        <p class="eyebrow">${eyebrow}</p>
        <h1>${h1}</h1>
        <p class="lead">${lead}</p>${ctaHtml ? `\n        <div class="cta-row" style="margin-top:1.6rem;display:flex;gap:0.8rem;flex-wrap:wrap">\n          ${ctaHtml}\n        </div>` : ""}${meta ? `\n        <p class="hero-meta">${meta}</p>` : ""}
      </div>
    </section>`;

export const lastReview = () => `${T.lastReview}: ${REVISADO}.`;
