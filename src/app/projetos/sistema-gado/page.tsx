import Link from "next/link";
import type { Metadata } from "next";
import { CaseSummary } from "@/components/case-summary";
import { PageMeta } from "@/components/page-meta";
import { WeighingDemo } from "./weighing-demo";

/* Gerado de projetos/sistema-gado/index.html por scripts/html-to-tsx.mjs na
   migração para o Next.js. O conteúdo é o mesmo; mudaram os caminhos
   (relativos -> absolutos) e os nomes de atributo que o JSX escreve
   diferente. */

const META = {
  pt: {
    title: "Sistema-Gado · Estudo de caso · Davi Oliveira",
    desc: "Sistema-Gado: gestão de rebanho de corte e fluxo de caixa, em Flask e PostgreSQL com cálculos em views SQL.",
    ogdesc: "Sistema-Gado: gestão de rebanho e fluxo de caixa para fazenda de gado de corte, em Flask e PostgreSQL com cálculos em views SQL.",
  },
  en: {
    title: "Sistema-Gado · Case study · Davi Oliveira",
    desc: "Sistema-Gado: herd management and cash flow for a beef cattle farm, in Flask and PostgreSQL with the calculations in SQL views.",
    ogdesc: "Sistema-Gado: herd management and cash flow for a beef cattle farm, in Flask and PostgreSQL.",
  },
};

export const metadata: Metadata = {
  title: META.pt.title,
  description: META.pt.desc,
  alternates: { canonical: "/projetos/sistema-gado/" },
  openGraph: {
    type: "article",
    title: META.pt.title,
    description: META.pt.ogdesc,
    url: "/projetos/sistema-gado/",
    images: ["/assets/img/sistema-gado/rebanho.png"],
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
        <p className="eyebrow"><span lang="pt">Individual · Gestão de rebanho</span><span lang="en">Solo · Herd management</span></p>
        <h1>Sistema-Gado</h1>
        <p className="lede"><span lang="pt">Gestão de gado de corte: rebanho, fluxo de caixa e cotações num só lugar.</span><span lang="en">Beef cattle management: herd, cash flow and market prices in one place.</span></p>
          <dl className="case-stats">
        <div><dt><span lang="pt">Animais no rebanho</span><span lang="en">Head of cattle</span></dt><dd>235<small><span lang="pt">base de demonstração</span><span lang="en">demo database</span></small></dd></div>
        <div><dt><span lang="pt">Ganho de peso médio</span><span lang="en">Average weight gain</span></dt><dd>0,730<small><span lang="pt">kg por animal, por dia</span><span lang="en">kg per animal, per day</span></small></dd></div>
        <div><dt><span lang="pt">Engordando pouco</span><span lang="en">Gaining too little</span></dt><dd>17<small><span lang="pt">animais identificados pelo sistema</span><span lang="en">animals flagged by the system</span></small></dd></div>
        <div><dt><span lang="pt">Valor do rebanho ativo</span><span lang="en">Active herd value</span></dt><dd>R$ 433 mil<small><span lang="pt">calculado pelas cotações do dia</span><span lang="en">from the day’s market prices</span></small></dd></div>
      </dl>
    </div>
      <div className="container"><CaseSummary contribution={{ pt: 'Projeto individual: banco, backend e telas.', en: 'Solo project: database, backend and screens.' }} evidence={{ pt: 'Views SQL e telas do rebanho; números da base demo.', en: 'SQL views and herd screens; figures from demo data.' }} status={{ pt: 'Sem deploy ativo; roda localmente.', en: 'No live deployment; runs locally.' }} /></div>
      <div className="container case-layout">
        <div className="case-main">
          <figure className="case-cover" style={{ background: "#031e3e" }}>
            <img src="/assets/img/capas/agro.webp" alt="" width="1488" height="681" />
            <figcaption className="sr-only"><span lang="pt">Pesagem, banco de dados e evolução do peso</span><span lang="en">Weighing, database and weight over time</span></figcaption>
          </figure>
          <section>
            <h2><span lang="pt">Problema</span><span lang="en">Problem</span></h2>
            <p lang="pt">O controle do rebanho era feito em planilhas, que não calculavam o GMD (ganho médio diário de peso) de cada animal nem cruzavam as pesagens com o fluxo de caixa. Na prática, não dava para saber quais animais estavam crescendo abaixo do esperado. Num rebanho em que cada cabeça vale perto de R$ 2.000, um animal que não engorda passa meses consumindo pasto e suplemento sem dar retorno.</p>
            <p lang="en">Herd records lived in spreadsheets that didn’t calculate each animal’s ADG (average daily weight gain) or cross-reference weigh-ins with cash flow. In practice, there was no way to tell which animals were growing below target. When each head is worth close to R$ 2,000, an animal that isn’t gaining weight spends months eating pasture and supplements with no return.</p>
          </section>
          <section>
            <WeighingDemo />
          </section>
          <section>
            <h2><span lang="pt">Decisão principal: cálculos no banco, não no Python</span><span lang="en">Key decision: compute in the database, not in Python</span></h2>
            <p lang="pt">Testei uma sugestão de IA para esse cálculo, ela não performou e eu a rejeitei. A solução foi calcular no banco.</p>
            <p lang="en">I tested an AI suggestion for this calculation, it did not perform, and I rejected it. The answer was to compute it in the database.</p>
            <p lang="pt">O GMD de cada animal sai de uma única view: duas <code>window functions</code> marcam a primeira e a última pesagem, e o ganho é dividido pelo intervalo de dias. Em vez de trazer tudo para a memória do Flask e iterar animal por animal, uma view (<code>v_gmd_analitico</code>) usa CTE e window function e devolve o resultado pronto. O mesmo vale para o fluxo de caixa (<code>v_fluxo_caixa</code>, um <code>UNION</code> de compras, vendas, custos e medicações) e para as outras views do sistema.</p>
            <p lang="en">Each animal’s ADG comes out of a single view: two <code>window functions</code> mark the first and last weigh-in, and the weight gain is divided by the number of days between them. Instead of loading everything into Flask and looping animal by animal, a view (<code>v_gmd_analitico</code>) uses a CTE and a window function and returns the finished result. The same goes for cash flow (<code>v_fluxo_caixa</code>, a <code>UNION</code> of purchases, sales, costs and medications) and the system’s other views.</p>
            <p lang="pt">Por isso descartei o ORM. Ele trocaria uma query legível de 40 linhas por várias chamadas de método gerando SQL equivalente, só que mais difícil de ler e de otimizar com índices. O schema é versionado com yoyo-migrations, em SQL puro e com uma política de só adicionar.</p>
            <p lang="en">That’s why I dropped the ORM. It would have replaced a readable 40-line query with several method calls generating equivalent SQL that’s harder to read and to tune with indexes. The schema is versioned with yoyo-migrations, in plain SQL, with an additive-only policy.</p>
            <pre><code>{`CREATE OR REPLACE VIEW v_gmd_analitico AS
WITH pesagens_ordenadas AS (
    SELECT animal_id, data_pesagem, peso,
        ROW_NUMBER() OVER (PARTITION BY animal_id ORDER BY data_pesagem ASC)  AS rn_asc,
        ROW_NUMBER() OVER (PARTITION BY animal_id ORDER BY data_pesagem DESC) AS rn_desc
    FROM pesagens WHERE deleted_at IS NULL
),
primeira_ultima AS (
    SELECT animal_id,
        MAX(data_pesagem) FILTER (WHERE rn_asc  = 1) AS data_inicial,
        MAX(peso)         FILTER (WHERE rn_asc  = 1) AS peso_inicial,
        MAX(data_pesagem) FILTER (WHERE rn_desc = 1) AS data_final,
        MAX(peso)         FILTER (WHERE rn_desc = 1) AS peso_final
    FROM pesagens_ordenadas GROUP BY animal_id
)
SELECT a.user_id, a.id AS animal_id, a.brinco, p.peso_final,
    (p.peso_final - p.peso_inicial)  AS ganho_total,
    (p.data_final  - p.data_inicial) AS dias,
    -- gmd fica NULL quando todas as pesagens são do mesmo dia
    CASE WHEN (p.data_final - p.data_inicial) > 0
         THEN (p.peso_final - p.peso_inicial) / (p.data_final - p.data_inicial)
         END AS gmd
FROM primeira_ultima p
JOIN animais a ON p.animal_id = a.id
WHERE a.deleted_at IS NULL;`}</code></pre>
            <p className="code-note"><span lang="pt">A view que calcula o GMD de cada animal (<code>migrations/0001.baseline-schema.sql</code>). O <code>CASE</code> no fim evita divisão por zero em animais com pesagens só na mesma data. Esse caso quebrava a conta quando ela ainda rodava no Python.</span><span lang="en">The view that computes each animal’s ADG (<code>migrations/0001.baseline-schema.sql</code>). The trailing <code>CASE</code> avoids dividing by zero for animals whose weigh-ins are all on the same date. That case used to break the math back when it ran in Python.</span></p>
          </section>
          <section>
            <h2><span lang="pt">Stack</span><span lang="en">Stack</span></h2>
            <ul lang="pt"><li><strong>Flask</strong>: leve, sem ORM, porque o SQL puro era o requisito central</li><li><strong>PostgreSQL</strong>: window functions, views materializadas e índices parciais para o GMD</li><li><strong>Redis</strong>: cache</li><li><strong>Playwright</strong>: geração de PDF no servidor</li><li><strong>Flask-Limiter</strong>: limite de requisições no login e na exportação</li><li><strong>Railway</strong>: container e PostgreSQL gerenciado no mesmo provedor, para a versão hospedada</li></ul>
            <ul lang="en"><li><strong>Flask</strong>: lightweight, no ORM, since plain SQL was the core requirement</li><li><strong>PostgreSQL</strong>: window functions, materialized views and partial indexes for ADG</li><li><strong>Redis</strong>: caching</li><li><strong>Playwright</strong>: server-side PDF generation</li><li><strong>Flask-Limiter</strong>: rate limiting on login and export</li><li><strong>Railway</strong>: container and managed PostgreSQL from one provider, for the hosted version</li></ul>
          </section>
          <section>
            <h2><span lang="pt">Resultado</span><span lang="en">Outcome</span></h2>
            <p lang="pt">O projeto roda localmente, sem deploy ativo, e o código é aberto. Números da base de demonstração:</p>
            <p lang="en">The project runs locally, with no live deployment, and the code is open. Figures from the demo dataset:</p>
            <table className="metrics"><tbody>
              <tr><th scope="row"><span lang="pt">Animais no rebanho</span><span lang="en">Head of cattle</span></th><td>235</td></tr>
              <tr><th scope="row"><span lang="pt">GMD médio</span><span lang="en">Average ADG</span></th><td>0,730 kg/<span lang="pt">dia</span><span lang="en">day</span></td></tr>
              <tr><th scope="row"><span lang="pt">Animais abaixo do GMD mínimo</span><span lang="en">Animals below minimum ADG</span></th><td>17 (&lt; 0,395 kg/<span lang="pt">dia</span><span lang="en">day</span>)</td></tr>
              <tr><th scope="row"><span lang="pt">Valor do rebanho ativo</span><span lang="en">Active herd value</span></th><td>R$ 433.640,87</td></tr>
              <tr><th scope="row"><span lang="pt">Praças de cotação monitoradas</span><span lang="en">Price markets tracked</span></th><td>33</td></tr>
            </tbody></table>
            <p lang="pt">O painel lista direto os brincos dos 17 animais abaixo do GMD mínimo, algo que a planilha não mostrava.</p>
            <p lang="en">The dashboard lists the ear tags of the 17 animals below minimum ADG, something the spreadsheet never showed.</p>
            <figure><video src="/assets/video/sistema-gado.mp4" poster="/assets/video/sistema-gado-poster.jpg" width="1280" height="720" style={{ maxWidth: "100%", height: "auto" }} controls muted playsInline preload="none" aria-label="Vídeo com as telas de rebanho e financeiro do Sistema-Gado" /><figcaption><span lang="pt">O sistema em 13 segundos.</span><span lang="en">The system in 13 seconds (captions in Portuguese).</span></figcaption></figure>
            <figure><img src="/assets/img/sistema-gado/rebanho.webp"
              srcSet="/assets/img/sistema-gado/rebanho-700.webp 700w, /assets/img/sistema-gado/rebanho.webp 1400w"
              sizes="(min-width: 900px) 698px, calc(100vw - 32px)" alt="Tela de rebanho do Sistema-Gado" width="1400" height="900" loading="lazy" /><figcaption><span lang="pt">Tela de rebanho.</span><span lang="en">Herd screen.</span></figcaption></figure>
            <figure><img src="/assets/img/sistema-gado/financeiro.webp"
              srcSet="/assets/img/sistema-gado/financeiro-700.webp 700w, /assets/img/sistema-gado/financeiro.webp 1400w"
              sizes="(min-width: 900px) 698px, calc(100vw - 32px)" alt="Tela financeira do Sistema-Gado" width="1400" height="900" loading="lazy" /><figcaption><span lang="pt">Fluxo de caixa.</span><span lang="en">Cash flow.</span></figcaption></figure>
          </section>
          <section>
            <h2><span lang="pt">Próximos passos</span><span lang="en">Next steps</span></h2>
            <ul lang="pt">
              <li>Alertas de pesagem atrasada e de parto previsto</li>
              <li>Carência pós-medicação avisando antes de o animal ser vendido</li>
              <li>Permissões por papel (dono, gerente, vaqueiro) e convite de equipe</li>
              <li>Relatório de DRE completo</li>
              <li>Geração de PDF numa fila separada, para não segurar a requisição</li>
            </ul>
            <ul lang="en">
              <li>Alerts for overdue weigh-ins and expected calving</li>
              <li>Post-medication withdrawal period warning before an animal is sold</li>
              <li>Role-based permissions (owner, manager, farmhand) and team invites</li>
              <li>Full income statement report</li>
              <li>PDF generation moved to a separate queue, so it stops holding the request</li>
            </ul>
          </section>
        </div>
        <aside className="aside" aria-label="Ficha técnica">
          <dl><dt><span lang="pt">Papel</span><span lang="en">Role</span></dt><dd><span lang="pt">Individual</span><span lang="en">Solo</span></dd><dt><span lang="pt">Stack</span><span lang="en">Stack</span></dt><dd>Flask, PostgreSQL, Redis, Playwright</dd><dt><span lang="pt">Status</span><span lang="en">Status</span></dt><dd><span lang="pt">Sem deploy ativo; roda localmente</span><span lang="en">No live deployment; runs locally</span></dd></dl>
          <div className="actions"><a className="btn btn-primary" href="https://github.com/Dom1ng0s/sistema_gado" rel="noopener"><span lang="pt">Código no GitHub</span><span lang="en">Code on GitHub</span></a></div>
        </aside>
      </div>

    <section className="case-foot">
      <div className="container">
        <div>
          <p className="next-label"><span lang="pt">Próximo projeto</span><span lang="en">Next project</span></p>
          <h2><Link href="/projetos/gado-scraper/">Gado-Scraper →</Link></h2>
          <p><span lang="pt">Coletor em Python que busca o preço do boi em 33 regiões e arquiva o resultado.</span><span lang="en">A Python collector that fetches cattle prices from 33 regions and files the result.</span></p>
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
