/* Perfil do professor Rodrigo Silva (ProfilePage).
   Fatos conferidos em abibliacomentadaoficial.com.br em 28/12/2026. */

import { SITE_URL, personNode, personId, faqGraph, IMG, PAGE, EXPERTS } from "./shell.mjs";
import { ctaBox } from "./parts.mjs";
import { editorialPage } from "./editorial.mjs";

const KEY = "rodrigo-silva";
const E = EXPERTS[KEY];
const SLUG = PAGE.experto.slice(1, -1);
const URL_PAGE = `${SITE_URL}${PAGE.experto}`;
const FECHA = "28 de dezembro de 2026";

const FAQ = [
  { q: "Quem é Rodrigo Silva?", a: "Rodrigo Silva é doutor em Teologia Bíblica e em Arqueologia Clássica (USP), com pós-doutorado em Arqueologia Bíblica pela Andrews University. Apresenta o programa Evidências, da TV Novo Tempo, dirige o Museu de Arqueologia Bíblica e é o mentor de A Bíblia Comentada." },
  { q: "Qual é o curso do Rodrigo Silva?", a: "É A Bíblia Comentada, plataforma de estudo bíblico do UNASP com o professor como mentor. Traz comentários versículo por versículo, aulas em vídeo, Hebraico, Grego, Arqueologia e aplicativo com IA, a partir de R$ 9,90 por mês." },
  { q: "Quais livros Rodrigo Silva escreveu?", a: "Entre eles estão O Ceticismo da Fé, A Bíblia de Alef a Ômega, a Enciclopédia Histórica da Vida de Jesus e Maria Madalena." },
  { q: "O curso do Rodrigo Silva é confiável?", a: "Sim. A plataforma é do UNASP (Instituto Adventista de Ensino), passa de 30.000 alunos e tem 7 dias de garantia incondicional." },
  { q: "Este site é do Rodrigo Silva?", a: "Não. Este é um site independente. Usamos o nome apenas para identificar de quem falamos. A assinatura é feita na página oficial da plataforma." },
];

const foto = E.image && IMG[E.image] ? `<img src="${IMG[E.image]}" width="600" height="752" alt="Professor Rodrigo Silva" decoding="async">` : "";

const PROSE = `        <h2>Quem é Rodrigo Silva?</h2>
        <div class="perfil-card">
          ${foto}
          <div>
            <span class="perfil-tag">Teologia e Arqueologia</span>
            <h3>Dr. Rodrigo Silva</h3>
            <p>O professor que aproxima a Bíblia da história e da arqueologia para quem quer entender o que está lendo.</p>
            <dl>
              <div><dt>Experiência</dt><dd>Mais de 30 anos</dd></div>
              <div><dt>Na TV</dt><dd>Programa Evidências</dd></div>
              <div><dt>Museu</dt><dd>Diretor do MAB</dd></div>
            </dl>
          </div>
        </div>
        <p>Rodrigo Silva é um dos nomes mais conhecidos do Brasil quando o assunto é Arqueologia Bíblica. Teólogo, filósofo e arqueólogo, ele construiu uma carreira em que a pesquisa acadêmica e a sala de aula andam juntas, e ficou conhecido do grande público por explicar temas difíceis com clareza.</p>
        <p>Há mais de 30 anos estuda e ensina as Escrituras. Hoje apresenta o programa <strong>Evidências</strong>, na TV Novo Tempo, dirige o <strong>Museu de Arqueologia Bíblica (MAB)</strong> e é o mentor da plataforma <a href="${PAGE.expertoCurso}">A Bíblia Comentada</a>, onde ensina ao lado de professores mestres e doutores convidados.</p>

        <h2>Qual é a formação de Rodrigo Silva?</h2>
        <p>O currículo publicado na página oficial é o seguinte:</p>
        <ul>
          <li>Graduação em <strong>Teologia</strong> e em <strong>Filosofia</strong>;</li>
          <li>Mestrado em <strong>Teologia Histórica</strong>;</li>
          <li>Doutorado em <strong>Teologia Bíblica</strong> pela Pontifícia Faculdade de Teologia Nossa Senhora da Assunção (São Paulo);</li>
          <li>Doutorado em <strong>Arqueologia Clássica</strong> pela Universidade de São Paulo (USP);</li>
          <li>Pós-doutorado em <strong>Arqueologia Bíblica</strong> pela Andrews University, nos Estados Unidos.</li>
        </ul>
        <p>É uma combinação rara: dois doutorados em áreas que se completam. A Teologia cuida do sentido do texto; a Arqueologia ajuda a enxergar o mundo em que ele foi escrito. Essa mistura é a marca do seu jeito de ensinar.</p>

        <h2>Quais livros Rodrigo Silva escreveu?</h2>
        <p>Rodrigo Silva é autor de diversos livros. Entre os títulos citados na página oficial estão <em>O Ceticismo da Fé</em>, <em>A Bíblia de Alef a Ômega</em>, a <em>Enciclopédia Histórica da Vida de Jesus</em> e <em>Maria Madalena</em>. Os temas passam por fé e razão, pelas línguas e pela formação da Bíblia e por personagens do Novo Testamento vistos no contexto da época.</p>

        <h2>O que é o programa Evidências?</h2>
        <p><strong>Evidências</strong> é o programa apresentado por Rodrigo Silva na TV Novo Tempo. É por ali que muitas pessoas conhecem o trabalho do professor: assuntos da Bíblia vistos pelo ângulo da história e da arqueologia, em linguagem acessível. Quem gosta do programa costuma se sentir em casa nas aulas da plataforma, que têm espaço para aprofundar cada livro com muito mais tempo.</p>

        <h2>Qual é o curso de Rodrigo Silva?</h2>
        <p>O curso em que o professor atua como mentor é <strong>A Bíblia Comentada</strong>, do UNASP. A plataforma traz o Antigo Testamento completo, módulos do Novo Testamento com aula inédita toda semana, cursos de Hebraico, Grego e Arqueologia Bíblica na assinatura completa, séries especiais, aplicativo com inteligência artificial e uma comunidade de alunos.</p>
        <p>São dois caminhos: o <strong>Plano Essencial</strong>, por R$ 9,90 por mês, para ler e entender a Bíblia no dia a dia, e a <strong>assinatura completa</strong>, anual (12x de R$ 59,90 ou R$ 599,00 à vista) ou mensal (R$ 64,90), para estudar a fundo. Os dois contam com 7 dias de garantia.</p>
        ${ctaBox("biblia-comentada", "perfil_curso", "Conhecer o curso do Rodrigo Silva", "Planos a partir de R$ 9,90 por mês")}

        <h2>Vale a pena estudar com Rodrigo Silva?</h2>
        <p>Vale. Quem busca um professor com base acadêmica sólida e capacidade de explicar encontra os dois aqui. Os depoimentos na página oficial elogiam a didática, a profundidade e o contexto histórico das aulas, e a plataforma já passa de 30.000 alunos.</p>
        <div class="proscons">
          <div>
            <h3>O que mais nos agrada</h3>
            <ul>
              <li>Dois doutorados, em Teologia e em Arqueologia</li>
              <li>Mais de 30 anos de experiência</li>
              <li>Didática conhecida do programa Evidências</li>
              <li>Autor de livros sobre fé, Bíblia e história</li>
              <li>Mentor de uma plataforma com mais de 30.000 alunos</li>
            </ul>
          </div>
          <div>
            <h3>Pontos a considerar</h3>
            <ul>
              <li>O olhar arqueológico prende tanto que dá vontade de ver todas as aulas</li>
              <li>Vale reservar um horário fixo na semana para estudar</li>
              <li>Os temas de línguas originais pedem um pouco mais de atenção</li>
              <li>Os cursos completos ficam na assinatura anual ou mensal</li>
              <li>O curso está em expansão, com novidades toda semana</li>
            </ul>
          </div>
        </div>`;

export const perfilPage = editorialPage({
  slug: SLUG,
  title: "Rodrigo Silva arqueólogo: quem é, formação, livros e curso",
  description: "Quem é o professor Rodrigo Silva: dois doutorados, programa Evidências, Museu de Arqueologia Bíblica, livros e o curso A Bíblia Comentada.",
  pageType: "ProfilePage",
  mainEntity: personId(KEY),
  jsonLd: [personNode(KEY), faqGraph(URL_PAGE, FAQ)],
  crumbs: [["Início", "/"], ["Análise", PAGE.hub], [E.name, PAGE.experto]],
  finalidade: "Conteudo. Perfil do professor.",
  datePublished: "2026-12-28",
  dateModified: "2026-12-28",
  fechaTexto: FECHA,
  badge: { img: foto, name: E.name, role: "Teólogo e arqueólogo" },
  h1: "Rodrigo Silva: quem é o professor de A Bíblia Comentada",
  answer: "Rodrigo Silva é doutor em Teologia Bíblica e em Arqueologia Clássica (USP), com pós-doutorado pela Andrews University. Apresenta o programa Evidências, dirige o Museu de Arqueologia Bíblica e é o mentor do curso A Bíblia Comentada, que passa de 30.000 alunos.",
  urgencia: null,
  verify: [
    ["ok", "Doutor em Teologia Bíblica", "Faculdade N. S. da Assunção (SP)"],
    ["ok", "Doutor em Arqueologia Clássica", "Universidade de São Paulo"],
    ["ok", "Pós-doutorado nos EUA", "Andrews University"],
    ["ok", "Mais de 30 anos", "De experiência reconhecida"],
    ["ok", "Programa Evidências", "TV Novo Tempo"],
    ["ok", "Diretor do MAB", "Museu de Arqueologia Bíblica"],
  ],
  facts: [
    ["Nome", "Rodrigo Silva"],
    ["Atuação", "Teólogo, arqueólogo e professor"],
    ["Doutorados", "Teologia Bíblica e Arqueologia Clássica"],
    ["Na TV", "Evidências (TV Novo Tempo)"],
    ["Museu", "Diretor do MAB"],
    ["Curso", `<a href="${PAGE.expertoCurso}">A Bíblia Comentada</a>`],
  ],
  prose: PROSE,
  faq: FAQ,
  sources: [[E.officialUrl, "Página oficial de A Bíblia Comentada", "Currículo, livros, programa e depoimentos."]],
  sourcesNote: `Informações conferidas em ${FECHA}.`,
  aside: {
    title: "Rodrigo Silva em números",
    facts: [
      ["Experiência", "Mais de 30 anos"],
      ["Doutorados", "2"],
      ["Alunos na plataforma", "Mais de 30.000"],
    ],
    note: "Mentor de A Bíblia Comentada",
  },
  cta: { key: "biblia-comentada", label: "Ver o curso", asideSource: "perfil_ficha", barSource: "perfil_barra" },
  bar: { title: "Curso do Rodrigo Silva", sub: "A partir de R$ 9,90/mês", button: "Ver planos" },
});

export { SLUG as PERFIL_SLUG };
