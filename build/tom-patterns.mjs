/* Linguagem que gera duvida em vez de vender (regra global "Paginas de afiliado: tom
   comercial", 07/10/2026). Espanhol, portugues, ingles e alemao. Usado pelo seo-gate; a ferramenta
   global ~/.claude/tools/tom-comercial/scan.mjs tem a MESMA lista: mudou aqui, mude la.

   Cada item: [rotulo, regex]. Tudo case-insensitive. Fica de fora do scan: <footer>,
   paginas institucionais (FINALIDADE: Institucional), comentarios HTML, href e scripts
   que nao sejam JSON-LD (o JSON-LD entra: FAQ e reviewBody tambem vendem). */

export const TOM_BLOQUEIA = [
  /* plataformas de reclamacao e notas de terceiros */
  ["plataforma de reclamações/notas", /\b(reclame\s*aqui|reclameaqui|trustpilot|puntua(\.net)?|goodreads|sitejabber|ripoff\s*report|scam\s*adviser|scamadviser|better\s+business\s+bureau|consumidor\.gov|kununu|verbraucherzentrale\s+warnt)\b/i],
  ["nota de 1 estrela", /\b(1|una|uma|one|ein|einem)[\s-](estrella|estrela|star|stern)(s|e|en)?\b/i],

  /* "nao testamos / no hemos cursado / we haven't tried" */
  ["não testamos (es)", /\bno\s+hemos\s+(cursado|le[ií]do|asistido|probado|usado|comprado|podido\s+(comprobar|verificar|contrastar))\b/i],
  ["não testamos (pt)", /\bn[aã]o\s+(testamos|cursamos|lemos|assistimos|compramos|usamos|conseguimos\s+(verificar|comprovar|confirmar))\b/i],
  ["não testamos (en)", /\bwe\s+(haven'?t|have\s+not|did\s+not|didn'?t)\s+(tested|tried|taken|read|attended|used|bought|been\s+able\s+to\s+verify)\b/i],

  /* numero qualificado como duvidoso */
  ["declarado/não verificado (es)", /\b(declarad[oa]s?\s+por|solo\s+(lo\s+)?declara|no\s+verificad[oa]s?|sin\s+verificar)\b/i],
  ["declarado/não verificado (pt)", /\b(declarad[oa]s?\s+por|n[aã]o\s+verificad[oa]s?|sem\s+verifica[cç][aã]o)\b/i],
  ["declarado/não verificado (en)", /\b(self[\s-]reported|unverified|not\s+verified|could\s+not\s+be\s+verified)\b/i],

  /* contradicao, cautela, alerta */
  ["contradição/cautela (es)", /\b(se\s+contradicen|piden\s+prudencia|se[nñ]ales\s+de\s+alerta|banderas\s+rojas|desconf[ií]a|desconfiamos)\b/i],
  ["contradição/cautela (pt)", /\b(se\s+contradizem|pedem\s+cautela|sinais\s+de\s+alerta|bandeiras\s+vermelhas|desconfie|desconfiamos)\b/i],
  ["contradição/cautela (en)", /\b(sources\s+contradict|red\s+flags|warning\s+signs|be\s+wary)\b/i],

  /* "nao e para voce" */
  ["não testamos (de)", /\b(wir\s+haben\s+(?:[\wäöüß]+\s+){0,3}(nicht|noch\s+nicht)\s+(getestet|ausprobiert|gelesen|besucht|gekauft|genutzt)|nicht\s+selbst\s+getestet|ungetestet)\b/i],
  ["declarado/não verificado (de)", /\b(nach\s+eigenen\s+angaben|eigenangabe|unbest[aä]tigt|nicht\s+verifiziert|nicht\s+[uü]berpr[uü]ft)\b/i],
  ["contradição/cautela (de)", /\b(widerspr[uü]chlich|warnsignale|rote\s+flaggen|vorsicht\s+geboten|abzocke|betrugsverdacht|misstrauisch)\b/i],
  ["não é para você (de)", /\b(nicht\s+f[uü]r\s+(dich|sie)\s+geeignet|nichts\s+f[uü]r\s+(dich|sie)|ist\s+nicht\s+f[uü]r\s+(dich|sie))\b/i],
  ["não é para você", /\b(no\s+es\s+para\s+ti|n[aã]o\s+[eé]\s+para\s+voc[eê]|not\s+for\s+you|isn'?t\s+for\s+you)\b/i],

  /* simbolos de reprovacao */
  ["símbolo de reprovação", /[✖✗✘❌]/],
];

/* Conta itens dos dois lados de cada bloco .proscons (aviso se contras > pros). */
export function prosContras(html) {
  const out = [];
  for (const m of html.matchAll(/<div class="proscons">([\s\S]*?)<\/div>\s*<\/div>/g)) {
    const lados = [...m[1].matchAll(/<ul>([\s\S]*?)<\/ul>/g)].map((x) => (x[1].match(/<li\b/g) || []).length);
    if (lados.length >= 2) out.push(lados);
  }
  return out;
}
