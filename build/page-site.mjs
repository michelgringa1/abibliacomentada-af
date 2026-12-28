/* Hub (/analise/) e Sobre (/sobre/).
   /sobre/ é o ÚNICO lugar que explica o método. */

import { SITE_URL, SITE_NAME, REVISADO, PAGE, OPERADOR } from "./shell.mjs";
import { arrow, hero, contentPage } from "./parts.mjs";

export const ITEMS = [
  { href: PAGE.expertoCurso, tag: "Curso", title: "A Bíblia Comentada: vale a pena?", status: "A partir de R$ 9,90/mês", text: "Planos, conteúdo, aplicativo, garantia de 7 dias e opiniões dos alunos." },
  { href: PAGE.experto, tag: "Perfil", title: "Rodrigo Silva: quem é o professor", status: "Teólogo e arqueólogo", text: "Formação, livros, programa Evidências e o curso em que é mentor." },
];

const HUB_URL = `${SITE_URL}${PAGE.hub}`;
const HUB_TITLE = "Análise de A Bíblia Comentada e do professor Rodrigo Silva";

export const hubPage = contentPage({
  slug: PAGE.hub.slice(1, -1),
  title: "A Bíblia Comentada e Rodrigo Silva: análises",
  description: "Todas as nossas análises sobre A Bíblia Comentada e o professor Rodrigo Silva: planos, preços, conteúdo, garantia e trajetória.",
  type: "CollectionPage",
  jsonLd: [
    {
      "@type": "ItemList",
      "@id": `${HUB_URL}#list`,
      name: HUB_TITLE,
      itemListElement: ITEMS.map((i, n) => ({ "@type": "ListItem", position: n + 1, name: i.title, url: `${SITE_URL}${i.href}` })),
    },
  ],
  body: `${hero({ eyebrow: `Análises · ${REVISADO}`, h1: HUB_TITLE, lead: "Comece pela análise do curso para comparar os planos, ou conheça primeiro a trajetória de quem ensina." })}
    <section class="section">
      <div class="container">
        <div class="hub-grid">
${ITEMS.map(
  (i) => `          <a class="hub-card" href="${i.href}">
            <span class="hub-tag">${i.tag}</span>
            <h2>${i.title}</h2>
            <p class="hub-status">${i.status}</p>
            <p>${i.text}</p>
            <span class="hub-more">Ler mais ${arrow}</span>
          </a>`
).join("\n")}
        </div>
      </div>
    </section>`,
  crumbs: [["Início", "/"], ["Análise", PAGE.hub]],
  finalidade: "Conteudo. Hub.",
});

export const sobrePage = contentPage({
  slug: PAGE.sobre.slice(1, -1),
  title: `Sobre nós | ${SITE_NAME}`,
  description: "Quem faz este guia independente sobre A Bíblia Comentada, como cada página é elaborada e como o site se financia.",
  type: "AboutPage",
  body: `${hero({ eyebrow: SITE_NAME, h1: "Sobre este guia", lead: "Um guia independente, em português, para quem quer decidir com calma como estudar a Bíblia online." })}
    <section class="section">
      <div class="container narrow prose">
        <h2>O que fazemos</h2>
        <p>Reunimos em um só lugar o que é preciso saber sobre A Bíblia Comentada e sobre o professor Rodrigo Silva: o que o curso ensina, quanto custa cada plano, como funciona a garantia e por onde começar.</p>
        <h2>Quem está por trás</h2>
        <p>Este é um projeto editorial de ${OPERADOR.nombre}. Não somos o site oficial da plataforma, do UNASP nem do professor Rodrigo Silva.</p>
        <h2>Como elaboramos cada página</h2>
        <p>Partimos das informações publicadas na página oficial (planos, preços, conteúdo, garantia e currículo) e das opiniões tornadas públicas pelos alunos. Os preços levam a data em que foram conferidos. As páginas não são o relato de uma experiência pessoal como aluno, e por isso não publicamos nota própria.</p>
        <h2>Como o site se financia</h2>
        <p>Alguns links são de afiliado. Se você assinar por um deles, podemos receber uma comissão, sem custo adicional para você. Os detalhes estão no <a href="/aviso-de-afiliado/">aviso de afiliado</a>.</p>
      </div>
    </section>`,
  crumbs: [["Início", "/"], ["Sobre nós", PAGE.sobre]],
  finalidade: "Institucional.",
});
