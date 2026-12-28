/* Modelo EDITORIAL padrão (skill pagina-afiliado): cabeçalho com menu e breadcrumb,
   selo de urgência, resposta rápida, destaques só com ✔, ficha técnica, coluna lateral
   com CTA e índice, barra fixa no celular. Estilos em build/shared/v2.css (body.v2).
   Textos fixos da interface vêm de i18n.mjs. */

import {
  SITE_URL,
  SITE_NAME,
  SITE_LANG,
  ASSET,
  MARCA,
  MARCA_NOME,
  head,
  siteGraph,
  breadcrumbGraph,
  affLink,
  siteFooter,
  siteHeader,
  crumbsHtml,
  T,
  PAGE,
} from "./shell.mjs";

const slugify = (t) =>
  t
    .replace(/<[^>]+>/g, "")
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 60);

const isoDateTime = (d) => (/^\d{4}-\d{2}-\d{2}$/.test(d) ? `${d}T09:00:00+02:00` : d);

const plain = (h) => h.replace(/<[^>]+>/g, " ").replace(/&[a-z]+;/g, " ").replace(/\s+/g, " ").trim();

const ICON = {
  ok: `<svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8.5l3.2 3.2L13 5" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  no: `<svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 4l8 8M12 4l-8 8" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg>`,
  warn: `<svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true"><path d="M8 3.5v5.5M8 12v.5" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg>`,
};

/* Pagina editorial completa. */
export function editorialPage(o) {
  const url = `${SITE_URL}/${o.slug}/`;

  /* ids en los H2 del articulo para el indice */
  const toc = [];
  const prose = o.prose.replace(/<h2>([\s\S]*?)<\/h2>/g, (m, t) => {
    const id = slugify(t);
    toc.push([id, plain(t)]);
    return `<h2 id="${id}">${t}</h2>`;
  });
  toc.push(["preguntas-frecuentes", T.faq], ["fuentes", T.sources]);

  const words = plain(prose + o.faq.map((f) => f.q + " " + f.a).join(" ")).split(" ").length;
  const minutes = Math.max(1, Math.round(words / 220));


  const verify = o.verify
    .map(
      ([state, label, detail]) => `<li class="v-${state}"><span class="v-ico">${ICON[state]}</span><span><b>${label}</b>${detail ? `<small>${detail}</small>` : ""}</span></li>`
    )
    .join("\n          ");

  const tocHtml = toc.map(([id, t]) => `<li><a href="#${id}">${t}</a></li>`).join("\n            ");

  const jsonLd = [
    ...siteGraph(),
    {
      "@type": o.pageType || "WebPage",
      "@id": `${url}#webpage`,
      ...(o.mainEntity ? { mainEntity: { "@id": o.mainEntity } } : {}),
      url,
      name: o.title,
      description: o.description,
      inLanguage: SITE_LANG,
      isPartOf: { "@id": `${SITE_URL}/#website` },
      breadcrumb: { "@id": `${url}#breadcrumb` },
      /* Fecha con hora: el GSC marca "Invalid datetime value" en ProfilePage si va sola. */
      datePublished: isoDateTime(o.datePublished),
      dateModified: isoDateTime(o.dateModified),
    },
    { ...breadcrumbGraph(o.crumbs), "@id": `${url}#breadcrumb` },
    ...o.jsonLd,
  ];

  return `<!DOCTYPE html>
<html lang="${SITE_LANG}">
<head>
  ${o.finalidade ? `<!-- FINALIDADE: ${o.finalidade} -->\n  ` : ""}${head({
    slug: o.slug,
    title: o.title,
    description: o.description,
    jsonLd,
    ogType: "article",
    ogImage: o.ogImage,
    extraHead: `<link rel="stylesheet" href="${ASSET["v2.css"]}">`,
  })}
</head>
<body class="v2">
${siteHeader(`/${o.slug}/`)}

<div class="v2-wrap">
  ${crumbsHtml(o.crumbs)}

  <header class="v2-hero">
    <div class="v2-badge">
      ${o.badge.img}
      <span><b>${o.badge.name}</b><small>${o.badge.role}</small></span>
    </div>
    <h1>${o.h1}</h1>
    <p class="v2-meta">
      <span>${T.reviewedOn} <time datetime="${o.dateModified}">${o.fechaTexto}</time></span>
      <span>${T.by} <a href="${PAGE.sobre}">${SITE_NAME}</a></span>
      <span>${T.minRead(minutes)}</span>
      <span>${T.nSources(o.sources.length)}</span>
    </p>
  </header>

  <div class="v2-layout">
    <article class="v2-article">
      ${o.urgencia ? `<div class="v2-urgencia" role="note"><strong>${o.urgencia.title}</strong><span>${o.urgencia.text}</span></div>` : ""}
      <div class="v2-answer">
        <p class="v2-label">${T.quickAnswer}</p>
        <p>${o.answer}</p>
      </div>

      <section class="v2-verify" aria-labelledby="destacado">
        <div class="v2-verify-head">
          <h2 id="destacado" class="v2-h-small">${T.highlights}</h2>
        </div>
        <ul>
          ${verify}
        </ul>${o.verifyNote ? `
        <p class="v2-verify-note">${o.verifyNote}</p>` : ""}
      </section>

      <details class="v2-toc-mobile">
        <summary>${T.tocMobile}</summary>
        <ol>
            ${tocHtml}
        </ol>
      </details>

      ${o.facts && o.facts.length ? `<section class="v2-facts" aria-label="${T.facts}">
        <h2 class="v2-h-small">${T.facts}</h2>
        <table>
          <tbody>
${o.facts.map(([k, v]) => `            <tr><th scope="row">${k}</th><td>${v}</td></tr>`).join("\n")}
          </tbody>
        </table>
      </section>` : ""}

      <div class="v2-prose">
${prose}

        <h2 id="preguntas-frecuentes">${T.faq}</h2>
        <div class="faq-list">
${o.faq
  .map(
    (f) => `          <details>
            <summary><h3>${f.q}</h3></summary>
            <p>${f.a}</p>
          </details>`
  )
  .join("\n")}
        </div>

        <h2 id="fuentes">${T.sourcesTitle}</h2>
        <p>${o.sourcesNote}</p>
        <ul class="sources">
${o.sources.map(([href, label, desc]) => `          <li><a href="${href}" rel="noopener">${label}</a>${desc ? `, ${desc}` : ""}</li>`).join("\n")}
        </ul>
        <p class="v2-small">${T.lastReview}: ${o.fechaTexto}. ${T.notAdvice}</p>
      </div>
    </article>

    <aside class="v2-aside">
      <div class="v2-sticky">
        <div class="v2-card v2-ficha">
          <p class="v2-label">${o.aside.title}</p>
          <dl>
${o.aside.facts.map(([k, v]) => `            <div><dt>${k}</dt><dd>${v}</dd></div>`).join("\n")}
          </dl>
          ${affLink(o.cta.key, o.cta.asideSource, o.cta.label, "btn-acc")}${o.cta2 ? `
          ${affLink(o.cta2.key, o.cta2.source, o.cta2.label, "btn-ghost")}` : ""}
          <p class="v2-small">${o.aside.note}</p>
        </div>
        <nav class="v2-card v2-toc" aria-label="${T.onThisPage}">
          <p class="v2-label">${T.onThisPage}</p>
          <ol>
            ${tocHtml}
          </ol>
        </nav>
      </div>
    </aside>
  </div>
</div>

<div class="v2-bar" role="complementary" aria-label="${T.quickAccess}">
  <span><b>${o.bar.title}</b><small>${o.bar.sub}</small></span>
  ${affLink(o.cta.key, o.cta.barSource, o.bar.button, "btn-acc")}
</div>

${siteFooter([["/", T.home]])}
</body>
</html>
`;
}
