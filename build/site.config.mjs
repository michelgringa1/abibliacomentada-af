/* =====================================================================
   A Bíblia Comentada: site de afiliado em PT-BR sobre o curso do
   Rodrigo Silva (Eduzz). Domínio: abibliacomentada-af.online.
   ===================================================================== */

export const SITE = {
  url: "https://abibliacomentada-af.online",
  name: "A Bíblia Comentada",
  nameHtml: "A Bíblia <em>Comentada</em>",
  lang: "pt-BR",
  locale: "pt_BR",
  ui: "pt",
  themeColor: "#1b2a4a",
  gaId: "G-L0WEYPTH85",
  indexnowKey: "c51e7d24ebaf5392f69df45dd60c3c96",
  consentKey: "abc_consent",
  lastmod: "2026-12-28",
  revisado: "dezembro de 2026",
  ogImage: "og-default.jpg",
  amazon: false,
  orgDescription: "Guia independente sobre cursos bíblicos e teológicos online no Brasil.",
  footerDisclosure:
    "Este é um site independente. Não é o site oficial de A Bíblia Comentada nem é operado ou endossado por Rodrigo Silva ou UNASP. Participamos de programas de afiliados e podemos receber uma comissão se você assinar pelos links deste site, sem custo adicional para você. O conteúdo aqui publicado é informativo.",
  fineprint:
    "Os nomes de pessoas, cursos e instituições pertencem aos seus titulares e são usados apenas para identificar o que e apresentado. &copy; 2026 abibliacomentada-af.online",
};

export const OPERADOR = {
  nombre: "Michel Dutra",
  email: "contact@abibliacomentada-af.online",
  nif: "",
  domicilio: "",
};

const pendiente = (campo) => `[PENDENTE: ${campo}]`;
export const opNombre = () => (OPERADOR.nombre && !OPERADOR.nombre.startsWith("TODO") ? OPERADOR.nombre : pendiente("nome do titular"));
export const opEmail = () => (OPERADOR.email && !OPERADOR.email.startsWith("TODO") ? OPERADOR.email : pendiente("email de contato"));

export const EXPERTS = {
  "rodrigo-silva": {
    name: "Rodrigo Silva",
    alternateName: "Dr. Rodrigo Silva",
    officialUrl: "https://abibliacomentadaoficial.com.br/",
    description: "Doutor em Teologia Bíblica e em Arqueologia Clássica, apresentador do programa Evidências na TV Novo Tempo e diretor do Museu de Arqueologia Bíblica.",
    jobTitle: "Teólogo e arqueólogo",
    knowsAbout: ["Teologia Bíblica", "Arqueologia Bíblica", "Teologia Histórica", "História Bíblica"],
    image: "rodrigo-silva-480.webp",
    sameAs: [
      "https://abibliacomentadaoficial.com.br/"
    ],
  },
};

export const PAGE = {
  hub: "/analise/",
  experto: "/analise/rodrigo-silva/",
  expertoCurso: "/analise/rodrigo-silva/a-biblia-comentada/",
  sobre: "/sobre/",
};

export const NAV = [
  [PAGE.hub, "Análise"],
  [PAGE.experto, "Rodrigo Silva"],
  [PAGE.sobre, "Sobre nós"],
];

export const LEGAL_NAV = [
  [PAGE.hub, "Análise"],
  [PAGE.sobre, "Sobre nós"],
  ["/aviso-de-afiliado/", "Aviso de afiliado"],
  ["/privacidade/", "Privacidade"],
  ["/cookies/", "Cookies"],
  ["/termos/", "Termos"],
  ["/contato/", "Contato"],
];

export const REDIRECTS = [];

export const MARCA_SVG = `<svg class="mark" viewBox="0 0 64 64" role="img" aria-label="${SITE.name}" width="38" height="38">
        <rect width="64" height="64" rx="14" fill="#1b2a4a"/>
        <path d="M18 14h20c2 0 4 2 4 4v28c0 2-2 4-4 4H18c-2 0-4-2-4-4V18c0-2 2-4 4-4z" fill="none" stroke="#d4a84b" stroke-width="3"/>
        <path d="M22 14v36M18 26h24" stroke="#d4a84b" stroke-width="2"/>
        <circle cx="44" cy="44" r="10" fill="#d4a84b"/>
        <path d="M42 44l2 2 4-4" stroke="#1b2a4a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
      </svg>`;
