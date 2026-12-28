/* Gera o site estático em upload-principal/ (apagado e regerado a cada build).

   Uso:  node build/build.mjs   (depois: node build/seo-gate.mjs)
   Edite SEMPRE em build/, nunca em upload-principal/. */

import { mkdirSync, writeFileSync, cpSync, readFileSync, rmSync, existsSync, readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { SITE_URL, SITE_NAME, SITE_LANG, LASTMOD, ASSET, ASSET_FILES, IMG, IMAGE_FILES, INDEXNOW_KEY, renderAsset } from "./shell.mjs";
import { SITE, REDIRECTS } from "./site.config.mjs";
import { homePage } from "./page-home.mjs";
import { hubPage, sobrePage } from "./page-site.mjs";
import { perfilPage, PERFIL_SLUG } from "./page-perfil-ejemplo.mjs";
import { cursoPage, CURSO_SLUG } from "./page-curso-ejemplo.mjs";
import { afiliadoPage, privacidadPage, cookiesPage, terminosPage, contactoPage } from "./page-legal.mjs";

const here = dirname(fileURLToPath(import.meta.url));
const OUT = join(here, "..", "upload-principal");

const HOST = SITE_URL.replace(/^https?:\/\//, "");
const HOST_RE = HOST.replace(/\./g, "\\.");

/* Cada página nova entra AQUI (slug + arquivo de saída + html). Slug "" = home. */
const PAGES = [
  { slug: "", path: "index.html", html: homePage },
  { slug: "analise", path: "analise/index.html", html: hubPage },
  { slug: PERFIL_SLUG, path: `${PERFIL_SLUG}/index.html`, html: perfilPage },
  { slug: CURSO_SLUG, path: `${CURSO_SLUG}/index.html`, html: cursoPage },
  { slug: "sobre", path: "sobre/index.html", html: sobrePage },
  /* Institucionais e legais: indexáveis, mas fora do llms.txt (llms: false). */
  { slug: "aviso-de-afiliado", path: "aviso-de-afiliado/index.html", html: afiliadoPage, llms: false },
  { slug: "privacidade", path: "privacidade/index.html", html: privacidadPage, llms: false },
  { slug: "cookies", path: "cookies/index.html", html: cookiesPage, llms: false },
  { slug: "termos", path: "termos/index.html", html: terminosPage, llms: false },
  { slug: "contato", path: "contato/index.html", html: contactoPage, llms: false },
];

const write = (rel, content) => {
  const full = join(OUT, rel);
  mkdirSync(dirname(full), { recursive: true });
  writeFileSync(full, content, "utf8");
};

rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });

for (const p of PAGES) write(p.path, p.html);

/* Assets com hash no nome (o mesmo do shell.mjs), já com os textos do idioma. */
for (const f of ASSET_FILES) write(ASSET[f].replace(/^\//, ""), renderAsset(f));
const fav = join(here, "favicon");
if (existsSync(fav)) for (const f of readdirSync(fav)) if (!f.startsWith(".") && !f.endsWith(".svg.src")) cpSync(join(fav, f), join(OUT, f));
write(
  "site.webmanifest",
  JSON.stringify(
    {
      name: SITE_NAME,
      short_name: SITE_NAME,
      lang: SITE_LANG,
      start_url: "/",
      display: "browser",
      background_color: "#ffffff",
      theme_color: SITE.themeColor,
      icons: [
        { src: "/web-app-manifest-192x192.png", sizes: "192x192", type: "image/png", purpose: "maskable" },
        { src: "/web-app-manifest-512x512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
      ],
    },
    null,
    2
  )
);
if (INDEXNOW_KEY && INDEXNOW_KEY !== "TODO") write(`${INDEXNOW_KEY}.txt`, INDEXNOW_KEY);
cpSync(join(here, "shared", "fonts"), join(OUT, "assets", "fonts"), { recursive: true });
for (const f of IMAGE_FILES) write(IMG[f].replace(/^\//, ""), readFileSync(join(here, "images", f)));

/* Página com noindex ou canonical em outra URL não entra no sitemap nem no llms.txt. */
const meta = (html, re) => (re.exec(html) || [])[1] || "";
const urlDe = (p) => `${SITE_URL}${p.slug ? `/${p.slug}/` : "/"}`;
const indexables = PAGES.filter((p) => {
  const robots = meta(p.html, /<meta name="robots" content="([^"]*)"/);
  const canonical = meta(p.html, /<link rel="canonical" href="([^"]*)"/);
  return !/noindex/.test(robots) && canonical === urlDe(p);
});

write(
  "sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${indexables
  .map(
    (p) => `  <url>
    <loc>${urlDe(p)}</loc>
    <lastmod>${LASTMOD}</lastmod>
    <priority>${p.slug === "" ? "1.0" : "0.8"}</priority>
  </url>`
  )
  .join("\n")}
</urlset>
`
);

write("robots.txt", `User-Agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`);

/* llms.txt sai da MESMA lista do sitemap, com a meta description de cada página. */
const decode = (s) => s.replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;/g, "'");
write(
  "llms.txt",
  `# ${SITE_NAME}

> ${SITE.orgDescription}

## Pages

${indexables
  .filter((p) => p.llms !== false)
  .map((p) => `- ${urlDe(p)} - ${decode(meta(p.html, /<meta name="description" content="([^"]*)"/))}`)
  .join("\n")}
`
);

/* .htaccess: HTTPS + sem www num só 301, redirecionamentos do config, uma URL por
   página, cache, compressão. */
write(
  ".htaccess",
  `RewriteEngine On

# Um só origem canônica: HTTPS e sem www num só 301.
RewriteCond %{HTTPS} !=on [OR]
RewriteCond %{HTTP_HOST} !^${HOST_RE}$ [NC]
RewriteRule ^ https://${HOST}%{REQUEST_URI} [L,R=301]
${REDIRECTS.map(([de, para, motivo]) => `\n# ${motivo}\nRewriteRule ^${de.replace(/^\//, "").replace(/\/$/, "")}/?$ ${para} [L,R=301]`).join("\n")}

# Uma URL por página: /index.html e /dir/index.html apontam para /dir/.
RewriteCond %{THE_REQUEST} ^[A-Z]{3,9}\\s/(.*)index\\.html[\\s?] [NC]
RewriteRule ^ /%1 [L,R=301]

<IfModule mod_expires.c>
  ExpiresActive On
  ExpiresByType image/svg+xml "access plus 1 month"
  ExpiresByType image/webp "access plus 1 year"
  ExpiresByType image/jpeg "access plus 1 year"
  ExpiresByType text/css "access plus 1 month"
  ExpiresByType application/javascript "access plus 1 month"
  ExpiresByType text/html "access plus 1 hour"
</IfModule>

<IfModule mod_deflate.c>
  AddOutputFilterByType DEFLATE text/html text/css application/javascript application/json image/svg+xml text/plain
</IfModule>

# Bloquear dotfiles
<FilesMatch "^\\.">
  Require all denied
</FilesMatch>
`
);

console.log(`Built ${PAGES.length} page(s) -> upload-principal/ (${indexables.length} indexable)`);
