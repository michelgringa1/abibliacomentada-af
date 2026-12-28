/* Home = portal: abertura, painel de situação (STATUS: atualizar junto com as
   páginas), o professor, todas as análises (ITEMS do hub) e FAQ. */

import { SITE_URL, SITE_LANG, ASSET, REVISADO, head, siteGraph, personNode, faqGraph, siteHeader, siteFooter, IMG, PAGE, EXPERTS, T } from "./shell.mjs";
import { arrow } from "./parts.mjs";
import { ITEMS } from "./page-site.mjs";

const TITLE = "A Bíblia Comentada: análise do curso do Rodrigo Silva";
const DESCRIPTION = "Guia independente sobre A Bíblia Comentada: planos a partir de R$ 9,90/mês, conteúdo, garantia e quem é o professor Rodrigo Silva.";

const FAQ = [
  { q: "O que é A Bíblia Comentada?", a: "É a plataforma de estudo bíblico do UNASP com mentoria do professor Rodrigo Silva: comentários versículo por versículo, aulas em vídeo, aplicativo com IA e comunidade de alunos." },
  { q: "Por onde eu começo?", a: "Leia a análise completa para comparar os planos. Se quiser começar gastando pouco, o Essencial custa R$ 9,90 por mês e tem 7 dias de garantia." },
];

/* [href, nome, subtítulo, estado ok|warn|no, chip] */
const STATUS = [
  [PAGE.expertoCurso, "Plano Essencial", "Assinatura mensal", "ok", "R$ 9,90/mês"],
  [PAGE.expertoCurso, "Assinatura anual", "Cursos em vídeo e certificado", "ok", "12x R$ 59,90"],
  [PAGE.expertoCurso, "Assinatura mensal", "Completa, sem fidelidade", "ok", "R$ 64,90/mês"],
];

const experts = Object.entries(EXPERTS)
  .map(
    ([k, e]) => `        <article class="h-expert">
          <div class="h-expert-top">
            ${e.image && IMG[e.image] ? `<a href="${PAGE.experto}" class="h-photo"><img src="${IMG[e.image]}" width="120" height="120" alt="${e.name}" decoding="async"></a>` : ""}
            <div><h3><a href="${PAGE.experto}">${e.name}</a></h3><p>${e.jobTitle}</p></div>
          </div>
          <p>Doutor em Teologia e em Arqueologia, apresentador do programa Evidências e diretor do Museu de Arqueologia Bíblica. É o mentor de A Bíblia Comentada, com mais de 30 anos de experiência.</p>
          <div class="h-expert-links">
            <a href="${PAGE.experto}" class="btn-acc">Quem é Rodrigo Silva ${arrow}</a>
          </div>
        </article>`
  )
  .join("\n");

export const homePage = `<!DOCTYPE html>
<html lang="${SITE_LANG}">
<head>
  ${head({ slug: "", title: TITLE, description: DESCRIPTION, jsonLd: [...siteGraph(), ...Object.keys(EXPERTS).map(personNode), faqGraph(`${SITE_URL}/`, FAQ)], extraHead: `<link rel="stylesheet" href="${ASSET["v2.css"]}">` })}
</head>
<body class="v2 v2-home">
${siteHeader("/")}
<main>
  <section class="h-hero">
    <div class="v2-wrap h-hero-grid">
      <div>
        <p class="v2-label">Guia independente de estudo bíblico</p>
        <h1>A Bíblia Comentada: entenda a Bíblia com o professor Rodrigo Silva</h1>
        <p class="h-lead">Comentários versículo por versículo, aulas em vídeo, Arqueologia, Hebraico, Grego e aplicativo com IA. Veja o que está incluso, quanto custa e qual plano combina com você.</p>
        <div class="h-btns"><a href="${PAGE.expertoCurso}" class="btn-acc">Ler a análise completa ${arrow}</a></div>
      </div>
      <aside class="h-status" aria-label="Planos hoje">
        <p class="v2-label">Planos hoje</p>
        <ul>
${STATUS.map(([href, name, sub, st, txt]) => `          <li><a href="${href}"><span class="h-st-name"><b>${name}</b><small>${sub}</small></span><span class="h-chip h-chip-${st}">${txt}</span></a></li>`).join("\n")}
        </ul>
        <p class="v2-small">${T.lastReview}: ${REVISADO}.</p>
      </aside>
    </div>
  </section>

  <section class="h-section" id="professor">
    <div class="v2-wrap">
      <div class="h-head"><h2>Quem ensina</h2></div>
      <div class="h-experts">
${experts}
      </div>
    </div>
  </section>

  <section class="h-section h-section-tint">
    <div class="v2-wrap">
      <div class="h-head"><h2>Nossas análises</h2></div>
      <div class="hub-grid">
${ITEMS.map((i) => `        <a class="hub-card" href="${i.href}"><span class="hub-tag">${i.tag}</span><h3>${i.title}</h3><p class="hub-status">${i.status}</p><p>${i.text}</p><span class="hub-more">${arrow}</span></a>`).join("\n")}
      </div>
    </div>
  </section>

  <section class="h-section h-section-tint" id="faq">
    <div class="v2-wrap h-narrow">
      <div class="h-head"><h2>${T.faq}</h2></div>
      <div class="faq-list">
${FAQ.map((f) => `        <details><summary><h3>${f.q}</h3></summary><p>${f.a}</p></details>`).join("\n")}
      </div>
    </div>
  </section>
</main>
${siteFooter([["#faq", T.faq]])}
</body>
</html>
`;
