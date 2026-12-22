import Link from "next/link";
import type { Metadata } from "next";
import { CaseSummary } from "@/components/case-summary";
import { PageMeta } from "@/components/page-meta";
import { RastriaScene } from "@/components/portfolio-scenes";

/* Gerado de projetos/rastria/index.html por scripts/html-to-tsx.mjs na
   migração para o Next.js. O conteúdo é o mesmo; mudaram os caminhos
   (relativos -> absolutos) e os nomes de atributo que o JSX escreve
   diferente. */

const META = {
  pt: {
    title: "RastrIA · Estudo de caso · Davi Oliveira",
    desc: "RastrIA: plataforma institucional de saúde e desempenho físico em Django e React, feita em equipe para o Edital Centelha.",
    ogdesc: "RastrIA: plataforma institucional de saúde e desempenho físico em Django e React, feita em equipe para o Edital Centelha.",
  },
  en: {
    title: "RastrIA · Case study · Davi Oliveira",
    desc: "RastrIA: an institutional health and physical performance platform in Django and React, built as a team for the Centelha program.",
    ogdesc: "RastrIA: health and physical performance for institutions, in Django and React.",
  },
};

export const metadata: Metadata = {
  title: META.pt.title,
  description: META.pt.desc,
  alternates: { canonical: "/projetos/rastria/" },
  openGraph: {
    type: "article",
    title: META.pt.title,
    description: META.pt.ogdesc,
    url: "/projetos/rastria/",
    images: ["/assets/img/rastria/landing.png"],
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
        <p className="eyebrow"><span lang="pt">Projeto em equipe · Em desenvolvimento</span><span lang="en">Team project · In development</span></p>
        <h1>RastrIA</h1>
        <p className="lede"><span lang="pt">Plataforma de acompanhamento de saúde e desempenho físico para instituições, feita em equipe para o Edital Centelha.</span><span lang="en">A health and physical-performance tracking platform for institutions, built as a team for the Centelha program.</span></p>
          <dl className="case-stats">
        <div><dt><span lang="pt">Rotas auditadas</span><span lang="en">Routes audited</span></dt><dd>30<small><span lang="pt">18 correções geradas</span><span lang="en">18 fixes produced</span></small></dd></div>
        <div><dt><span lang="pt">Testes automatizados</span><span lang="en">Automated tests</span></dt><dd>109<small><span lang="pt">em 7 componentes</span><span lang="en">across 7 components</span></small></dd></div>
        <div><dt><span lang="pt">Varreduras de acessibilidade</span><span lang="en">Accessibility sweeps</span></dt><dd>43<small><span lang="pt">zero violações</span><span lang="en">zero violations</span></small></dd></div>
        <div><dt><span lang="pt">Itens essenciais WCAG</span><span lang="en">Essential WCAG items</span></dt><dd>15/15<small><span lang="pt">meta: 2.2 AA + eMAG 3.1</span><span lang="en">target: 2.2 AA + eMAG 3.1</span></small></dd></div>
      </dl>
    </div>
      <div className="container"><CaseSummary contribution={{ pt: 'Django e React na equipe; auditoria de acessibilidade.', en: 'Django and React on the team; accessibility audit.' }} evidence={{ pt: '30 rotas auditadas e 109 testes automatizados.', en: '30 routes audited and 109 automated tests.' }} status={{ pt: 'MVP em desenvolvimento; versão de testes no ar.', en: 'MVP in development; test build live.' }} /></div>
      <div className="container case-layout">
        <div className="case-main">
          <figure className="case-cover" style={{ background: "#011c38" }}>
            <img src="/assets/img/capas/rastria.webp" alt="" width="1346" height="802" />
            <figcaption className="sr-only"><span lang="pt">Fichas de saúde e treino reunidas num prontuário protegido</span><span lang="en">Health and training records brought together in one protected file</span></figcaption>
          </figure>
          <section>
            <h2><span lang="pt">Problema</span><span lang="en">Problem</span></h2>
            <p lang="pt">Na Polícia Militar de Alagoas, os dados de saúde e desempenho físico de cada policial ficam espalhados em registros separados. O RastrIA junta esses prontuários numa plataforma única, pensada para uso institucional (B2B/B2G): não existe cadastro público, e as contas são criadas pela própria instituição.</p>
            <p lang="en">At the Alagoas Military Police, each officer’s health and fitness data is scattered across separate records. RastrIA brings those records into a single platform built for institutional use (B2B/B2G): there’s no public sign-up, and accounts are provisioned by the institution itself.</p>
          </section>
          <section>
            <h2 id="arquitetura"><span lang="pt">Stack e arquitetura</span><span lang="en">Stack and architecture</span></h2>
            <RastriaScene />
            <p lang="pt">O sistema tem duas metades: a que guarda e protege os dados, feita em Django, e a tela que o usuário vê no navegador, feita em React. A primeira é uma API em Django REST Framework; a segunda, uma aplicação de página única com Vite e Tailwind. Os dois vivem no mesmo repositório (<code>backend/</code> e <code>frontend/</code>) e o deploy é feito no Railway. No time, trabalho nas duas pontas.</p>
            <p lang="en">The system has two halves: the one that stores and protects the data, built in Django, and the screen the user sees in the browser, built in React. The first is a Django REST Framework API; the second, a single-page app with Vite and Tailwind. Both live in the same repository (<code>backend/</code> and <code>frontend/</code>) and are deployed on Railway. I work on both ends of the stack.</p>
          </section>
          <section>
            <h2><span lang="pt">Decisões e dificuldades</span><span lang="en">Decisions and challenges</span></h2>
            <p lang="pt">Acessibilidade entrou como requisito, não como acabamento. O cliente é uma instituição pública, o que traz o eMAG 3.1 junto com a WCAG 2.2 AA, e isso muda o que dá para construir: componente sem foco visível, informação transmitida só por cor e gaveta que prende o teclado deixam de ser opção.</p>
            <p lang="en">Accessibility was a requirement, not a finish. The client is a public institution, which brings Brazil’s eMAG 3.1 alongside WCAG 2.2 AA, and that changes what can be built: a component with no visible focus, information carried by color alone, a drawer that traps the keyboard, none of those are options.</p>
            <p lang="pt">A parte difícil não foi corrigir, foi impedir que voltasse. Uma auditoria em setembro cobriu as 30 rotas e gerou 18 correções. Para que não houvesse regressão, boa parte da verificação virou teste: lint <code>jsx-a11y</code> em todo o <code>src</code>, axe por componente e uma varredura axe por página, que roda cada rota nos temas claro e escuro, com cada preferência de acessibilidade isolada, com o tour aberto e com a tela reduzida a 320px.</p>
            <p lang="en">The hard part wasn’t fixing things, it was keeping them fixed. A September audit covered all 30 routes and produced 18 fixes. To stop regressions, most of the checking became tests: <code>jsx-a11y</code> lint across <code>src</code>, axe per component, and an axe sweep per page that runs every route in light and dark themes, with each accessibility preference isolated, with the guided tour open, and with the screen narrowed to 320px.</p>
            <p lang="pt">A separação entre as duas pontas também foi decisão de projeto. O frontend roda sobre uma camada de dados simulada com TanStack Query, então as telas puderam ser construídas e testadas com estados de carregamento e de erro reais, sem esperar cada endpoint ficar pronto. E como o produto promete que o comando não vê dado clínico individual, a segregação de acesso por papel é testada em todos os pares de papel e rota.</p>
            <p lang="en">Splitting the two ends was a design decision too. The frontend runs on a mock data layer with TanStack Query, so screens could be built and tested against real loading and error states without waiting for each endpoint. And since the product promises that command staff never see individual clinical data, role-based access is tested across every role and route pair.</p>
          </section>
          <section>
            <h2><span lang="pt">Resultado</span><span lang="en">Outcome</span></h2>
            <p lang="pt">O projeto está em desenvolvimento. Uma versão de testes está no ar em <a href="https://rastria.up.railway.app/" rel="noopener">rastria.up.railway.app</a>.</p>
            <p lang="en">The project is in development. A test build is live at <a href="https://rastria.up.railway.app/" rel="noopener">rastria.up.railway.app</a>.</p>
            <figure><img src="/assets/img/rastria/landing.webp"
              srcSet="/assets/img/rastria/landing-700.webp 700w, /assets/img/rastria/landing.webp 1400w"
              sizes="(min-width: 900px) 698px, calc(100vw - 32px)" alt="Página inicial do RastrIA, com o resumo de indicadores de saúde" width="1400" height="793" loading="lazy" /><figcaption><span lang="pt">Página pública da versão de testes, em React com Tailwind.</span><span lang="en">Public page of the test build, in React with Tailwind.</span></figcaption></figure>
            <p lang="pt">A auditoria aberta em 23/09/2026 foi fechada em 03/10, com os 15 itens essenciais resolvidos e a verificação automática no lugar.</p>
            <p lang="en">The audit opened on 2026-09-23 was closed on 10-03, with all 15 essential items resolved and automated checking in place.</p>
          </section>
          <section>
            <h2><span lang="pt">Próximos passos</span><span lang="en">Next steps</span></h2>
            <ul lang="pt">
              <li>Validação com leitor de tela real, NVDA no Firefox e VoiceOver no iOS. Ferramenta automática cobre de 30% a 40% dos critérios da WCAG, e o eMAG exige as duas avaliações</li>
              <li>Ligar as telas à API, substituindo a camada de dados simulada</li>
              <li>Primeira entrega institucional</li>
            </ul>
            <ul lang="en">
              <li>Validation with a real screen reader, NVDA on Firefox and VoiceOver on iOS. Automated tools cover 30% to 40% of WCAG criteria, and eMAG requires both kinds of evaluation</li>
              <li>Connect the screens to the API, replacing the mock data layer</li>
              <li>First institutional release</li>
            </ul>
          </section>
        </div>
        <aside className="aside" aria-label="Ficha técnica">
          <dl><dt><span lang="pt">Papel</span><span lang="en">Role</span></dt><dd><span lang="pt">Fullstack (equipe)</span><span lang="en">Fullstack (team)</span></dd><dt><span lang="pt">Contexto</span><span lang="en">Context</span></dt><dd><span lang="pt">Edital Centelha</span><span lang="en">Centelha program</span></dd><dt><span lang="pt">Stack</span><span lang="en">Stack</span></dt><dd>Django, DRF, React, Vite, Tailwind</dd><dt><span lang="pt">Status</span><span lang="en">Status</span></dt><dd><span lang="pt">Em desenvolvimento</span><span lang="en">In development</span></dd></dl>
          <div className="actions"><a className="btn btn-primary" href="https://rastria.up.railway.app/" rel="noopener"><span lang="pt">Ver demo</span><span lang="en">View demo</span></a><a className="btn" href="https://github.com/Dom1ng0s/RastrIA" rel="noopener"><span lang="pt">Código no GitHub</span><span lang="en">Code on GitHub</span></a></div>
        </aside>
      </div>

    <section className="case-foot">
      <div className="container">
        <div>
          <p className="next-label"><span lang="pt">Próximo projeto</span><span lang="en">Next project</span></p>
          <h2><Link href="/projetos/vitrineic/">VitrineIC →</Link></h2>
          <p><span lang="pt">Plataforma do Instituto de Computação que liga projetos e estudantes a quem precisa de software.</span><span lang="en">The Institute of Computing’s platform connecting projects and students to people who need software.</span></p>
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
