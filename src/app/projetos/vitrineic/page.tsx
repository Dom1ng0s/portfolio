import Link from "next/link";
import type { Metadata } from "next";
import { CaseSummary } from "@/components/case-summary";
import { PageMeta } from "@/components/page-meta";
import { MatchingScene } from "@/components/portfolio-scenes";

const META = {
  pt: {
    title: "VitrineIC · Estudo de caso · Davi Oliveira",
    desc: "VitrineIC: plataforma do Instituto de Computação que liga projetos e estudantes a quem precisa de trabalho feito. Cuidei do banco, em 39 tabelas 3FN no PostgreSQL, e da condução técnica.",
    ogdesc: "VitrineIC: plataforma do Instituto de Computação que liga projetos e estudantes a quem precisa de trabalho feito. Cuidei do banco e da condução técnica.",
  },
  en: {
    title: "VitrineIC · Case study · Davi Oliveira",
    desc: "VitrineIC: the Institute of Computing's platform connecting projects and students to the people who need work done. I owned the database, 39 tables in 3NF on PostgreSQL, and the technical lead.",
    ogdesc: "VitrineIC: the Institute of Computing's platform connecting projects and students to the people who need work done. I owned the database and the technical lead.",
  },
};

export const metadata: Metadata = {
  title: META.pt.title,
  description: META.pt.desc,
  alternates: { canonical: "/projetos/vitrineic/" },
  openGraph: {
    type: "article",
    title: META.pt.title,
    description: META.pt.ogdesc,
    url: "/projetos/vitrineic/",
    images: ["/assets/img/vitrineic/catalogo.png"],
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
        <p className="eyebrow"><span lang="pt">Em equipe · Instituto de Computação da UFAL</span><span lang="en">Team · Institute of Computing, UFAL</span></p>
        <h1>VitrineIC</h1>
        <p className="lede"><span lang="pt">Plataforma que mostra o que os estudantes do Instituto de Computação sabem fazer e deixa quem precisa de software chegar até eles. Fui responsável pelo banco e pela condução técnica.</span><span lang="en">A platform that shows what the Institute of Computing’s students can do, and lets the people who need software reach them. I owned the database and the technical lead.</span></p>
      </div>
      <div className="container"><CaseSummary contribution={{ pt: 'Banco de dados e condução técnica em equipe de três.', en: 'Database and technical lead in a team of three.' }} evidence={{ pt: '39 tabelas nas migrações; fluxo de curadoria implementado.', en: '39 tables in migrations; curation flow implemented.' }} status={{ pt: 'Projeto acadêmico em evolução.', en: 'Academic project still evolving.' }} /></div>
      <div className="container case-layout">
        <div className="case-main">
          <figure className="case-cover" style={{ background: "#001c3c" }}>
            <img src="/assets/img/capas/vitrineic.webp" alt="" width="1484" height="586" />
            <figcaption className="sr-only"><span lang="pt">Projetos de estudantes se encaixando no pedido de uma organização</span><span lang="en">Student projects fitting an organization’s request</span></figcaption>
          </figure>
          <section>
            <h2><span lang="pt">O problema</span><span lang="en">The problem</span></h2>
            <p lang="pt">O Instituto de Computação produz projeto bom todo semestre, e ele morre na pasta de quem fez. Uma ONG da cidade que precisa de um sistema não tem onde procurar; um estudante que quer trabalhar de verdade não tem onde aparecer. O encontro entre os dois acontecia por quem conhecia quem.</p>
            <p lang="pt">O VitrineIC nasceu nas disciplinas de Programação 3 e ACE 1 para ser esse lugar: um catálogo público dos projetos e das competências de quem estuda ali, e um caminho formal para uma empresa, um órgão público ou um professor abrir uma demanda e chegar a um estudante.</p>
            <p lang="en">The Institute of Computing turns out good projects every semester, and they die in the folder of whoever built them. A local nonprofit that needs a system has nowhere to look; a student who wants real work has nowhere to be seen. The two met through who happened to know whom.</p>
            <p lang="en">VitrineIC came out of the Programação 3 and ACE 1 courses to be that place: a public catalogue of the projects and skills of the people studying there, and a formal route for a company, a public body or a professor to open a request and reach a student.</p>
          </section>
          <section>
            <h2 id="como-funciona"><span lang="pt">Como funciona</span><span lang="en">How it works</span></h2>
            <MatchingScene />
            <p lang="pt">São três papéis numa mesma base. O <strong>estudante</strong> faz o cadastro institucional, declara competências, idiomas e projetos, e se candidata ou responde a convites. O <strong>solicitante</strong> (empresa, ONG, órgão público ou professor) cadastra a organização e publica uma demanda com área, escopo, prazo e as competências que precisa. A <strong>curadoria</strong> tria cada demanda, vê um ranking de quem encaixa e sugere com justificativa.</p>
            <p lang="pt">A regra que organiza tudo é o aceite duplo: candidatura pressupõe o aceite do solicitante, convite pressupõe o aceite do estudante, e o contato de ninguém sai da API antes dos dois lados aceitarem. A condição está na consulta SQL que monta a resposta. O algoritmo ordena os perfis por cobertura das competências exigidas; quem decide continua sendo uma pessoa da curadoria.</p>
            <p lang="pt">O frontend é React com TypeScript, e a API é Fastify sobre PostgreSQL. Um único processo Node serve a API em <code>/api</code> e o frontend compilado, então a publicação é um serviço só, com uma URL.</p>
            <p lang="en">Three roles share one base. The <strong>student</strong> signs up with an institutional account, declares skills, languages and projects, and applies or answers invitations. The <strong>requester</strong> (a company, a nonprofit, a public body or a professor) registers the organization and posts a request with its field, scope, deadline and the skills it needs. The <strong>curation team</strong> screens each request, sees a ranking of who fits, and recommends with a written rationale.</p>
            <p lang="en">The rule that organizes everything is double consent: an application presupposes the requester’s acceptance, an invitation presupposes the student’s, and nobody’s contact details leave the API before both sides accept. The condition sits in the SQL query that builds the response. The algorithm orders profiles by how well they cover the required skills; the decision stays with a human on the curation team.</p>
            <p lang="en">The frontend is React with TypeScript, and the API is Fastify over PostgreSQL. A single Node process serves the API at <code>/api</code> and the compiled frontend, so deployment is one service, on one URL.</p>
            <figure><img src="/assets/img/vitrineic/catalogo.webp"
              srcSet="/assets/img/vitrineic/catalogo-700.webp 700w, /assets/img/vitrineic/catalogo.webp 1400w"
              sizes="(min-width: 900px) 698px, calc(100vw - 32px)" alt="Catálogo público de projetos do VitrineIC, com filtros por área" width="1400" height="875" loading="lazy" /><figcaption><span lang="pt">Catálogo público, com filtro por área. Os indicadores vêm do banco, não de número digitado na página.</span><span lang="en">The public catalogue, filtered by field. The figures come from the database, not from numbers typed into the page.</span></figcaption></figure>
          </section>
          <section>
            <h2><span lang="pt">Do JSON ao modelo relacional</span><span lang="en">From JSON to a relational model</span></h2>
            <p lang="pt">A primeira versão guardava cada entidade como um JSON dentro de uma coluna <code>data TEXT</code> no SQLite. Funcionava na apresentação: todo filtro era feito em memória, depois de ler a tabela inteira. O que me incomodava não era o desempenho com cinquenta linhas: era que o banco não sabia dizer o que era verdade. Nada impedia que a lista <code>skills[]</code> e o mapa <code>skillLevels{}</code> discordassem sobre quais competências o estudante tinha.</p>
            <p lang="pt">Abri aqueles JSON em 39 tabelas em 3FN no PostgreSQL. As decisões que importam: o estudante não guarda a unidade acadêmica, porque o curso já determina a unidade e manter os dois seria dependência transitiva; o solicitante ganhou chave substituta, porque antes a chave primária era o nome da organização e renomear a empresa quebrava toda demanda que apontava para ela; e e-mail e nome vivem só na conta, em vez de duplicados no perfil do estudante e no do solicitante.</p>
            <p lang="pt">A parte que eu refaria igual é onde a autorização mora. Toda leitura sai de um <code>snapshot()</code> que já aplica o recorte por papel dentro do SQL: a curadoria vê tudo, o solicitante vê as demandas da própria organização, o público vê só o que está aprovado. Motivo de recusa é visível ao solicitante e à curadoria, nunca ao estudante. Enquanto isso for consulta, e não <code>if</code> no JavaScript, esquecer de esconder um campo na interface não vaza dado.</p>
            <p lang="pt">Cada entidade sai em uma consulta só, com as coleções agregadas em JSON por <code>LEFT JOIN LATERAL</code>, em vez de uma consulta por linha. É o que permitiu trocar varredura total por índice sem explodir o número de idas ao banco.</p>
            <p lang="en">The first version stored each entity as JSON inside a <code>data TEXT</code> column in SQLite. It worked for the presentation: every filter ran in memory, after reading the whole table. What bothered me wasn’t performance over fifty rows: it was that the database couldn’t tell you what was true. Nothing stopped the <code>skills[]</code> list and the <code>skillLevels{}</code> map from disagreeing about which skills a student had.</p>
            <p lang="en">I opened those JSON blobs into 39 tables in third normal form on PostgreSQL. The decisions that matter: a student doesn’t store the academic unit, because the course already determines it and keeping both would be a transitive dependency; the requester got a surrogate key, because the primary key used to be the organization’s name and renaming a company broke every request pointing at it; and email and personal name live only on the account, instead of being duplicated across the student and requester profiles.</p>
            <p lang="en">The part I’d build the same way again is where authorization lives. Every read comes out of a <code>snapshot()</code> that applies the per-role cut inside the SQL: curation sees everything, a requester sees their own organization’s requests, the public sees only what is approved. A rejection reason is visible to the requester and to curation, never to the student. As long as that is a query and not an <code>if</code> in JavaScript, forgetting to hide a field in the interface doesn’t leak anything.</p>
            <p lang="en">Each entity comes back in a single query, with its collections aggregated into JSON by <code>LEFT JOIN LATERAL</code> rather than one query per row. That’s what made it possible to trade full scans for indexes without multiplying round trips to the database.</p>
          </section>
          <section>
            <h2><span lang="pt">Limitações</span><span lang="en">Limitations</span></h2>
            <p lang="pt">Toda rota de escrita devolve o estado inteiro, e o cliente ainda faz polling de <code>/api/state</code> a cada 30 segundos com a aba visível. Enquanto for assim, o custo da consulta de estado se multiplica por ação do usuário. Estudantes e demandas já saem paginados; interesses e solicitantes ainda são lidos por inteiro para manter o filtro de contato de pé.</p>
            <p lang="pt">O score de match é cobertura pura das competências exigidas. O nível declarado no onboarding é coletado e devolvido pela API, mas ainda não entra na conta, e a demanda também não declara nível exigido. Dar peso a isso é decisão de produto, não de código, e está registrada em ata.</p>
            <p lang="pt">A base de exemplo é de demonstração: o banco sobe vazio e as contas de teste só existem em desenvolvimento. Em desenvolvimento o envio de e-mail grava arquivo em disco, sem serviço externo.</p>
            <p lang="en">Every write route returns the entire state, and the client still polls <code>/api/state</code> every 30 seconds while the tab is visible. As long as that holds, the cost of the state query multiplies with each user action. Students and requests are already paginated; interests and requesters are still read in full to keep the contact filter correct.</p>
            <p lang="en">The match score is pure coverage of the required skills. The level declared at onboarding is collected and returned by the API, but doesn’t yet count toward the score, and requests don’t declare a required level either. Weighting that is a product decision, not a coding one, and it’s on the record in the meeting minutes.</p>
            <p lang="en">The sample data is for demonstration: the database comes up empty and the test accounts exist only in development. In development, outgoing mail is written to disk instead of going through an external service.</p>
          </section>
          <section>
            <h2><span lang="pt">Fale comigo</span><span lang="en">Get in touch</span></h2>
            <p lang="pt">Posso abrir o modelo de dados e explicar cada decisão de normalização, ou mostrar como a autorização é escrita na consulta. Mensagem no LinkedIn ou e-mail, os dois chegam em mim.</p>
            <p lang="en">I can open the data model and walk through each normalization decision, or show how authorization is written into the query. A LinkedIn message or an email, both reach me.</p>
            <div className="actions">
              <a className="btn btn-primary" href="https://github.com/Dom1ng0s/VitrineIC" rel="noopener"><span lang="pt">Ver o código</span><span lang="en">See the code</span></a>
              <a className="btn" href="mailto:odomingosdavi@gmail.com?subject=VitrineIC"><span lang="pt">Enviar e-mail</span><span lang="en">Send an email</span></a>
            </div>
          </section>
        </div>
        <aside className="aside" aria-label="Ficha técnica">
          <dl><dt><span lang="pt">Papel</span><span lang="en">Role</span></dt><dd><span lang="pt">Equipe de três · banco de dados e condução técnica</span><span lang="en">Team of three · database and technical lead</span></dd><dt><span lang="pt">Stack</span><span lang="en">Stack</span></dt><dd>React, TypeScript, Fastify, PostgreSQL, Vitest</dd><dt><span lang="pt">Banco</span><span lang="en">Database</span></dt><dd><span lang="pt">39 tabelas em 3FN, migradas de JSON em coluna de texto</span><span lang="en">39 tables in 3NF, migrated from JSON in a text column</span></dd><dt><span lang="pt">Papéis</span><span lang="en">Roles</span></dt><dd><span lang="pt">Estudante, solicitante e curadoria, com aceite duplo antes de liberar contato</span><span lang="en">Student, requester and curation, with double consent before contact is released</span></dd><dt><span lang="pt">Contexto</span><span lang="en">Context</span></dt><dd><span lang="pt">Programação 3 e ACE 1 · Instituto de Computação da UFAL</span><span lang="en">Programação 3 and ACE 1 · Institute of Computing, UFAL</span></dd></dl>
        </aside>
      </div>

    <section className="case-foot">
      <div className="container">
        <div>
          <p className="next-label"><span lang="pt">Próximo projeto</span><span lang="en">Next project</span></p>
          <h2><Link href="/projetos/radar-de-vagas/">Radar de Vagas →</Link></h2>
          <p><span lang="pt">Agentes que varrem vagas e editais e só avisam quando há ação pendente.</span><span lang="en">Agents that scan jobs and public calls and speak up only when something needs doing.</span></p>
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
