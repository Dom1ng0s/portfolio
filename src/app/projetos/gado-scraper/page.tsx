import Link from "next/link";
import type { Metadata } from "next";
import { CaseSummary } from "@/components/case-summary";
import { PageMeta } from "@/components/page-meta";

/* Gerado de projetos/gado-scraper/index.html por scripts/html-to-tsx.mjs na
   migração para o Next.js. O conteúdo é o mesmo; mudaram os caminhos
   (relativos -> absolutos) e os nomes de atributo que o JSX escreve
   diferente. */

const META = {
  pt: {
    title: "Gado-Scraper · Estudo de caso · Davi Oliveira",
    desc: "Gado-Scraper: pipeline em GitHub Actions que coleta cotações de boi gordo de 33 praças e versiona o histórico no Git.",
    ogdesc: "Gado-Scraper: pipeline em GitHub Actions que coleta cotações de boi gordo de 33 praças e versiona o histórico no Git.",
  },
  en: {
    title: "Gado-Scraper · Case study · Davi Oliveira",
    desc: "Gado-Scraper: a GitHub Actions pipeline that collects cattle prices from 33 trading regions and versions the history in Git.",
    ogdesc: "Gado-Scraper: a GitHub Actions pipeline that files cattle prices from 33 trading regions.",
  },
};

export const metadata: Metadata = {
  title: META.pt.title,
  description: META.pt.desc,
  alternates: { canonical: "/projetos/gado-scraper/" },
  openGraph: {
    type: "article",
    title: META.pt.title,
    description: META.pt.ogdesc,
    url: "/projetos/gado-scraper/",
    images: ["/assets/img/gado-scraper/workflow.png"],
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
        <p className="eyebrow"><span lang="pt">Individual · Coleta agendada</span><span lang="en">Solo · Scheduled collection</span></p>
        <h1>Gado-Scraper</h1>
        <p className="lede"><span lang="pt">Um programa agendado busca o preço do boi em 33 regiões do país e arquiva cada coleta.</span><span lang="en">A scheduled program fetches cattle prices from 33 regions of Brazil and files each snapshot.</span></p>
          <dl className="case-stats">
        <div><dt><span lang="pt">Coletas diárias</span><span lang="en">Daily snapshots</span></dt><dd>171<small><span lang="pt">em 181 dias de operação</span><span lang="en">over 181 days running</span></small></dd></div>
        <div><dt><span lang="pt">Regiões monitoradas</span><span lang="en">Regions tracked</span></dt><dd>33<small><span lang="pt">cotações de boi gordo</span><span lang="en">fat-cattle prices</span></small></dd></div>
        <div><dt><span lang="pt">Linhas de histórico</span><span lang="en">Rows of history</span></dt><dd>5.115<small><span lang="pt">uma por região, por dia</span><span lang="en">one per region, per day</span></small></dd></div>
        <div><dt><span lang="pt">Custo de infra</span><span lang="en">Infra cost</span></dt><dd>R$ 0<small><span lang="pt">GitHub Actions + Git</span><span lang="en">GitHub Actions + Git</span></small></dd></div>
      </dl>
    </div>
      <div className="container"><CaseSummary contribution={{ pt: 'Pipeline individual de coleta e histórico de cotações.', en: 'Solo pipeline for collecting and versioning prices.' }} evidence={{ pt: 'Execuções no GitHub Actions e histórico em commits.', en: 'GitHub Actions runs and a commit-backed history.' }} status={{ pt: 'Última coleta salva em 09/11/2026; o workflow precisa de correção.', en: 'Last snapshot saved on 9 Nov 2026; the workflow needs a fix.' }} /></div>
      <div className="container case-layout">
        <div className="case-main">
          <figure className="case-cover" style={{ background: "#031e3e" }}>
            <img src="/assets/img/capas/agro.webp" alt="" width="1488" height="681" />
            <figcaption className="sr-only"><span lang="pt">Cotações das praças chegando ao banco de dados</span><span lang="en">Market prices flowing into the database</span></figcaption>
          </figure>
          <section>
            <h2><span lang="pt">Problema</span><span lang="en">Problem</span></h2>
            <p lang="pt">No Brasil não existe um jeito oficial de um programa consultar o preço do boi, o que a área chama de API pública. Os preços das 33 praças (as regiões onde o boi é negociado) só existem em páginas do site da Scot Consultoria, feitas para gente ler, e o desenho dessas páginas muda com frequência. O Sistema-Gado precisava desses preços todo dia para calcular o valor do rebanho.</p>
            <p lang="en">In Brazil there is no official way for a program to look up cattle prices, what the field calls a public API. The prices for the 33 trading regions exist only as pages on Scot Consultoria’s website, built for people to read, and those pages get redesigned often. Sistema-Gado needed those prices every day to value the herd.</p>
          </section>
          <section>
            <h2><span lang="pt">Git como banco de dados</span><span lang="en">Git as a database</span></h2>
            <p lang="pt">Em vez de contratar um banco de dados para guardar os preços, usei a mesma ferramenta em que programadores guardam o histórico do código. Ela já registra quem mudou o quê e quando, e não deixa reescrever o passado. Um histórico de preços precisa das duas coisas.</p>
            <p lang="en">Instead of paying for a database to store the prices, I used the same tool programmers use to keep the history of their code. It already records who changed what and when, and it does not let anyone rewrite the past. A price history needs both.</p>
            <p lang="pt">Um cron do GitHub Actions é agendado para todo dia às 09:00 UTC. Cada execução gera um commit com os JSONs do dia, o que resolve três coisas que um banco exigiria configurar à parte: o histórico não pode ser alterado, a infraestrutura não custa nada e qualquer fork já vem com o histórico completo. Para ver as cotações de um dia, basta <code>git show &lt;hash&gt;:cotacoes_boi_hoje.json</code>.</p>
            <p lang="en">A GitHub Actions cron job is scheduled every day at 09:00 UTC. Each run produces a commit with that day’s JSON files, which covers three things a database would need to be set up for separately: the history can’t be altered, the infrastructure is free, and any fork comes with the full history. To see a given day’s prices, just run <code>git show &lt;hash&gt;:cotacoes_boi_hoje.json</code>.</p>
            <figure><img src="/assets/img/gado-scraper/workflow.webp"
              srcSet="/assets/img/gado-scraper/workflow-700.webp 700w, /assets/img/gado-scraper/workflow.webp 1400w"
              sizes="(min-width: 900px) 698px, calc(100vw - 32px)" alt="Workflow do GitHub Actions" width="1400" height="764" loading="lazy" /><figcaption><span lang="pt">Execução diária no GitHub Actions.</span><span lang="en">Daily run on GitHub Actions.</span></figcaption></figure>
          </section>
          <section>
            <h2><span lang="pt">Dificuldade: HTML que muda</span><span lang="en">Challenge: HTML that keeps changing</span></h2>
            <p lang="pt">O ponto frágil de qualquer scraper é onde ele se ancora no HTML. Aqui a âncora é a string &quot;Funrural&quot;, uma coluna da tabela que se mantém estável há mais de um ano. As colunas são lidas pela posição, não pelo nome, porque o cabeçalho muda com o layout. Se a coleta falhar, o script tenta de novo até 3 vezes, com 5 segundos entre as tentativas. Se o erro persistir, chega uma notificação no Telegram com o link do log.</p>
            <p lang="en">The weak point of any scraper is where it anchors to the HTML. Here the anchor is the string &quot;Funrural&quot;, a table column that has stayed stable for over a year. Columns are read by position, not by name, because the header changes with the layout. If a run fails, the script retries up to 3 times, 5 seconds apart. If the error persists, a Telegram notification arrives with a link to the log.</p>
          </section>
          <section>
            <h2><span lang="pt">Resultado</span><span lang="en">Outcome</span></h2>
            <p lang="pt">Em 26/06/2026, eram 171 coletas diárias em 181 dias de operação e 5.115 linhas no histórico de boi gordo, uma por praça por dia. Os dados foram feitos para alimentar o Sistema-Gado.</p>
            <p lang="en">As of 2026-06-26: 171 daily snapshots over 181 days of operation and 5,115 rows of fat-cattle price history, one per market per day. The data was built to feed Sistema-Gado.</p>
          </section>
          <section>
            <h2><span lang="pt">Próximos passos</span><span lang="en">Next steps</span></h2>
            <ul lang="pt">
              <li>Conferir se o preço coletado faz sentido: faixa plausível e variação aceitável de um dia para o outro. Hoje o alerta avisa quando a coleta falha, mas não quando ela traz número errado</li>
              <li>Versionar também o HTML bruto do dia, para permitir reprocessar o histórico depois de corrigir o parser</li>
              <li>Guardar um HTML de exemplo no repositório para testar o parser no CI, sem depender da rede</li>
              <li>Segunda âncora de fallback, além da string &quot;Funrural&quot;</li>
            </ul>
            <ul lang="en">
              <li>Check whether the price makes sense: plausible range, acceptable day-over-day variation. Today the alert fires when a run fails, but not when it returns a wrong number</li>
              <li>Version the day’s raw HTML too, so the history can be reprocessed after a parser fix</li>
              <li>Keep an example HTML file in the repository to test the parser in CI, without the network</li>
              <li>A second fallback anchor beyond the &quot;Funrural&quot; string</li>
            </ul>
          </section>
        </div>
        <aside className="aside" aria-label="Ficha técnica">
          <dl><dt><span lang="pt">Papel</span><span lang="en">Role</span></dt><dd><span lang="pt">Individual</span><span lang="en">Solo</span></dd><dt><span lang="pt">Stack</span><span lang="en">Stack</span></dt><dd>Python, pandas, BeautifulSoup, GitHub Actions</dd><dt><span lang="pt">Fonte</span><span lang="en">Source</span></dt><dd>Scot Consultoria</dd><dt><span lang="pt">Usado por</span><span lang="en">Used by</span></dt><dd><Link href="/projetos/sistema-gado/">Sistema-Gado</Link></dd></dl>
          <div className="actions"><a className="btn btn-primary" href="https://github.com/Dom1ng0s/Gado-Scraper" rel="noopener"><span lang="pt">Código no GitHub</span><span lang="en">Code on GitHub</span></a></div>
        </aside>
      </div>

    <section className="case-foot">
      <div className="container">
        <div>
          <p className="next-label"><span lang="pt">Próximo projeto</span><span lang="en">Next project</span></p>
          <h2><Link href="/projetos/rastria/">RastrIA →</Link></h2>
          <p><span lang="pt">Plataforma institucional de saúde e desempenho físico em Django e React, feita em equipe.</span><span lang="en">An institutional health and fitness platform in Django and React, built as a team.</span></p>
          <p className="minor-links"><Link href="/#projetos"><span lang="pt">Ver todos os projetos</span><span lang="en">See all projects</span></Link></p>
        </div>
        <div>
          <h2><span lang="pt">Vamos conversar</span><span lang="en">Let’s talk</span></h2>
          <p><span lang="pt">Procuro estágio em TI: remoto, 30h semanais, ou presencial em Maceió. Se quiser falar sobre este projeto ou sobre uma vaga, é só escrever.</span><span lang="en">I’m looking for an IT internship: remote, 30 hours a week, or on-site in Maceió. If you want to talk about this project or about a role, just write.</span></p>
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
