/**
 * Converte os estudos de caso em HTML estático para páginas do App Router.
 *
 * Roda uma vez, na migração. O conteúdo é o valor do site, então a conversão é
 * mecânica e explícita: cada transformação está listada abaixo e o script
 * aborta se encontrar algo que ele não sabe converter, em vez de gerar JSX
 * silenciosamente quebrado.
 *
 *   node scripts/html-to-tsx.mjs [ref]
 *
 * Os HTML originais sairam da arvore na migracao, entao a entrada vem do git
 * (padrao: main).
 *
 * ATENCAO: regerar a partir da main DESFAZ a reescrita de copy da pagina do
 * Gupy Orchestrator, que foi feita depois. Rode so se souber disso.
 */
import { writeFileSync, mkdirSync } from "node:fs";
import { execFileSync } from "node:child_process";

const REF = process.argv[2] || "main";

const SLUGS = [
  "rastria",
  "sistema-gado",
  "gado-scraper",
  "polymorph",
  "gupy-orchestrator",
];

/* og:image de cada estudo de caso, igual ao do HTML original.
   O objeto openGraph de uma página SUBSTITUI o do layout por inteiro no
   Metadata API — não faz merge —, então imagem, type e locale precisam ser
   repetidos aqui, senão o link colado no LinkedIn perde a prévia. */
const OG_IMAGE = {
  rastria: "/assets/img/rastria/landing.png",
  "sistema-gado": "/assets/img/sistema-gado/rebanho.png",
  "gado-scraper": "/assets/img/gado-scraper/workflow.png",
  polymorph: "/assets/img/polymorph/arquitetura.png",
  // Provisório, como no original: falta um print do relatório do WhatsApp
  // com os dados borrados. Está anotado na AUDITORIA.md.
  "gupy-orchestrator": "/assets/img/profile.jpg",
};

const VOID_TAGS = ["img", "br", "hr", "input", "source", "meta", "col"];

/** Atributos HTML cujo nome muda em JSX. */
const ATTR_MAP = {
  class: "className",
  for: "htmlFor",
  srcset: "srcSet",
  tabindex: "tabIndex",
  colspan: "colSpan",
  rowspan: "rowSpan",
  playsinline: "playsInline",
  "stroke-width": "strokeWidth",
  "stroke-linecap": "strokeLinecap",
  "stroke-linejoin": "strokeLinejoin",
  "stroke-dasharray": "strokeDasharray",
  "fill-rule": "fillRule",
  "clip-rule": "clipRule",
  "clip-path": "clipPath",
  "stop-color": "stopColor",
};

function htmlAttrs(tag) {
  const out = {};
  for (const m of tag.matchAll(/([a-zA-Z-]+)="([^"]*)"/g)) out[m[1]] = m[2];
  return out;
}

/** ../../x -> /x ; ../slug/ -> /projetos/slug/ */
function fixPath(value) {
  if (value.startsWith("../../")) return "/" + value.slice(6);
  if (value.startsWith("../")) return "/projetos/" + value.slice(3);
  return value;
}

function convert(html, slug) {
  const mainMatch = html.match(/<main id="main">([\s\S]*?)\n  <\/main>/);
  if (!mainMatch) throw new Error(`${slug}: não achei o <main id="main">`);
  let body = mainMatch[1];

  /* <pre> sai da frente antes de qualquer outra coisa.
     O JSX trata texto de várias linhas como texto comum: tira a indentação de
     cada linha e junta tudo com um espaço. Num <pre> isso destrói o conteúdo —
     o SQL do Sistema-Gado virou uma única linha de 1069 caracteres, cujo
     min-content esticou a coluna do grid para 8013px e, de quebra, fez as
     figuras renderizarem a 1400px carregando o arquivo de 698px (borradas).
     A saída é emitir o conteúdo como expressão JS (template literal), que
     preserva espaço em branco exatamente. */
  const pres = [];
  body = body.replace(
    /<pre><code>([\s\S]*?)<\/code><\/pre>/g,
    (_, code) => {
      const text = code
        .replace(/&lt;/g, "<")
        .replace(/&gt;/g, ">")
        .replace(/&quot;/g, '"')
        .replace(/&#39;|&#x27;/g, "'")
        .replace(/&amp;/g, "&");
      const escaped = text
        .replace(/\\/g, "\\\\")
        .replace(/`/g, "\\`")
        .replace(/\$\{/g, "\\${");
      pres.push(`<pre><code>{\`${escaped}\`}</code></pre>`);
      return `__PRE_${pres.length - 1}__`;
    },
  );

  // Chaves viram sintaxe em JSX. Nenhum estudo de caso tem chave no corpo
  // (as 3 do arquivo estão no <head>), então aqui é só uma trava.
  if (/[{}]/.test(body)) {
    throw new Error(
      `${slug}: o corpo tem { ou }, que precisaria de escape em JSX`,
    );
  }

  // Comentários HTML -> comentários JSX.
  body = body.replace(/<!--([\s\S]*?)-->/g, (_, c) => `{/*${c}*/}`);

  // Caminhos relativos -> absolutos a partir da raiz.
  body = body.replace(
    /(href|src)="((?:\.\.\/)[^"]*)"/g,
    (_, attr, v) => `${attr}="${fixPath(v)}"`,
  );
  body = body.replace(/srcset="([^"]*)"/g, (_, v) => {
    const fixed = v
      .split(",")
      .map((part) => {
        const t = part.trim().split(/\s+/);
        t[0] = fixPath(t[0]);
        return t.join(" ");
      })
      .join(", ");
    return `srcset="${fixed}"`;
  });

  // Nomes de atributo.
  body = body.replace(
    /\s([a-zA-Z-]+)=/g,
    (whole, name) => (ATTR_MAP[name] ? ` ${ATTR_MAP[name]}=` : whole),
  );

  /* <table> com <tr> solto precisa de <tbody> explícito.
     O navegador insere um sozinho ao parsear; o React, ao renderizar no
     servidor, não — então o HTML do servidor e o DOM do cliente divergem e a
     hidratação falha, fazendo o React recriar a árvore inteira no cliente. */
  body = body.replace(
    /<table([^>]*)>([\s\S]*?)<\/table>/g,
    (whole, attrs, inner) =>
      /<(tbody|thead|tfoot)[\s>]/.test(inner)
        ? whole
        : `<table${attrs}><tbody>${inner}</tbody></table>`,
  );

  // Elementos vazios precisam fechar.
  for (const tag of VOID_TAGS) {
    body = body.replace(
      new RegExp(`<${tag}(\\s[^>]*?)?>`, "g"),
      (_, attrs) => `<${tag}${attrs ?? ""} />`,
    );
  }

  // Aspas retas no texto -> &quot;. O conteúdo cita requisitos de vaga entre
  // aspas, e o react/no-unescaped-entities reclama delas. Só entre > e <,
  // para não tocar nas aspas que delimitam atributo.
  body = body.replace(/>([^<>]*)</g, (whole, text) =>
    text.includes('"') ? `>${text.replace(/"/g, "&quot;")}<` : whole,
  );

  // <a> interno -> <Link>, para navegação no cliente.
  // Âncora não aninha âncora, então o fechamento não-guloso é seguro.
  body = body.replace(
    /<a\s([^>]*?href="\/[^"]*"[^>]*?)>([\s\S]*?)<\/a>/g,
    (_, attrs, inner) => `<Link ${attrs}>${inner}</Link>`,
  );

  const meta = htmlAttrs(html.match(/<html[\s\S]*?>/)[0]);
  const need = (k) => {
    const v = meta[k];
    if (!v) throw new Error(`${slug}: falta o atributo ${k} no <html>`);
    return v;
  };

  const strings = {
    pt: {
      title: need("data-title-pt"),
      desc: need("data-desc-pt"),
      ogdesc: need("data-ogdesc-pt"),
    },
    en: {
      title: need("data-title-en"),
      desc: need("data-desc-en"),
      ogdesc: need("data-ogdesc-en"),
    },
  };

  const q = (s) => JSON.stringify(s);

  const out = `import Link from "next/link";
import type { Metadata } from "next";
import { PageMeta } from "@/components/page-meta";

/* Gerado de projetos/${slug}/index.html por scripts/html-to-tsx.mjs na
   migração para o Next.js. O conteúdo é o mesmo; mudaram os caminhos
   (relativos -> absolutos) e os nomes de atributo que o JSX escreve
   diferente. */

const META = {
  pt: {
    title: ${q(strings.pt.title)},
    desc: ${q(strings.pt.desc)},
    ogdesc: ${q(strings.pt.ogdesc)},
  },
  en: {
    title: ${q(strings.en.title)},
    desc: ${q(strings.en.desc)},
    ogdesc: ${q(strings.en.ogdesc)},
  },
};

export const metadata: Metadata = {
  title: META.pt.title,
  description: META.pt.desc,
  alternates: { canonical: "/projetos/${slug}/" },
  openGraph: {
    type: "article",
    title: META.pt.title,
    description: META.pt.ogdesc,
    url: "/projetos/${slug}/",
    images: ["${OG_IMAGE[slug]}"],
    locale: "pt_BR",
    alternateLocale: "en_US",
  },
};

export default function Page() {
  return (
    <>
      <PageMeta pt={META.pt} en={META.en} />
${body
  .split("\n")
  .map((l) => (l.trim() ? "  " + l : l))
  .join("\n")}
    </>
  );
}
`;

  /* Os <pre> voltam agora, depois da indentação: o conteúdo deles não pode
     ser reindentado. */
  return out.replace(/__PRE_(\d+)__/g, (_, i) => pres[Number(i)]);
}

let count = 0;
/* Um slug por vez: node scripts/html-to-tsx.mjs <ref> <slug>
   Regerar o gupy-orchestrator a partir da main desfaz a reescrita de copy. */
const ONLY = process.argv[3];
for (const slug of ONLY ? [ONLY] : SLUGS) {
  if (!OG_IMAGE[slug]) throw new Error(`${slug}: sem og:image definido`);
  const html = execFileSync("git", ["show", `${REF}:projetos/${slug}/index.html`], { encoding: "utf8", maxBuffer: 10 * 1024 * 1024 });
  const tsx = convert(html, slug);
  const dir = `src/app/projetos/${slug}`;
  mkdirSync(dir, { recursive: true });
  writeFileSync(`${dir}/page.tsx`, tsx, "utf8");
  console.log(`  ${slug} -> ${dir}/page.tsx`);
  count++;
}
console.log(`OK: ${count} estudos de caso convertidos`);
