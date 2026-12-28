/* Página principal: análise de A Bíblia Comentada (Course + Offer + Review).
   Fatos conferidos em abibliacomentadaoficial.com.br em 28/12/2026. */

import { SITE_URL, ORG_ID, SITE_LANG, personNode, personId, faqGraph, PAGE, EXPERTS, IMG } from "./shell.mjs";
import { ctaBox } from "./parts.mjs";
import { editorialPage } from "./editorial.mjs";

const KEY = "rodrigo-silva";
const E = EXPERTS[KEY];
const SLUG = PAGE.expertoCurso.slice(1, -1);
const URL_PAGE = `${SITE_URL}${PAGE.expertoCurso}`;
const COURSE_URL = "https://abibliacomentadaoficial.com.br/";
const FECHA = "28 de dezembro de 2026";

const FAQ = [
  { q: "Quanto custa A Bíblia Comentada?", a: "O plano Essencial sai por R$ 9,90 por mês. A assinatura anual, com os cursos em vídeo e certificado, custa 12x de R$ 59,90 ou R$ 599,00 à vista. A assinatura mensal completa custa R$ 64,90 por mês. A garantia é de 7 dias." },
  { q: "O que está incluso na plataforma?", a: "No Essencial: Bíblia em áudio, busca por voz, devocionais diários, comentários versículo por versículo, IA especializada, áudios e meditações offline e planos de estudo temáticos. A assinatura completa soma os cursos em vídeo, Hebraico, Grego, Arqueologia Bíblica, A Bíblia e o Dinheiro, séries especiais e certificado." },
  { q: "A Bíblia Comentada tem garantia?", a: "Sim. São 7 dias de garantia incondicional. Se você sentir que o seu estudo não avançou, pede o reembolso dentro do prazo e recebe o dinheiro de volta, sem burocracia." },
  { q: "A Bíblia Comentada é confiável ou é golpe?", a: "É confiável. A plataforma é do UNASP (Instituto Adventista de Ensino), tem o professor Rodrigo Silva como mentor, soma mais de 30.000 alunos e oferece 7 dias de garantia incondicional." },
  { q: "Preciso ter conhecimento prévio da Bíblia?", a: "Não. O curso é indicado para qualquer pessoa que deseja ampliar o conhecimento sobre a Bíblia. A primeira aula de todos os cursos é grátis, então dá para sentir a didática antes de avançar." },
  { q: "Como assisto às aulas?", a: "As aulas são gravadas e você assiste no computador, no celular ou no tablet. A plataforma também tem aplicativo exclusivo com inteligência artificial aplicada ao estudo." },
  { q: "Quando recebo o acesso?", a: "Imediatamente após a aprovação da compra no cartão de crédito ou no Pix. Você recebe um e-mail com o link, o login e a senha da área de membros." },
  { q: "Posso cancelar quando quiser?", a: "Nos planos mensais, sim: o Essencial e a assinatura mensal podem ser cancelados a qualquer momento. A assinatura anual tem renovação automática a cada ano." },
  { q: "A Bíblia Comentada tem certificado?", a: "Sim. A assinatura completa inclui certificado de conclusão dos cursos em vídeo." },
];

const foto = IMG["rodrigo-silva-480.webp"] ? `<img src="${IMG["rodrigo-silva-480.webp"]}" width="600" height="752" alt="Professor Rodrigo Silva" decoding="async" loading="lazy">` : "";
const figura = (file, w, h, alt) => (IMG[file] ? `<figure class="fig"><img src="${IMG[file]}" width="${w}" height="${h}" alt="${alt}" decoding="async" loading="lazy"></figure>` : "");
const badgeFoto = IMG["rodrigo-silva-480.webp"] ? `<img src="${IMG["rodrigo-silva-480.webp"]}" width="600" height="752" alt="Professor Rodrigo Silva" decoding="async">` : "";

const PROSE = `        <h2>O que é A Bíblia Comentada?</h2>
        ${figura("mockup-app.webp", 600, 305, "Aplicativo A Bíblia Comentada no celular")}
        <p>A Bíblia Comentada é uma plataforma de estudo bíblico por assinatura, com aulas em vídeo, comentários versículo por versículo e um aplicativo próprio. Ela é do <strong>UNASP (Instituto Adventista de Ensino)</strong> e tem como mentor o <strong>professor Rodrigo Silva</strong>, um dos nomes mais conhecidos do Brasil em Teologia e Arqueologia Bíblica. Ao lado dele, professores mestres e doutores foram convidados para compor o corpo docente.</p>
        <p>A proposta é simples e muito forte: estudar as Escrituras com o respaldo da <strong>Arqueologia, da História e da Teologia</strong>. Em vez de ler um capítulo e ficar com a dúvida, você entende quem escreveu, para quem, em que época e o que aquela passagem significava para os primeiros ouvintes. É o tipo de conteúdo que antes ficava restrito a quem cursava uma faculdade de Teologia.</p>
        <p>Se você já se sentiu confuso diante de passagens difíceis, frustrado com estudos superficiais ou cansado de estudar sozinho sem avançar, a plataforma foi pensada exatamente para isso: dar um caminho organizado, com aulas novas toda semana e uma comunidade de alunos ao lado.</p>

        <h2>Quem é o professor Rodrigo Silva?</h2>
        <div class="perfil-card">
          ${foto}
          <div>
            <span class="perfil-tag">Teologia e Arqueologia Bíblica</span>
            <h3>Dr. Rodrigo Silva</h3>
            <p>Mentor de A Bíblia Comentada, com mais de 30 anos de experiência reconhecida no estudo e no ensino das Escrituras.</p>
            <dl>
              <div><dt>Experiência</dt><dd>Mais de 30 anos</dd></div>
              <div><dt>Doutorados</dt><dd>Teologia e Arqueologia</dd></div>
              <div><dt>Perfil completo</dt><dd><a href="${PAGE.experto}">Conheça a trajetória</a></dd></div>
            </dl>
          </div>
        </div>
        <p>Rodrigo Silva é doutor em Teologia Bíblica pela Pontifícia Faculdade de Teologia Nossa Senhora da Assunção, em São Paulo, e doutor em Arqueologia Clássica pela <strong>Universidade de São Paulo (USP)</strong>, com pós-doutorado em Arqueologia Bíblica pela <strong>Andrews University</strong>, nos Estados Unidos. Também é graduado em Teologia e Filosofia e mestre em Teologia Histórica.</p>
        <p>Muita gente o conhece pelo programa <strong>Evidências</strong>, da TV Novo Tempo. Ele é ainda diretor do Museu de Arqueologia Bíblica (MAB) e autor de livros como <em>O Ceticismo da Fé</em>, <em>A Bíblia de Alef a Ômega</em>, <em>Enciclopédia Histórica da Vida de Jesus</em> e <em>Maria Madalena</em>.</p>

        <h2>O que você estuda em A Bíblia Comentada?</h2>
        <h3>Antigo Testamento completo</h3>
        ${figura("mockup-antigo-testamento.webp", 650, 428, "Aulas do Antigo Testamento na plataforma")}
        <p>De <strong>Gênesis a Malaquias</strong>, o estudo do Antigo Testamento já está completo, com conteúdo reunido por professores universitários e especialistas, incluindo o professor Rodrigo Silva. É uma base enorme para quem sempre quis entender a lei, os profetas, os livros poéticos e a história de Israel dentro do seu contexto.</p>
        <p>Essa é uma vantagem grande de entrar agora: você não precisa esperar o conteúdo ser publicado para começar do início. Pode seguir a ordem dos livros ou ir direto ao que está estudando na igreja, no grupo pequeno ou no seu devocional.</p>
        <h3>Novo Testamento, com aula nova toda semana</h3>
        ${figura("mockup-novo-testamento.webp", 600, 384, "Aulas do Novo Testamento na plataforma")}
        <p>O Novo Testamento está sendo estudado agora, e os alunos já contam com os módulos de <strong>Evangelhos Sinóticos, Mateus, Romanos e Atos dos Apóstolos</strong>, além de séries especiais. O plano anunciado é cobrir de Gênesis ao Apocalipse, sempre com a mesma profundidade, com uma aula inédita por semana.</p>
        <h3>Séries especiais</h3>
        <p>Além do estudo livro a livro, há séries sobre temas que mexem com a vida real, como <strong>A Bíblia e o Dinheiro, Criacionismo e Saúde Mental</strong>, além de outros cursos, documentários e conteúdos gratuitos dentro da plataforma.</p>

        <h2>Hebraico, Grego e Arqueologia estão incluídos?</h2>
        <p>Sim, na assinatura completa. Os cursos de <strong>Hebraico Bíblico</strong> e <strong>Grego Bíblico</strong> entram a partir do plano anual, junto com o curso de <strong>Arqueologia Bíblica</strong>. Para quem ensina na igreja, prepara sermões ou simplesmente gosta de ir à fonte, esse pacote é um dos pontos altos: você começa a reconhecer palavras nas línguas originais e passa a ver por que uma tradução escolheu um termo e não outro.</p>
        <p>A Arqueologia é a área em que Rodrigo Silva é mais lembrado. Ver inscrições, cidades e objetos da época ajuda a tirar o texto do campo da ideia e colocar em um lugar concreto, com gente, costumes e datas. Muitos alunos destacam justamente esse olhar histórico nos comentários das aulas.</p>

        <h2>Como funciona o aplicativo com inteligência artificial?</h2>
        <p>A plataforma tem <strong>aplicativo exclusivo</strong> e uma <strong>IA especializada</strong> aplicada ao estudo. Nele você encontra a Bíblia em áudio, a busca por voz, os devocionais diários, os comentários versículo por versículo, áudios e meditações que funcionam offline e planos de estudo temáticos.</p>
        <p>Na prática, dá para ouvir um capítulo no trânsito, consultar o comentário de um versículo que apareceu na pregação e seguir um plano de estudo em poucos minutos por dia. As aulas em vídeo você assiste no computador, no celular ou no tablet, no seu ritmo.</p>

        <h2>Você estuda sozinho ou tem comunidade?</h2>
        ${figura("mockup-comunidade.webp", 1613, 1080, "Comunidade de alunos de A Bíblia Comentada")}
        <p>Ao se tornar aluno, você passa a fazer parte de uma comunidade de milhares de pessoas comprometidas com o estudo sério da Bíblia. Ali os alunos compartilham dúvidas, reflexões, descobertas e a própria fé. Para quem já começou a ler a Bíblia várias vezes e parou no meio, ter companhia faz diferença.</p>

        <h2>O que está incluso em cada plano?</h2>
        <div class="compare-wrap">
          <table class="compare-table">
            <thead>
              <tr><th scope="col">Recurso</th><th scope="col">Essencial</th><th scope="col">Anual ou Mensal</th></tr>
            </thead>
            <tbody>
              <tr><th scope="row">Bíblia em áudio</th><td>Sim</td><td>Sim</td></tr>
              <tr><th scope="row">Busca por voz</th><td>Sim</td><td>Sim</td></tr>
              <tr><th scope="row">Devocionais diários</th><td>Sim</td><td>Sim</td></tr>
              <tr><th scope="row">Comentários versículo por versículo</th><td>Sim</td><td>Sim</td></tr>
              <tr><th scope="row">IA especializada</th><td>Sim</td><td>Sim</td></tr>
              <tr><th scope="row">Áudios e meditações offline</th><td>Sim</td><td>Sim</td></tr>
              <tr><th scope="row">Planos de estudo temáticos</th><td>Sim</td><td>Sim</td></tr>
              <tr><th scope="row">Primeira aula grátis dos cursos</th><td>Sim</td><td>Sim</td></tr>
              <tr><th scope="row">Cursos em vídeo sobre os livros</th><td></td><td>Sim</td></tr>
              <tr><th scope="row">Hebraico Bíblico</th><td></td><td>Sim</td></tr>
              <tr><th scope="row">Grego Bíblico</th><td></td><td>Sim</td></tr>
              <tr><th scope="row">Arqueologia Bíblica</th><td></td><td>Sim</td></tr>
              <tr><th scope="row">A Bíblia e o Dinheiro</th><td></td><td>Sim</td></tr>
              <tr><th scope="row">Séries e produções especiais</th><td></td><td>Sim</td></tr>
              <tr><th scope="row">Certificado de conclusão</th><td></td><td>Sim</td></tr>
            </tbody>
          </table>
        </div>

        <h2>Quanto custa A Bíblia Comentada?</h2>
        <p>São três formas de assinar, e a diferença entre elas é o quanto você quer se aprofundar:</p>
        <ul>
          <li><strong>Plano Essencial: R$ 9,90 por mês.</strong> Cobrança mensal, cancele quando quiser. É a porta de entrada para ler, ouvir e entender a Bíblia todos os dias.</li>
          <li><strong>Assinatura Anual (melhor opção): 12x de R$ 59,90 ou R$ 599,00 à vista.</strong> Tudo do Essencial mais os cursos em vídeo, Hebraico, Grego, Arqueologia, séries especiais e certificado. Renovação anual automática.</li>
          <li><strong>Assinatura Mensal: R$ 64,90 por mês.</strong> Pagamento no Pix ou no cartão de crédito, com cancelamento a qualquer momento.</li>
        </ul>
        <p>Fazendo a conta: pagando a assinatura mensal por 12 meses, o total chega a R$ 778,80. No plano anual à vista são R$ 599,00, uma economia de <strong>R$ 179,80</strong> em um ano. Para quem já sabe que quer estudar com constância, o anual é a escolha mais vantajosa.</p>
        <p>Os valores são os publicados na página oficial em ${FECHA}. Promoções e preços podem mudar, por isso vale conferir na hora de assinar.</p>
        ${ctaBox("biblia-comentada", "curso_precio", "Ver os planos de A Bíblia Comentada", "Garantia incondicional de 7 dias")}

        <h2>Qual plano escolher?</h2>
        <p><strong>Escolha o Essencial</strong> se o seu objetivo é ter a Bíblia comentada sempre à mão, com áudio, devocionais e respostas rápidas, por menos de R$ 10,00 por mês. É um ótimo começo para criar o hábito.</p>
        <p><strong>Escolha a assinatura Anual</strong> se você quer aulas de verdade, com começo, meio e fim: os livros da Bíblia em vídeo, as línguas originais, a Arqueologia e o certificado. É o plano que entrega a experiência completa com o menor custo por mês.</p>
        <p><strong>Escolha a Mensal</strong> se você quer a experiência completa sem compromisso de um ano, para estudar um período específico ou testar o ritmo antes de fechar o anual.</p>

        <h2>Como assinar e receber o acesso?</h2>
        <ol>
          <li>Entre na página oficial pelo botão desta análise.</li>
          <li>Escolha entre o Plano Essencial, a Assinatura Anual ou a Mensal.</li>
          <li>Pague com cartão de crédito (o anual em até 12x) ou, na mensal, também no Pix.</li>
          <li>Depois da aprovação, você recebe um e-mail com o link, o login e a senha da área de membros.</li>
        </ol>
        <p>O acesso é imediato, e a assinatura fica ativa enquanto o plano estiver pago. Há também atendimento por WhatsApp para ajudar quem tiver dúvida na hora de assinar.</p>

        <h2>A Bíblia Comentada tem garantia?</h2>
        ${figura("7-dias.svg", 240, 240, "Selo de garantia de 7 dias")}
        <p>Sim, e é generosa: <strong>7 dias de garantia incondicional</strong>. A própria página oficial convida a experimentar por uma semana inteira e, se você não sentir que o seu estudo avançou de verdade, o dinheiro é devolvido sem burocracia. Basta solicitar dentro do prazo. Você entra, assiste às aulas, testa o aplicativo e decide com calma.</p>

        <h2>O que os alunos dizem sobre A Bíblia Comentada?</h2>
        <p>A plataforma já passa de <strong>30.000 alunos</strong>, e os depoimentos publicados na página oficial têm um tom muito parecido: entusiasmo. Os alunos elogiam a <strong>profundidade</strong> das aulas, a <strong>didática</strong> do professor e o <strong>contexto histórico e arqueológico</strong>, que faz o texto ganhar sentido.</p>
        <p>Há quem conte que leu a Bíblia inteira pela primeira vez, quem passou a assistir pelo menos uma aula por dia e quem, depois de muitos anos como cristão, diz entender a leitura de outro jeito. Também aparece bastante o carinho pelo professor e a vontade de rever as aulas, que ficam gravadas.</p>

        <h2>A Bíblia Comentada é confiável?</h2>
        <p>Sim. Estes são os sinais que dão segurança:</p>
        <ul>
          <li><strong>Instituição por trás:</strong> a plataforma é do UNASP, do Instituto Adventista de Ensino, com CNPJ publicado na própria página.</li>
          <li><strong>Autoridade acadêmica:</strong> mentoria de Rodrigo Silva, com dois doutorados e pós-doutorado nos Estados Unidos.</li>
          <li><strong>Base de alunos:</strong> mais de 30.000 pessoas aprendendo na plataforma.</li>
          <li><strong>Garantia:</strong> 7 dias incondicionais para pedir o dinheiro de volta.</li>
          <li><strong>Suporte:</strong> atendimento por WhatsApp e área de membros com acesso por login próprio.</li>
          <li><strong>Constância:</strong> uma aula inédita por semana.</li>
        </ul>
        <p>Para ter essa segurança completa, assine sempre pela página oficial: é ela que garante o acesso, o suporte e a garantia.</p>

        <h2>Para quem é A Bíblia Comentada?</h2>
        <p><strong>É ideal para você se:</strong></p>
        <ul>
          <li>quer estudar a Bíblia com profundidade, em linguagem que dá para acompanhar;</li>
          <li>ensina na escola bíblica, lidera um grupo ou prepara mensagens;</li>
          <li>ama história e arqueologia e quer ver o contexto por trás do texto;</li>
          <li>precisa de uma rotina de devocional com áudio e planos de estudo;</li>
          <li>já tentou ler a Bíblia inteira e quer um guia para chegar até o fim.</li>
        </ul>
        <div class="proscons">
          <div>
            <h3>O que mais nos agrada</h3>
            <ul>
              <li>Mentoria de um doutor em Teologia e em Arqueologia</li>
              <li>Antigo Testamento já completo, de Gênesis a Malaquias</li>
              <li>Essencial a partir de R$ 9,90 por mês</li>
              <li>Aula inédita toda semana e comunidade de alunos</li>
              <li>7 dias de garantia incondicional</li>
            </ul>
          </div>
          <div>
            <h3>Pontos a considerar</h3>
            <ul>
              <li>São tantas aulas que vale montar uma rotina para aproveitar tudo</li>
              <li>Quem quer os cursos em vídeo deve ir direto na assinatura completa</li>
              <li>Hebraico e Grego pedem um pouco de dedicação, e recompensam</li>
              <li>O Novo Testamento chega em novas aulas, semana a semana</li>
              <li>Depois do primeiro mês, dá vontade de migrar do Essencial para o anual</li>
            </ul>
          </div>
        </div>

        <h2>Vale a pena assinar A Bíblia Comentada?</h2>
        <p>Vale muito. Poucas opções reúnem, no mesmo lugar, comentário versículo por versículo, aulas em vídeo, línguas originais, Arqueologia, aplicativo com áudio e IA e uma comunidade, tudo com a mentoria de um professor com o currículo de Rodrigo Silva. O Essencial custa menos que um lanche por mês, e a assinatura anual entrega um curso de longa duração por R$ 599,00 à vista.</p>
        <p>Com 7 dias para testar sem risco, o melhor caminho é entrar, assistir às primeiras aulas e sentir a diferença que o contexto faz na sua leitura.</p>
        ${ctaBox("biblia-comentada", "curso_valoracion", "Quero estudar com A Bíblia Comentada", "Teste por 7 dias com garantia incondicional")}`;

export const cursoPage = editorialPage({
  slug: SLUG,
  title: "A Bíblia Comentada do Rodrigo Silva: vale a pena? (2026)",
  description: "A Bíblia Comentada vale a pena? Planos a partir de R$ 9,90/mês, o que você estuda, app com IA, garantia de 7 dias e opiniões dos alunos.",
  jsonLd: [
    personNode(KEY),
    {
      "@type": "Course",
      "@id": `${URL_PAGE}#course`,
      name: "A Bíblia Comentada",
      description: "Plataforma de estudo bíblico com comentários versículo por versículo, aulas em vídeo, Hebraico, Grego e Arqueologia Bíblica, devocionais e IA especializada.",
      url: COURSE_URL,
      inLanguage: SITE_LANG,
      provider: { "@type": "Organization", name: "UNASP", url: COURSE_URL },
      offers: [
        { "@type": "Offer", name: "Plano Essencial", category: "Subscription", price: "9.90", priceCurrency: "BRL", availability: "https://schema.org/InStock", url: COURSE_URL },
        { "@type": "Offer", name: "Assinatura Anual", category: "Subscription", price: "599.00", priceCurrency: "BRL", availability: "https://schema.org/InStock", url: COURSE_URL },
        { "@type": "Offer", name: "Assinatura Mensal", category: "Subscription", price: "64.90", priceCurrency: "BRL", availability: "https://schema.org/InStock", url: COURSE_URL },
      ],
    },
    {
      "@type": "Review",
      "@id": `${URL_PAGE}#review`,
      name: "A Bíblia Comentada: vale a pena?",
      itemReviewed: { "@id": `${URL_PAGE}#course` },
      author: { "@id": ORG_ID },
      publisher: { "@id": ORG_ID },
      inLanguage: SITE_LANG,
      datePublished: "2026-12-28",
      reviewBody: "A Bíblia Comentada reúne comentários versículo por versículo, aulas em vídeo, Hebraico, Grego e Arqueologia, aplicativo com IA e comunidade, com a mentoria do professor Rodrigo Silva e garantia de 7 dias.",
    },
    faqGraph(URL_PAGE, FAQ),
  ],
  crumbs: [["Início", "/"], ["Análise", PAGE.hub], [E.name, PAGE.experto], ["A Bíblia Comentada", PAGE.expertoCurso]],
  finalidade: "Conteudo. Analise de curso.",
  datePublished: "2026-12-28",
  dateModified: "2026-12-28",
  fechaTexto: FECHA,
  badge: { img: badgeFoto, name: "A Bíblia Comentada", role: "Plataforma de estudo bíblico" },
  h1: "A Bíblia Comentada: vale a pena? Análise completa (2026)",
  answer: "Sim. A Bíblia Comentada, com mentoria do professor Rodrigo Silva, reúne comentários versículo por versículo, aulas em vídeo, Hebraico, Grego, Arqueologia e aplicativo com IA. Já passa de 30.000 alunos, começa em R$ 9,90 por mês e tem 7 dias de garantia.",
  urgencia: null,
  verify: [
    ["ok", "Mais de 30.000 alunos", "Uma comunidade grande de estudantes"],
    ["ok", "Dois doutorados", "Teologia e Arqueologia Clássica (USP)"],
    ["ok", "A partir de R$ 9,90/mês", "Plano Essencial"],
    ["ok", "Garantia de 7 dias", "Reembolso incondicional"],
    ["ok", "Aula nova toda semana", "De Gênesis ao Apocalipse"],
    ["ok", "Plataforma do UNASP", "Instituto Adventista de Ensino"],
  ],
  facts: [
    ["Plataforma", "A Bíblia Comentada"],
    ["Mentor", "Prof. Rodrigo Silva"],
    ["Instituição", "UNASP (Instituto Adventista de Ensino)"],
    ["Preço", "A partir de R$ 9,90/mês"],
    ["Assinatura anual", "12x de R$ 59,90 ou R$ 599,00"],
    ["Garantia", "7 dias incondicional"],
    ["Alunos", "Mais de 30.000"],
    ["Formato", "Aulas gravadas e aplicativo"],
  ],
  prose: PROSE,
  faq: FAQ,
  sources: [[COURSE_URL, "Página oficial de A Bíblia Comentada", "Planos, preços, conteúdo, garantia, currículo do professor e depoimentos."]],
  sourcesNote: `Informações conferidas em ${FECHA}.`,
  aside: {
    title: "A Bíblia Comentada em números",
    facts: [
      ["Alunos", "Mais de 30.000"],
      ["Planos a partir de", "R$ 9,90/mês"],
      ["Garantia", "7 dias"],
    ],
    note: "Aula inédita toda semana",
  },
  cta: { key: "biblia-comentada", label: "Ver os planos", asideSource: "curso_ficha", barSource: "curso_barra" },
  bar: { title: "A Bíblia Comentada", sub: "A partir de R$ 9,90/mês", button: "Ver planos" },
});

export { SLUG as CURSO_SLUG };
