/* Trava de SEO y de reglas del proyecto. Corre DESPUES de "node build/build.mjs"
   y mira solo lo que el build produjo en upload-principal/.

       node build/seo-gate.mjs

   Sale con codigo 1 si encuentra ERROR, 0 si solo hay AVISO. No usa red: tiene
   que poder correr en el deploy sin claves ni cuota.

   Comprueba: title, description y canonical; un solo H1; lang; JSON-LD valido;
   title/description duplicados; enlaces internos y anclas rotos; href vacio;
   enlaces de afiliado identicos a build/links.mjs (con rel sponsored); guiones
   largos en el texto de pagina; parametro "source" en analytics; boton submit
   con data-ga-event; credenciales en la salida; sitemap y llms.txt en sincronia. */

import { readFileSync, readdirSync, statSync, existsSync } from "node:fs";
import { join, relative, sep, extname } from "node:path";
import { fileURLToPath } from "node:url";
import { LINKS, AFFILIATE_HOSTS, withoutSrc } from "./links.mjs";
import { SITE_URL, SITE_LANG } from "./shell.mjs";
import { TOM_BLOQUEIA, prosContras } from "./tom-patterns.mjs";

const ROOT = join(fileURLToPath(new URL(".", import.meta.url)), "..");
const OUT = join(ROOT, "upload-principal");

/* Hoje em UTC, zerado: o deploy roda em UTC e a trava nao pode piscar com o fuso. */
const HOJE = new Date(new Date().toISOString().slice(0, 10) + "T00:00:00Z");
const fmtData = (d) => d.toISOString().slice(0, 10);

const erros = [];
const avisos = [];
const erro = (pagina, msg) => erros.push({ pagina, msg });
const aviso = (pagina, msg) => avisos.push({ pagina, msg });
const aviso_ = aviso; /* el bloque de afiliados usa "aviso" como variable local */

if (!existsSync(OUT)) {
  console.error("upload-principal/ no existe. Ejecuta 'node build/build.mjs' antes.");
  process.exit(1);
}

const listar = (dir) =>
  readdirSync(dir).flatMap((n) => {
    const p = join(dir, n);
    return statSync(p).isDirectory() ? listar(p) : [p];
  });

const todos = listar(OUT);
const paginas = todos.filter((f) => f.endsWith("index.html"));
const relDe = (f) => relative(OUT, f).split(sep).join("/");
const urlDe = (f) => {
  const r = relDe(f).replace(/index\.html$/, "");
  return `${SITE_URL}/${r}`;
};
const pegar = (html, re) => {
  const m = html.match(re);
  return m ? m[1].trim() : null;
};
const decode = (t) => t.replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;/g, "'");

const titulos = new Map();
const descripciones = new Map();
const indexaveis = new Set();
const afiliadosVistos = new Set();
const institucionales = new Set();
const permitidos = new Map(Object.entries(LINKS).map(([k, v]) => [v.url, k]));

/* Existe el destino de un enlace interno? */
function existeRuta(ruta) {
  const limpia = ruta.split("#")[0].split("?")[0];
  if (limpia === "" || limpia === "/") return true;
  const caminho = join(OUT, limpia);
  if (existsSync(caminho) && statSync(caminho).isFile()) return true;
  return existsSync(join(caminho, "index.html"));
}

for (const f of paginas) {
  const html = readFileSync(f, "utf8");
  const rel = relDe(f);
  const url = urlDe(f);

  const robots = pegar(html, /<meta\s+name="robots"\s+content="([^"]*)"/i) || "";
  const noindex = /noindex/i.test(robots);
  const title = pegar(html, /<title[^>]*>([\s\S]*?)<\/title>/i);
  const desc = pegar(html, /<meta\s+name="description"\s+content="([^"]*)"/i);
  const canonical = pegar(html, /<link\s+rel="canonical"\s+href="([^"]*)"/i);

  if (!noindex) {
    if (!title) erro(rel, "sin <title>");
    if (!desc) erro(rel, 'sin <meta name="description">');
    if (!canonical) erro(rel, 'sin <link rel="canonical">');
    if (canonical && canonical !== url) erro(rel, `canonical ${canonical} distinto de la propia URL ${url}`);
    if (!canonical || canonical === url) indexaveis.add(url);

    if (title) {
      if (title.length > 65) aviso(rel, `title de ${title.length} caracteres (conviene hasta ~60)`);
      if (titulos.has(title)) erro(rel, `title duplicado con ${titulos.get(title)}`);
      titulos.set(title, rel);
    }
    if (desc) {
      if (desc.length > 160) aviso(rel, `description de ${desc.length} caracteres (conviene hasta ~155)`);
      if (descripciones.has(desc)) erro(rel, `description duplicada con ${descripciones.get(desc)}`);
      descripciones.set(desc, rel);
    }
  }

  if (html.includes("FINALIDADE: Institucional")) institucionales.add(url);

  const lang = pegar(html, /<html[^>]*\blang="([^"]*)"/i);
  if (lang !== SITE_LANG) erro(rel, `lang="${lang}" (se esperaba ${SITE_LANG})`);

  const h1s = html.match(/<h1[\s>]/gi) || [];
  if (h1s.length !== 1) erro(rel, `${h1s.length} etiquetas <h1> (debe haber exactamente 1)`);

  /* JSON-LD valido. */
  const bloques = [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)];
  if (!noindex && bloques.length === 0) erro(rel, "sin JSON-LD");
  for (const [i, b] of bloques.entries()) {
    try {
      JSON.parse(b[1]);
    } catch (e) {
      erro(rel, `JSON-LD invalido en el bloque ${i + 1}: ${e.message}`);
    }
  }

  /* (Removida em 22/10/2026, a pedido do Michel: a trava nao bloqueia mais Event terminado nem
     Offer com validThrough vencido. Paginas de eventos passados se atualizam quando ele pedir.) */

  /* Ids de la pagina, para anclas. */
  const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));

  /* Enlaces. */
  for (const m of html.matchAll(/<a\b([^>]*)>/gi)) {
    const attrs = m[1];
    const hrefM = /\bhref="([^"]*)"/.exec(attrs);
    if (!hrefM) continue;
    const href = decode(hrefM[1]);

    if (href.trim() === "") {
      erro(rel, "enlace con href vacio");
      continue;
    }
    if (href.startsWith("#")) {
      if (href.length > 1 && !ids.has(href.slice(1))) erro(rel, `ancla ${href} sin destino en la pagina`);
      continue;
    }
    if (href.startsWith("/") || href.startsWith(SITE_URL)) {
      const ruta = href.startsWith(SITE_URL) ? href.slice(SITE_URL.length) : href;
      if (!existeRuta(ruta)) erro(rel, `enlace interno roto: ${href}`);
      continue;
    }

    let host = "";
    try {
      host = new URL(href).host;
    } catch {
      erro(rel, `href mal formado: ${href}`);
      continue;
    }
    /* Fora do Hotmart, so e link de afiliado o que leva o parametro ref= (um link
       para as condicoes de venda do Pablo, por exemplo, e um link comum). */
    const ehAfiliado =
      AFFILIATE_HOSTS.includes(host) && (host === "go.hotmart.com" || host === "link.amazon" || /[?&](ref|a)=/.test(href));
    if (ehAfiliado) {
      const base = withoutSrc(href);
      const clave = permitidos.get(base);
      if (!clave) erro(rel, `enlace a ${host} que no coincide con build/links.mjs: ${href}`);
      else {
        afiliadosVistos.add(clave);
        const src = new URL(href).searchParams.get("src");
        if (LINKS[clave].srcParam) {
          if (!src || !/^[a-z0-9_]+$/.test(src)) erro(rel, `enlace de ${clave} sin src valido (minusculas, numeros y _): ${href}`);
        } else if (src !== null) {
          erro(rel, `enlace de ${clave} lleva src=, que su plataforma no usa: ${href}`);
        }
      }
      if (!/rel="[^"]*\bsponsored\b[^"]*"/.test(attrs)) erro(rel, `enlace de afiliado sin rel="sponsored": ${href}`);
    }
  }

  /* Boton submit con data-ga-event: cuenta clics con validacion fallida. */
  for (const m of html.matchAll(/<(?:button|input)\b[^>]*>/gi)) {
    if (/type="submit"/i.test(m[0]) && /data-ga-event/i.test(m[0]))
      erro(rel, "boton submit con data-ga-event: dispara la conversion dentro del handler, tras checkValidity()");
  }

  /* Datos del titular sin rellenar (build/operador.mjs): nada se publica asi. */
  if (html.includes("[PENDIENTE")) erro(rel, "dados do titular sem preencher em site.config.mjs (OPERADOR)");
  /* Kit: nada sai com marcador TODO do modelo. */
  {
    const todo = html.replace(/<!--[\s\S]*?-->/g, "").match(/[^<>\n]{0,30}\bTODO\b[^<>\n]{0,30}/);
    if (todo) erro(rel, `marcador TODO do kit ainda na pagina: "${todo[0].trim()}"`);
  }

  /* REGLA DEL PROYECTO: el aviso de afiliado vive SOLO en el pie. En las paginas
     que no son institucionales, ningun texto fuera del <footer> (ni los metadatos ni
     el JSON-LD, como las FAQ) puede hablar de afiliacion o comision. */
  if (!html.includes("FINALIDADE: Institucional")) {
    const fuera = html
      .replace(/<footer[\s\S]*?<\/footer>/gi, "")
      .replace(/<!--[\s\S]*?-->/g, "")
      .replace(/\shref="[^"]*"/gi, "")
      .replace(/\sdata-ga-[a-z]+="[^"]*"/gi, "")
      .replace(/<script(?![^>]*ld\+json)[\s\S]*?<\/script>/gi, "")
      .replace(/<style[\s\S]*?<\/style>/gi, "");
    const aviso = fuera.match(/[^<>\n]{0,40}(afiliad[oa]s?|comisi[oó]n|comiss[aã]o|sin coste adicional|sem custo adicional|affiliate|commission|provision|affiliate-link)[^<>\n]{0,40}/i);
    if (aviso) erro(rel, `aviso de afiliado fuera del pie de pagina: "${aviso[0].trim()}"`);

    /* REGLA GLOBAL DE TONO COMERCIAL (07/10/2026): nada que genere duda en vez de vender
       (notas de terceros, "no hemos cursado", "declarado", contradicciones, "no es para ti",
       simbolos de reprobacion), en espanol, portugues e ingles. Lista en tom-patterns.mjs. */
    const texto = fuera.replace(/<script type="application\/ld\+json">/g, " ").replace(/<[^>]+>/g, " ");
    for (const [rotulo, re] of TOM_BLOQUEIA) {
      const m = re.exec(texto);
      if (m) {
        const i = m.index;
        erro(rel, `tono comercial: ${rotulo}: "...${texto.slice(Math.max(0, i - 40), i + 50).replace(/\s+/g, " ").trim()}..."`);
      }
    }
    for (const [pros, contras] of prosContras(html)) {
      if (contras > pros) aviso_(rel, `pros y contras desequilibrados: ${pros} a favor y ${contras} en contra (regla: 5 x 5 con contras leves)`);
    }
  }

  /* Imagenes: alt, ancho y alto (evitan saltos de maquetacion) y archivo existente. */
  for (const m of html.matchAll(/<img\b[^>]*>/gi)) {
    const tag = m[0];
    const src = (/\ssrc="([^"]*)"/.exec(tag) || [])[1];
    if (!/\salt="/.test(tag)) erro(rel, `imagen sin alt: ${src}`);
    if (!/\swidth="\d+"/.test(tag) || !/\sheight="\d+"/.test(tag)) erro(rel, `imagen sin width/height: ${src}`);
    if (src && src.startsWith("/") && !existeRuta(src)) erro(rel, `imagen que no existe en la salida: ${src}`);
  }

  /* Fuentes o scripts de terceros que cargan antes del consentimiento. */
  if (/fonts\.(googleapis|gstatic)\.com/.test(html)) erro(rel, "carga Google Fonts: la fuente debe ir alojada en el propio sitio");

  /* Guiones largos en el texto visible (y en title/description). */
  const visible = html
    .replace(/<script[\s\S]*?<\/script>/gi, "")
    .replace(/<style[\s\S]*?<\/style>/gi, "")
    .replace(/<!--[\s\S]*?-->/g, "");
  const conGuion = visible.match(/[^<>\n]{0,30}[—–][^<>\n]{0,30}/);
  if (conGuion) erro(rel, `guion largo (— o –) en el texto: "${conGuion[0].trim()}"`);
}

/* Enlaces de afiliado de links.mjs que no aparecen en ninguna pagina. */
for (const k of Object.keys(LINKS)) {
  if (!afiliadosVistos.has(k)) aviso("links.mjs", `el enlace "${k}" no aparece en ninguna pagina`);
}

/* Parametro "source" en analytics y credenciales en la salida. */
const PATRONES_SECRETOS = [
  /xkeysib-[A-Za-z0-9]{20,}/,
  /AIza[0-9A-Za-z_-]{35}/,
  /-----BEGIN [A-Z ]*PRIVATE KEY-----/,
  /EAAQbSgb[A-Za-z0-9]{10,}/,
  /sk_(live|test)_[A-Za-z0-9]{16,}/,
];
for (const f of todos) {
  const ext = extname(f).toLowerCase();
  if (![".html", ".js", ".css", ".txt", ".xml", ".json", ".svg"].includes(ext)) continue;
  const txt = readFileSync(f, "utf8");
  const rel = relDe(f);

  for (const re of PATRONES_SECRETOS) {
    if (re.test(txt)) erro(rel, `posible credencial en la salida (${re})`);
  }

  if (ext === ".js") {
    const sinComentarios = txt.replace(/\/\*[\s\S]*?\*\//g, "").replace(/(^|[^:])\/\/.*$/gm, "$1");
    if (/(?<![-\w.])source\s*:|["']source["']/.test(sinComentarios))
      erro(rel, 'usa el parametro "source" en un evento: es reservado del GA4, usa cta_source');
  }
}

/* sitemap y llms.txt en sincronia. */
const sitemapPath = join(OUT, "sitemap.xml");
const llmsPath = join(OUT, "llms.txt");
if (!existsSync(sitemapPath)) erro("sitemap.xml", "no se genero");
if (!existsSync(llmsPath)) erro("llms.txt", "no se genero");
if (existsSync(sitemapPath) && existsSync(llmsPath)) {
  const enSitemap = new Set([...readFileSync(sitemapPath, "utf8").matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim()));
  const enLlms = new Set([...readFileSync(llmsPath, "utf8").matchAll(/^\s*-\s+(https?:\/\/\S+?)(?:\s|$)/gm)].map((m) => m[1]));
  for (const u of enLlms) if (!enSitemap.has(u)) erro("llms.txt", `lista ${u}, que no esta en el sitemap.xml`);
  for (const u of enSitemap) if (!enLlms.has(u) && !institucionales.has(u)) aviso("llms.txt", `${u} esta en el sitemap pero no en llms.txt`);
  for (const u of indexaveis) if (!enSitemap.has(u)) aviso("sitemap.xml", `pagina indexable fuera del sitemap: ${u}`);
}

/* Informe. */
const linea = (x) => `  ${x.pagina}: ${x.msg}`;
console.log(`\nTrava de SEO: ${paginas.length} pagina(s), ${indexaveis.size} indexable(s).\n`);
if (avisos.length) {
  console.log(`AVISO (${avisos.length}), no bloquea:`);
  avisos.forEach((a) => console.log(linea(a)));
  console.log("");
}
if (erros.length) {
  console.log(`ERROR (${erros.length}):`);
  erros.forEach((e) => console.log(linea(e)));
  console.log("");
  process.exit(1);
}
console.log("Ningun error.\n");
