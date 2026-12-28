/* Páginas legais e institucionais (Brasil: LGPD, Marco Civil da Internet, CDC). */

import { SITE_URL, SITE_NAME, SITE_LANG, siteGraph, breadcrumbGraph, reviewPage } from "./shell.mjs";
import { OPERADOR, opNombre, opEmail, SITE } from "./site.config.mjs";
const HOST = SITE_URL.replace(/^https?:\/\//, "");

export const LEGAL_FECHA = "28 de dezembro de 2026";

const hero = (h1, lead) => `    <section class="page-hero">
      <div class="container narrow">
        <p class="eyebrow">${SITE_NAME}</p>
        <h1>${h1}</h1>
        <p class="lead">${lead}</p>
      </div>
    </section>`;

const wrap = (inner) => `    <section class="section">
      <div class="container narrow prose">
${inner}
        <p class="hero-meta">Última atualização: ${LEGAL_FECHA}</p>
      </div>
    </section>`;

function legalPage({ slug, title, description, h1, lead, inner, type = "WebPage" }) {
  const url = `${SITE_URL}/${slug}/`;
  const jsonLd = [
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
    },
    { ...breadcrumbGraph([["Início", "/"], [h1, `/${slug}/`]]), "@id": `${url}#breadcrumb` },
  ];
  return reviewPage({
    slug,
    title,
    description,
    jsonLd,
    body: `${hero(h1, lead)}\n\n${wrap(inner)}`,
    crumbs: [["Início", "/"], [h1, `/${slug}/`]],
    finalidade: "Institucional.",
  });
}

const email = () => `<a href="mailto:${opEmail()}">${opEmail()}</a>`;

/* ------------------------------------------------------------------ */

export const afiliadoPage = legalPage({
  slug: "aviso-de-afiliado",
  title: `Aviso de afiliado | ${SITE_NAME}`,
  description: `Como o site ${SITE_NAME} se financia, quais links são de afiliado e o que isso significa para você que visita o site.`,
  h1: "Aviso de afiliado",
  lead: "Como este site ganha dinheiro, explicado sem rodeios.",
  inner: `        <h2>Como este site se financia</h2>
        <p>Este é um site independente. Alguns links são links de afiliado: se você assinar um curso ou plataforma por meio deles, podemos receber uma comissão de quem vende, sem nenhum custo adicional para você. É assim que o site se mantém.</p>
        <h2>Não somos o site oficial</h2>
        <p>Este não é o site oficial de A Bíblia Comentada, do UNASP nem do professor Rodrigo Silva, e não somos operados nem endossados por eles. A assinatura, o pagamento, o acesso, o suporte e o reembolso são feitos com quem vende o curso, nas condições dele.</p>
        <h2>Nossas práticas</h2>
        <ul>
          <li>Os links de afiliado são marcados como patrocinados (<code>rel="sponsored"</code>).</li>
          <li>Os preços levam a data em que foram conferidos na página oficial.</li>
          <li>Você paga o mesmo valor publicado por quem vende.</li>
        </ul>
        <h2>Nomes e marcas de terceiros</h2>
        <p>Os nomes de pessoas, cursos, plataformas e instituições que aparecem neste site pertencem aos seus titulares. São usados apenas para identificar o que apresentamos.</p>
        <h2>Dúvidas</h2>
        <p>Se algo não ficou claro, fale com a gente pela página de <a href="/contato/">contato</a>.</p>`,
});

/* ------------------------------------------------------------------ */

export const privacidadPage = legalPage({
  slug: "privacidade",
  title: `Política de privacidade | ${SITE_NAME}`,
  description: `Quais dados o site ${SITE_NAME} trata, para quê, com quem compartilha e como exercer os seus direitos previstos na LGPD.`,
  h1: "Política de privacidade",
  lead: "Quais dados tratamos, para quê e quais são os seus direitos.",
  inner: `        <h2>Quem é o responsável</h2>
        <p>O controlador dos dados é ${opNombre()}${OPERADOR.domicilio ? `, com endereço em ${OPERADOR.domicilio}` : ""}, responsável pelo site ${HOST}. Contato: ${email()}.</p>
        <h2>Quais dados tratamos</h2>
        <p>Este site não tem cadastro nem formulário de inscrição e não pede dados pessoais diretamente. Tratamos apenas dados técnicos de navegação por meio do Google Analytics 4: páginas visitadas, cliques em links, tipo de dispositivo e navegador e localização aproximada.</p>
        <p>Se você aceitar o cookie de análise, o Google Analytics usa cookies para distinguir as visitas. Se recusar ou não escolher, o Google Analytics ainda pode receber sinais sem cookies, que podem incluir o endereço IP e dados do navegador. O Google informa que não registra nem armazena endereços IP no Google Analytics 4. Você pode mudar a sua escolha a qualquer momento pelo link "Configurar cookies" no rodapé. Mais detalhes na <a href="/cookies/">política de cookies</a>.</p>
        <h2>Para quê e com qual base legal (LGPD, art. 7º)</h2>
        <ul>
          <li><strong>Medir a audiência com cookies de análise:</strong> o seu consentimento, que pode ser retirado quando quiser.</li>
          <li><strong>Receber sinais de visita sem cookies:</strong> o legítimo interesse de saber, de forma agregada, quantas pessoas visitam o site e quais conteúdos interessam.</li>
          <li><strong>Responder a mensagens que você enviar:</strong> o seu próprio pedido.</li>
        </ul>
        <h2>Com quem compartilhamos</h2>
        <p>Os dados de análise são processados pelo Google. Ao clicar em um link para outro site, como a página do curso ou uma plataforma de pagamento, esse site trata os seus dados conforme a política dele. Não vendemos dados pessoais.</p>
        <h2>Transferência internacional</h2>
        <p>O Google pode tratar dados fora do Brasil, inclusive nos Estados Unidos, conforme as garantias contratuais descritas por ele.</p>
        <h2>Por quanto tempo guardamos</h2>
        <p>Os dados do Google Analytics são mantidos pelo período de retenção configurado na propriedade (de 2 a 14 meses). Mensagens enviadas por e-mail são guardadas pelo tempo necessário para atendê-las.</p>
        <h2>Seus direitos</h2>
        <p>A Lei Geral de Proteção de Dados (Lei nº 13.709/2018) garante, entre outros, o direito de confirmar o tratamento, acessar, corrigir, anonimizar, bloquear ou eliminar dados, pedir a portabilidade, saber com quem foram compartilhados e revogar o consentimento. Para exercer esses direitos, escreva para ${email()}. Você também pode apresentar reclamação à Autoridade Nacional de Proteção de Dados (<a href="https://www.gov.br/anpd" rel="noopener">gov.br/anpd</a>).</p>
        <h2>Crianças e adolescentes</h2>
        <p>Este site não é direcionado a crianças e não coleta conscientemente os dados delas.</p>
        <h2>Mudanças nesta política</h2>
        <p>Se algo relevante mudar, atualizamos esta página e a data que aparece no final.</p>`,
});

/* ------------------------------------------------------------------ */

export const cookiesPage = legalPage({
  slug: "cookies",
  title: `Política de cookies | ${SITE_NAME}`,
  description: `Quais cookies o site ${SITE_NAME} usa, para que servem, quanto duram e como aceitar, recusar ou mudar a sua escolha.`,
  h1: "Política de cookies",
  lead: "Quais cookies usamos, para quê e como mudar a sua escolha.",
  inner: `        <h2>O que são cookies</h2>
        <p>Cookies são pequenos arquivos que um site guarda no seu navegador. Servem, por exemplo, para lembrar preferências ou medir quantas pessoas visitam o site.</p>
        <h2>Quais cookies usamos</h2>
        <p>Usamos apenas cookies de análise do Google Analytics 4, e somente se você aceitar. Não usamos cookies de publicidade neste site.</p>
        <div class="compare-wrap">
          <table class="compare-table">
            <thead>
              <tr><th scope="col">Nome</th><th scope="col">Fornecedor</th><th scope="col">Finalidade</th><th scope="col">Duração</th></tr>
            </thead>
            <tbody>
              <tr><th scope="row">_ga</th><td>Google Analytics</td><td>Distinguir visitantes para medir a audiência. Somente com aceite.</td><td>Até 2 anos</td></tr>
              <tr><th scope="row">_ga_*</th><td>Google Analytics</td><td>Manter o estado da sessão de medição. Somente com aceite.</td><td>Até 2 anos</td></tr>
              <tr><th scope="row">${SITE.consentKey}</th><td>${SITE_NAME}</td><td>Guardar a sua escolha sobre os cookies. Fica no armazenamento local do navegador.</td><td>Até você apagar</td></tr>
            </tbody>
          </table>
        </div>
        <h2>O que acontece se você recusar</h2>
        <p>O site funciona do mesmo jeito. Sem o aceite, o Google Analytics não grava os cookies dele, mas ainda pode receber sinais de visita sem cookies. Explicamos isso na <a href="/privacidade/">política de privacidade</a>.</p>
        <h2>Como mudar a sua escolha</h2>
        <p>Clique em "Configurar cookies" no rodapé de qualquer página para escolher de novo. Você também pode apagar os cookies nas configurações do navegador.</p>
        <h2>Cookies de outros sites</h2>
        <p>Ao clicar em um link para outro site, como a página do curso ou uma plataforma de pagamento, esse site pode gravar os próprios cookies, inclusive o que registra a indicação de afiliado, conforme a política dele.</p>`,
});

/* ------------------------------------------------------------------ */

export const terminosPage = legalPage({
  slug: "termos",
  title: `Termos de uso | ${SITE_NAME}`,
  description: `Quem é o responsável pelo site ${SITE_NAME}, condições de uso, caráter informativo do conteúdo, links de afiliado e propriedade intelectual.`,
  h1: "Termos de uso",
  lead: "Quem está por trás deste site e em quais condições ele é usado.",
  inner: `        <h2>Responsável pelo site</h2>
        <p>O site ${HOST} é mantido por ${opNombre()}. Contato: ${email()}.</p>
        <h2>Objeto</h2>
        <p>O site publica conteúdo independente sobre estudo bíblico online, em especial sobre A Bíblia Comentada. O acesso é livre e gratuito e implica a aceitação destes termos.</p>
        <h2>Caráter informativo</h2>
        <p>O conteúdo é informativo. A decisão de assinar qualquer curso é sua, com base nas condições publicadas por quem o vende.</p>
        <h2>Exatidão e atualização</h2>
        <p>Cuidamos para que as informações estejam corretas e indicamos a data de conferência, mas preços, condições e conteúdo dos cursos podem mudar. Em caso de diferença, vale o que está na página oficial de quem vende.</p>
        <h2>Links externos e de afiliado</h2>
        <p>Este site tem links para sites de terceiros. Alguns são de afiliado, como explicamos no <a href="/aviso-de-afiliado/">aviso de afiliado</a>. As condições de venda, o atendimento e o reembolso são de responsabilidade de quem vende.</p>
        <h2>Propriedade intelectual e marcas</h2>
        <p>Os textos e o design do site pertencem ao responsável. Nomes, marcas e imagens de terceiros pertencem aos seus titulares.</p>
        <h2>Lei aplicável</h2>
        <p>Estes termos seguem a legislação brasileira, incluindo o Marco Civil da Internet (Lei nº 12.965/2014), sem prejuízo dos direitos previstos no Código de Defesa do Consumidor.</p>`,
});

/* ------------------------------------------------------------------ */

export const contactoPage = legalPage({
  slug: "contato",
  type: "ContactPage",
  title: `Contato | ${SITE_NAME}`,
  description: `Fale com o site ${SITE_NAME} para corrigir uma informação, avisar de uma mudança no curso ou exercer os seus direitos de proteção de dados.`,
  h1: "Contato",
  lead: "Fale com a gente por e-mail.",
  inner: `        <p>Escreva para ${email()}. Os motivos mais comuns são:</p>
        <ul>
          <li>Avisar de uma informação que mudou, como preço ou condições.</li>
          <li>Pedir a correção de um erro.</li>
          <li>Exercer os seus direitos de proteção de dados (veja a <a href="/privacidade/">política de privacidade</a>).</li>
        </ul>
        <p>Não fazemos o suporte do curso: para assuntos de compra, acesso ou reembolso, fale com a equipe de A Bíblia Comentada.</p>`,
});
