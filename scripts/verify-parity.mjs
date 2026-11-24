/**
 * Compara o texto visível de cada página exportada com o HTML original.
 * Confere que a migração não perdeu nem inventou conteúdo.
 *
 *   node scripts/verify-parity.mjs
 */
import { readFileSync } from "node:fs";
import { execFileSync } from "node:child_process";

/* Os HTML originais saíram da árvore na migração, então o "antes" vem do git.
   Troque o ref com: node scripts/verify-parity.mjs <ref> */
const REF = process.argv[2] || "main";

function original(path) {
  return execFileSync("git", ["show", `${REF}:${path}`], {
    encoding: "utf8",
    maxBuffer: 10 * 1024 * 1024,
  });
}

const PAGES = [
  ["index.html", "out/index.html"],
  ["404.html", "out/404.html"],
  ...[
    "rastria",
    "sistema-gado",
    "gado-scraper",
    "polymorph",
    "gupy-orchestrator",
  ].map((s) => [`projetos/${s}/index.html`, `out/projetos/${s}/index.html`]),
];

/** Texto visível de dentro do <main>, normalizado. */
function mainText(file, fromGit = false) {
  const html = fromGit ? original(file) : readFileSync(file, "utf8");
  const m = html.match(/<main id="main">([\s\S]*?)<\/main>/);
  if (!m) throw new Error(`${file}: sem <main id="main">`);
  return m[1]
    .replace(/<script[\s\S]*?<\/script>/g, "")
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/\s+/g, " ")
    .trim();
}

let bad = 0;
for (const [before, after] of PAGES) {
  const a = mainText(before, true);
  const b = mainText(after);
  if (a === b) {
    console.log(`  OK   ${before}  (${a.length} chars)`);
    continue;
  }
  bad++;
  console.log(`  DIFF ${before}  antes=${a.length} depois=${b.length}`);
  // Mostra o primeiro ponto de divergência, com contexto.
  let i = 0;
  while (i < a.length && i < b.length && a[i] === b[i]) i++;
  console.log(`       posição ${i}`);
  console.log(`       antes:  …${a.slice(Math.max(0, i - 60), i + 120)}`);
  console.log(`       depois: …${b.slice(Math.max(0, i - 60), i + 120)}`);
}

console.log(bad === 0 ? "\nParidade de texto: todas as páginas iguais." : `\n${bad} página(s) com diferença.`);
process.exit(bad === 0 ? 0 : 1);
