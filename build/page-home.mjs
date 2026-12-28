/* Home = página de venda no formato da página oficial (pedido do Michel, 28/12/2026).
   Textos nossos; fatos e preços conferidos em abibliacomentadaoficial.com.br em 28/12/2026. */

import { SITE_URL, SITE_LANG, SITE_NAME, ASSET, head, siteGraph, personNode, faqGraph, siteFooter, affLink, IMG, PAGE, EXPERTS, T } from "./shell.mjs";
import { arrow } from "./parts.mjs";

const TITLE = "A Bíblia Comentada com Rodrigo Silva: assine a partir de R$ 9,90";
const DESCRIPTION = "Estude a Bíblia com o professor Rodrigo Silva: aulas em vídeo, comentários e app com IA. A partir de R$ 9,90/mês, com 7 dias de garantia.";

const FAQ = [
  { q: "O que é A Bíblia Comentada?", a: "É a plataforma de estudo bíblico do UNASP com mentoria do professor Rodrigo Silva: aulas em vídeo, comentários versículo por versículo, aplicativo com IA e comunidade de alunos." },
  { q: "Quanto custa?", a: "O Plano Essencial custa R$ 9,90 por mês. A assinatura anual sai por 12x de R$ 59,90 ou R$ 599,00 à vista, e a mensal completa por R$ 64,90 por mês." },
  { q: "Quais as formas de pagamento?", a: "O plano anual é pago no cartão de crédito em até 12 vezes. Na assinatura mensal dá para pagar no Pix ou no cartão." },
  { q: "Quando recebo o acesso?", a: "Imediatamente após a aprovação da compra. Chega um e-mail com o link, o login e a senha da área de membros." },
  { q: "Onde assisto às aulas?", a: "As aulas são gravadas e você assiste no computador, no celular ou no tablet." },
  { q: "As aulas já estão todas prontas?", a: "O Antigo Testamento está completo e o Novo Testamento está sendo estudado agora, com uma aula inédita por semana, até chegar ao Apocalipse." },
  { q: "Tenho garantia?", a: "Sim, 7 dias de garantia incondicional. Se não gostar, peça o reembolso dentro do prazo." },
  { q: "Posso cancelar?", a: "Os planos mensais podem ser cancelados a qualquer momento. A assinatura anual tem renovação automática a cada ano." },
];

const img = (file, w, h, alt, cls = "", lazy = true) =>
  IMG[file] ? `<img src="${IMG[file]}" width="${w}" height="${h}" alt="${alt}"${cls ? ` class="${cls}"` : ""} decoding="async"${lazy ? ' loading="lazy"' : ""}>` : "";

const cta = (posicao, label, cls = "lp-btn") => affLink("biblia-comentada", posicao, `${label} ${arrow}`, cls);

const DORES = [
  "Trava diante de uma passagem difícil e segue a leitura sem entender",
  "Já viu muito conteúdo raso que não responde às suas perguntas",
  "Começou a estudar sozinho várias vezes e parou no meio do caminho",
];

const SERIES = [
  ["serie-rotas-biblicas.webp", "Série Rotas Bíblicas"],
  ["serie-daguesh.webp", "Série O Daguesh"],
  ["serie-santuario-e-o-juizo.webp", "Série O Santuário e o Juízo"],
  ["serie-professias-sidom.webp", "Série sobre as profecias de Sidom"],
  ["serie-investindo.webp", "Série Investindo"],
  ["serie-semana-perdao.webp", "Série Semana do Perdão"],
  ["serie-trauma.webp", "Série sobre trauma"],
];

const CONTEUDO = [
  ["mockup-antigo-testamento.webp", 650, 428, "Antigo Testamento completo", "De Gênesis a Malaquias, aulas de professores universitários e especialistas, incluindo o professor Rodrigo Silva. Você começa pelo livro que quiser."],
  ["mockup-novo-testamento.webp", 600, 384, "Novo Testamento, com aula nova toda semana", "Já estão disponíveis os módulos de Evangelhos Sinóticos, Mateus, Romanos e Atos dos Apóstolos, além de séries especiais. O caminho segue até o Apocalipse."],
  ["mockup-app.webp", 600, 305, "Aplicativo exclusivo com inteligência artificial", "Bíblia em áudio, busca por voz, devocionais, comentários e uma IA especializada para tirar dúvidas na hora. Hebraico, Grego e séries como A Bíblia e o Dinheiro entram na assinatura completa."],
];

const DESTAQUES = [
  ["Profundidade", "As aulas vão além da leitura de superfície e explicam o que há por trás de cada passagem."],
  ["Didática", "Temas difíceis em uma linguagem que dá para acompanhar, mesmo para quem está começando."],
  ["Contexto histórico", "Arqueologia e história mostram o mundo em que o texto foi escrito, e a leitura ganha sentido."],
];

const COMPLETO = ["Tudo do Plano Essencial", "Cursos em vídeo sobre os livros da Bíblia", "Hebraico Bíblico", "Grego Bíblico", "A Bíblia e o Dinheiro", "Arqueologia Bíblica", "Séries e produções especiais", "Certificado de conclusão"];

const PLANOS = [
  { nome: "Plano Essencial", preco: "R$ 9,90", sufixo: "/mês", nota: "Cobrança mensal. Cancele quando quiser.", itens: ["Primeira aula grátis de todos os cursos", "Bíblia em áudio", "Busca por voz", "Devocionais diários", "Comentários versículo por versículo", "IA especializada", "Áudios e meditações offline", "Planos de estudo temáticos"], pos: "home_essencial", botao: "Assinar o Essencial" },
  { nome: "Assinatura Anual", preco: "R$ 59,90", prefixo: "12x", nota: "ou R$ 599,00 à vista. Renovação anual automática.", itens: COMPLETO, pos: "home_anual", botao: "Assinar o Anual", melhor: true },
  { nome: "Assinatura Mensal", preco: "R$ 64,90", sufixo: "/mês", nota: "No Pix ou no cartão. Cancele quando quiser.", itens: COMPLETO, pos: "home_mensal", botao: "Assinar o Mensal" },
];

export const homePage = `<!DOCTYPE html>
<html lang="${SITE_LANG}">
<head>
  ${head({ slug: "", title: TITLE, description: DESCRIPTION, jsonLd: [...siteGraph(), ...Object.keys(EXPERTS).map(personNode), faqGraph(`${SITE_URL}/`, FAQ)], extraHead: `<link rel="stylesheet" href="${ASSET["landing.css"]}">` })}
</head>
<body class="lp">
<header class="lp-top">
  <div class="lp-wrap lp-top-in">
    <a href="/" class="lp-marca">${SITE_NAME}</a>
    ${cta("home_topo", "Assinar", "lp-btn lp-btn-sm")}
  </div>
</header>
<main>
  <section class="lp-hero">
    ${img("hero-fundo.webp", 2560, 639, "", "lp-hero-fundo", false)}
    <div class="lp-wrap lp-hero-grid">
      <div class="lp-hero-texto">
        <h1>Chega de ler a Bíblia sem entender</h1>
        <p class="lp-lead">Estude as Escrituras com o professor Rodrigo Silva e o respaldo da Arqueologia, da História e da Teologia, na plataforma A Bíblia Comentada.</p>
        ${cta("home_hero", "Quero entender a Bíblia")}
        <p class="lp-preco-hero">Assine a partir de <strong>R$ 9,90/mês</strong></p>
        <div class="lp-alunos">${img("30k-alunos.webp", 508, 170, "Alunos da plataforma", "", false)}<span>Mais de 30.000 alunos aprendendo sobre a Bíblia</span></div>
      </div>
      <div class="lp-hero-foto">${img("hero-rodrigo.webp", 602, 521, "Professor Rodrigo Silva", "", false)}</div>
    </div>
  </section>

  <section class="lp-sec lp-escuro">
    <div class="lp-wrap lp-estreito lp-centro">
      <h2>Isso acontece com você?</h2>
      <ul class="lp-dores">
${DORES.map((d) => `        <li>${d}</li>`).join("\n")}
      </ul>
      <p class="lp-destaque">Dá para mudar isso a partir de hoje.</p>
      ${cta("home_dores", "Quero estudar com quem entende")}
    </div>
  </section>

  <section class="lp-sec lp-grafite">
    <div class="lp-wrap lp-duas">
      <div>
        <h2>Estude a Bíblia com quem entende de verdade</h2>
        <p>O professor Rodrigo Silva, doutor em Teologia e em Arqueologia, tem mais de 30 anos de experiência e conduz você pelo Antigo e pelo Novo Testamento. Professores mestres e doutores também fazem parte do corpo docente.</p>
        <p>É o tipo de aula que antes ficava restrita a quem cursava uma faculdade de Teologia.</p>
      </div>
      <div class="lp-series">
${SERIES.map(([f, alt]) => `        ${img(f, 440, 270, alt)}`).join("\n")}
      </div>
    </div>
  </section>

  <section class="lp-sec lp-azul">
    <div class="lp-wrap">
      <h2 class="lp-centro">O que você encontra aqui</h2>
${CONTEUDO.map(([f, w, h, titulo, texto]) => `      <article class="lp-cartao">
        <div><h3>${titulo}</h3><p>${texto}</p></div>
        ${img(f, w, h, titulo)}
      </article>`).join("\n")}
      <div class="lp-centro">${cta("home_conteudo", "Ver os planos")}</div>
    </div>
  </section>

  <section class="lp-sec lp-grafite">
    <div class="lp-wrap">
      <h2 class="lp-centro">O que os alunos destacam</h2>
      <p class="lp-sub lp-centro">Os pontos que mais aparecem nos depoimentos publicados na página oficial.</p>
      <div class="lp-tres">
${DESTAQUES.map(([t, x]) => `        <div class="lp-depo"><h3>${t}</h3><p>${x}</p></div>`).join("\n")}
      </div>
    </div>
  </section>

  <section class="lp-sec lp-azul">
    <div class="lp-wrap lp-duas">
      <div>
        <h2>Você não estuda sozinho</h2>
        <p>Ao se tornar aluno, você entra em uma comunidade de milhares de pessoas comprometidas com o estudo sério da Bíblia, para compartilhar dúvidas, reflexões, descobertas e a fé.</p>
        ${cta("home_comunidade", "Fazer parte da comunidade")}
      </div>
      ${img("mockup-comunidade.webp", 1613, 1080, "Comunidade de alunos de A Bíblia Comentada")}
    </div>
  </section>

  <section class="lp-sec lp-claro" id="planos">
    <div class="lp-wrap">
      <h2 class="lp-centro">Escolha o plano que se encaixa na sua rotina</h2>
      <p class="lp-sub lp-centro">Um para viver a Palavra todo dia, outro para estudá-la a fundo.</p>
      <div class="lp-planos">
${PLANOS.map((p) => `        <article class="lp-plano${p.melhor ? " lp-melhor" : ""}">
          ${p.melhor ? '<span class="lp-selo">Melhor opção</span>' : ""}
          <h3>${p.nome}</h3>
          <p class="lp-valor">${p.prefixo ? `<small>${p.prefixo}</small> ` : ""}${p.preco}${p.sufixo ? `<small>${p.sufixo}</small>` : ""}</p>
          <p class="lp-nota">${p.nota}</p>
          <p class="lp-garantia-linha">Garantia incondicional de 7 dias</p>
          <ul>
${p.itens.map((i) => `            <li>${i}</li>`).join("\n")}
          </ul>
          ${cta(p.pos, p.botao)}
        </article>`).join("\n")}
      </div>
      <p class="lp-conferido lp-centro">Valores publicados na página oficial, conferidos em 28 de dezembro de 2026.</p>
    </div>
  </section>

  <section class="lp-sec lp-grafite">
    <div class="lp-wrap lp-estreito lp-garantia">
      ${img("7-dias.svg", 240, 240, "Selo de 7 dias de garantia")}
      <div>
        <h2>Garantia incondicional de 7 dias</h2>
        <p>Experimente por uma semana inteira. Se você sentir que o seu estudo não avançou de verdade, é só pedir o dinheiro de volta dentro do prazo, sem burocracia.</p>
        ${cta("home_garantia", "Começar sem risco")}
      </div>
    </div>
  </section>

  <section class="lp-sec lp-claro">
    <div class="lp-wrap lp-duas">
      <div>
        <h2>Quem é o professor Rodrigo Silva</h2>
        <p>Doutor em Teologia Bíblica pela Pontifícia Faculdade de Teologia Nossa Senhora da Assunção (SP) e doutor em Arqueologia Clássica pela USP, com pós-doutorado em Arqueologia Bíblica pela Andrews University (EUA). É graduado em Teologia e Filosofia e mestre em Teologia Histórica.</p>
        <p>Autor de livros como O Ceticismo da Fé, A Bíblia de Alef a Ômega, Enciclopédia Histórica da Vida de Jesus e Maria Madalena, apresenta o programa Evidências, da TV Novo Tempo, dirige o Museu de Arqueologia Bíblica e é o mentor de A Bíblia Comentada.</p>
        <p><a href="${PAGE.experto}">Conheça a trajetória completa ${arrow}</a></p>
      </div>
      <div class="lp-prof">${img("rodrigo-silva-480.webp", 600, 752, "Professor Rodrigo Silva")}</div>
    </div>
  </section>

  <section class="lp-sec lp-azul">
    <div class="lp-wrap lp-estreito lp-centro">
      <h2>Ainda em dúvida? Comece pela primeira aula</h2>
      <p>A primeira aula de todos os cursos é grátis. Entre, assista e sinta a diferença que o contexto faz na leitura.</p>
      ${cta("home_final", "Quero começar agora")}
    </div>
  </section>

  <section class="lp-sec lp-escuro" id="faq">
    <div class="lp-wrap lp-estreito">
      <h2 class="lp-centro">${T.faq}</h2>
${FAQ.map((f) => `      <details class="lp-faq"><summary><h3>${f.q}</h3></summary><p>${f.a}</p></details>`).join("\n")}
      <p class="lp-leia lp-centro">Quer comparar com calma? Leia a <a href="${PAGE.expertoCurso}">análise completa de A Bíblia Comentada</a>.</p>
    </div>
  </section>
</main>
${siteFooter([["#faq", T.faq]])}
<div class="lp-barra">
  <span><strong>A Bíblia Comentada</strong>A partir de R$ 9,90/mês</span>
  ${cta("home_barra", "Assinar", "lp-btn lp-btn-sm")}
</div>
</body>
</html>
`;
