import Link from "next/link";
import type { Metadata } from "next";
import { PageMeta } from "@/components/page-meta";

/* Gerado de projetos/polymorph/index.html por scripts/html-to-tsx.mjs na
   migração para o Next.js. O conteúdo é o mesmo; mudaram os caminhos
   (relativos -> absolutos) e os nomes de atributo que o JSX escreve
   diferente. */

const META = {
  pt: {
    title: "PolyMorph · Estudo de caso · Davi Oliveira",
    desc: "PolyMorph: CLI em Python que usa o Gemini para adaptar currículos em PDF a cada vaga sem inventar informação.",
    ogdesc: "PolyMorph: CLI em Python que usa o Gemini para adaptar currículos em PDF a cada vaga sem inventar informação.",
  },
  en: {
    title: "PolyMorph · Case study · Davi Oliveira",
    desc: "PolyMorph: a Python CLI that uses Gemini to adapt PDF résumés to each job posting without inventing anything.",
    ogdesc: "PolyMorph: a Python CLI that adapts a PDF resume to each job posting with Gemini.",
  },
};

export const metadata: Metadata = {
  title: META.pt.title,
  description: META.pt.desc,
  alternates: { canonical: "/projetos/polymorph/" },
  openGraph: {
    type: "article",
    title: META.pt.title,
    description: META.pt.ogdesc,
    url: "/projetos/polymorph/",
    images: ["/assets/img/polymorph/arquitetura.png"],
    locale: "pt_BR",
    alternateLocale: "en_US",
  },
};

export default function Page() {
  return (
    <>
      <PageMeta pt={META.pt} en={META.en} />

      <div className="container case-hero">
        <Link className="back" href="/#projetos">← <span lang="pt">Todos os projetos</span><span lang="en">All projects</span></Link>
        <p className="eyebrow"><span lang="pt">Individual · Ferramenta própria</span><span lang="en">Solo · Personal tool</span></p>
        <h1>PolyMorph</h1>
        <p className="lede"><span lang="pt">Programa que reescreve meu currículo para cada vaga, sem inventar nada sobre mim.</span><span lang="en">A program that rewrites my résumé for each job posting, without making anything up about me.</span></p>
      </div>
      <div className="container case-layout">
        <div className="case-main">
          <section>
            <h2><span lang="pt">Problema</span><span lang="en">Problem</span></h2>
            <p lang="pt">Sistemas de triagem (ATS) descartam currículos que não trazem as palavras-chave exatas da vaga, mesmo quando a pessoa tem a experiência. Adaptar o currículo à mão para cada vaga toma tempo, e eu precisava fazer isso com frequência.</p>
            <p lang="en">Applicant tracking systems (ATS) discard résumés that lack the posting’s exact keywords, even when the candidate has the experience. Tailoring a résumé by hand for every job takes time, and I needed to do it often.</p>
          </section>
          <section>
            <h2><span lang="pt">Como funciona</span><span lang="en">How it works</span></h2>
            <p lang="pt">O currículo base fica guardado num arquivo organizado por campos (JSON), e não num documento de texto. O PolyMorph manda o texto da vaga para o Gemini, que reescreve o resumo, reordena as skills e ajusta o vocabulário das experiências. Depois, o Playwright gera o PDF. O modo <code>batch</code> processa uma pasta inteira de vagas de uma vez.</p>
            <p lang="en">The base résumé is stored as a field-by-field file (JSON) rather than a text document. PolyMorph sends the job posting to Gemini, which rewrites the summary, reorders the skills and adjusts the wording of each experience. Then Playwright renders the PDF. <code>batch</code> mode processes a whole folder of postings at once.</p>
            <figure><img src="/assets/img/polymorph/arquitetura.webp"
              srcSet="/assets/img/polymorph/arquitetura-700.webp 700w, /assets/img/polymorph/arquitetura.webp 1400w"
              sizes="(min-width: 900px) 698px, calc(100vw - 32px)" alt="Arquitetura do PolyMorph" width="1400" height="764" loading="lazy" /><figcaption><span lang="pt">Fluxo: JSON base, Gemini, template e PDF.</span><span lang="en">Flow: base JSON, Gemini, template, PDF.</span></figcaption></figure>
          </section>
          <section>
            <h2><span lang="pt">Decisões técnicas</span><span lang="en">Technical decisions</span></h2>
            <ul lang="pt"><li><strong>Nada é inventado</strong>: o prompt limita o modelo ao que já está no JSON. Numa vaga de backend, o Docker subiu da 4ª para a 2ª posição nas skills, mas nenhuma skill nova apareceu.</li><li><strong>Cache MD5</strong>: o hash do texto da vaga é a chave do cache, então processar a mesma vaga de novo não gasta tokens.</li><li><strong>Resiliência ao erro 429</strong>: quando a cota do plano gratuito estoura, o script espera <code>20s × tentativa</code> e tenta de novo, até 3 vezes.</li></ul>
            <ul lang="en"><li><strong>Nothing is invented</strong>: the prompt restricts the model to what’s already in the JSON. For a backend posting, Docker moved from 4th to 2nd in the skills list, but no new skills appeared.</li><li><strong>MD5 cache</strong>: the hash of the posting is the cache key, so reprocessing the same job costs no tokens.</li><li><strong>429 resilience</strong>: when the free-tier quota runs out, the script waits <code>20s × attempt</code> and retries, up to 3 times.</li></ul>
          </section>
          <section>
            <h2><span lang="pt">Resultado</span><span lang="en">Outcome</span></h2>
            <p lang="pt">Uso o PolyMorph nas minhas próprias candidaturas.</p>
            <p lang="en">I use PolyMorph for my own applications.</p>
          </section>
          <section>
            <h2><span lang="pt">Próximos passos</span><span lang="en">Next steps</span></h2>
            <ul lang="pt">
              <li>Verificação automática do &quot;sem inventar nada&quot;: comparar cada afirmação do texto final com o JSON base</li>
              <li>Tratar o texto da vaga como entrada não confiável, já que ele vai direto para o prompt</li>
              <li>Cache por hash do texto da vaga, para o modo batch não refazer chamadas ao Gemini</li>
              <li>Gerar o PDF sem subir um Chromium</li>
            </ul>
            <ul lang="en">
              <li>Automate the &quot;makes nothing up&quot; check: compare every claim in the final text against the base JSON</li>
              <li>Treat the job text as untrusted input, since it goes straight into the prompt</li>
              <li>Cache by hash of the job text, so batch runs don’t redo Gemini calls</li>
              <li>Generate the PDF without booting Chromium</li>
            </ul>
          </section>
        </div>
        <aside className="aside" aria-label="Ficha técnica">
          <dl><dt><span lang="pt">Papel</span><span lang="en">Role</span></dt><dd><span lang="pt">Individual</span><span lang="en">Solo</span></dd><dt><span lang="pt">Stack</span><span lang="en">Stack</span></dt><dd>Python, Gemini API, Playwright</dd><dt><span lang="pt">Interface</span><span lang="en">Interface</span></dt><dd><span lang="pt">Linha de comando (CLI)</span><span lang="en">Command line (CLI)</span></dd></dl>
          <div className="actions"><a className="btn btn-primary" href="https://github.com/Dom1ng0s/polymorph" rel="noopener"><span lang="pt">Código no GitHub</span><span lang="en">Code on GitHub</span></a></div>
        </aside>
      </div>

    <section className="case-foot">
      <div className="container">
        <div>
          <p className="next-label"><span lang="pt">Próximo projeto</span><span lang="en">Next project</span></p>
          <h2><Link href="/projetos/gupy-orchestrator/">Gupy Orchestrator →</Link></h2>
          <p><span lang="pt">Automação que lê as vagas da Gupy toda semana e me avisa no WhatsApp só o que é novo.</span><span lang="en">An automation that reads Gupy’s job listings every week and flags only what is new over WhatsApp.</span></p>
          <p className="minor-links"><Link href="/#projetos"><span lang="pt">Ver todos os projetos</span><span lang="en">See all projects</span></Link></p>
        </div>
        <div>
          <h2><span lang="pt">Vamos conversar</span><span lang="en">Let’s talk</span></h2>
          <p><span lang="pt">Estou procurando estágio em desenvolvimento, remoto ou presencial em Maceió. Se quiser falar sobre este projeto ou sobre uma vaga, é só escrever.</span><span lang="en">I’m looking for a development internship, remote or on-site in Maceió. If you want to talk about this project or about a role, just write.</span></p>
          <div className="actions">
            <a className="btn btn-primary" href="mailto:odomingosdavi@gmail.com"><span lang="pt">Enviar e-mail</span><span lang="en">Send an email</span></a>
            <a className="btn" href="https://www.linkedin.com/in/davidomingosdeoliveira/" rel="noopener">LinkedIn</a>
          </div>
        </div>
      </div>
    </section>
    </>
  );
}
