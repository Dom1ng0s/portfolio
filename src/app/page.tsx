import Link from "next/link";
import { PageMeta } from "@/components/page-meta";
import { PortfolioStory } from "@/components/portfolio-story";
import { ProjectCard, ShotSlot, T } from "@/components/project-card";

const META = {
  pt: {
    title: "Davi Oliveira · Fullstack Developer",
    desc: "Desenvolvedor fullstack, estudante de Computação na UFAL e desenvolvedor web no GEDO. Automação e IA como diferencial. Disponível para estágio.",
    ogdesc: "Sistemas web de ponta a ponta para problemas reais. Disponível para estágio em TI.",
  },
  en: {
    title: "Davi Oliveira · Fullstack Developer",
    desc: "Fullstack developer, Computer Science student at UFAL, Brazil, and web developer at GEDO. Automation and AI as an edge. Open to internships.",
    ogdesc: "End-to-end web systems for real problems. Open to IT internships.",
  },
};

const PERSON = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Davi Domingos de Oliveira",
  url: "https://davioliveira.is-a.dev/",
  image: "https://davioliveira.is-a.dev/assets/img/profile.jpg",
  jobTitle: "Desenvolvedor web",
  alumniOf: { "@type": "CollegeOrUniversity", name: "Universidade Federal de Alagoas" },
  address: { "@type": "PostalAddress", addressLocality: "Maceió", addressRegion: "AL", addressCountry: "BR" },
  knowsLanguage: ["pt-BR", "en", "es"],
  sameAs: ["https://www.linkedin.com/in/davidomingosdeoliveira/", "https://github.com/Dom1ng0s"],
};

export default function Home() {
  return (
    <>
      <PageMeta pt={META.pt} en={META.en} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(PERSON) }} />

      {/* Hero */}
      <section className="hero" id="top">
        <div className="container">
          <div className="hero-intro">
            {/* Primeira pergunta de quem recruta: está disponível? */}
            <p className="availability">
              <T pt="Estágio: remoto 30h ou presencial em Maceió" en="Internship: 30h remote or on-site in Maceió" />
            </p>
            <h1>Davi Domingos de Oliveira</h1>
            <p className="role">Fullstack Developer</p>
            <p className="lede">
              <T
                pt="Construo sistemas web de ponta a ponta para problemas reais, com automação e IA como diferencial."
                en="I build end-to-end web systems for real problems, with automation and AI as my edge."
              />
            </p>
            <p className="meta">
              <T
                pt="Ciência da Computação na UFAL, 5º semestre de 8 · Desenvolvedor web no GEDO, laboratório da UFAL"
                en="Computer Science at UFAL, semester 5 of 8 · Web developer at GEDO, a UFAL research lab"
              />
            </p>
            <div className="actions hero-actions">
              <a className="btn btn-primary" href="mailto:odomingosdavi@gmail.com">
                <T pt="Enviar e-mail" en="Email me" />
              </a>
              <a className="btn" href="https://www.linkedin.com/in/davidomingosdeoliveira/" rel="noopener">
                LinkedIn
              </a>
              <a className="btn" href="https://github.com/Dom1ng0s" rel="noopener">
                GitHub
              </a>
              <a className="btn" href="/assets/davi-oliveira-curriculo.pdf" target="_blank" rel="noopener">
                <T pt="Currículo (PDF)" en="Résumé (PDF)" />
              </a>
            </div>
            <div className="minor-links">
              <Link href="/#projetos">
                <T pt="Ver projetos ↓" en="See projects ↓" />
              </Link>
            </div>
          </div>
          <PortfolioStory />
        </div>
      </section>

      <hr className="rule" />

      {/* Projetos */}
      <section id="projetos">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">
              <span className="eyebrow-num" aria-hidden="true">01</span>
              <span lang="pt">Projetos</span>
              <span lang="en">Projects</span>
            </p>
            <h2>
              <span lang="pt">O que construí</span>
              <span lang="en">What I’ve built</span>
            </h2>
          </div>

          <ProjectCard
            variant="featured"
            title={{ pt: "RastrIA", en: "RastrIA" }}
            tag={{ pt: "Produto institucional", en: "Institutional product" }}
            kind={{ pt: "Em equipe · Em desenvolvimento", en: "Team · In development" }}
            problem={{
              pt: "Os dados de saúde e desempenho físico dos policiais da PMAL ficam espalhados em registros separados, sem uma visão única para a instituição.",
              en: "Health and fitness data for Alagoas Military Police officers is scattered across separate records, with no single view for the institution.",
            }}
            built={{
              pt: "Em equipe, uma plataforma institucional com API em Django REST e interface em React, com acesso separado por papel: o comando não vê dado clínico individual. Trabalho nas duas pontas.",
              en: "As a team, an institutional platform with a Django REST API and a React interface, with role-based access: command staff never see individual clinical data. I work on both ends.",
            }}
            result={{
              pt: "Auditoria de acessibilidade em 30 rotas gerou 18 correções, e a verificação virou teste automático para evitar regressão. O MVP está em desenvolvimento, com versão de testes no ar.",
              en: "An accessibility audit of 30 routes produced 18 fixes, and the checks became automated tests to prevent regressions. The MVP is in development, with a test build online.",
            }}
            stack={["Django", "Django REST Framework", "React", "Tailwind"]}
            links={[
              { href: "/projetos/rastria/", label: { pt: "Estudo de caso", en: "Case study" }, context: "RastrIA" },
              { href: "https://rastria.up.railway.app/", label: { pt: "Demo", en: "Demo" }, context: "RastrIA" },
              { href: "https://github.com/Dom1ng0s/RastrIA", label: { pt: "Código no GitHub", en: "Code on GitHub" }, context: "RastrIA" },
            ]}
            visual={<img className="card-img" src="/assets/img/rastria/landing-700.webp" srcSet="/assets/img/rastria/landing-700.webp 700w, /assets/img/rastria/landing.webp 1400w" sizes="(min-width: 860px) 560px, calc(100vw - 32px)" alt="Página inicial do RastrIA" width={1400} height={793} loading="lazy" />}
          />

          <ProjectCard
            variant="wide"
            title={{ pt: "VitrineIC", en: "VitrineIC" }}
            tag={{ pt: "Plataforma web", en: "Web platform" }}
            kind={{ pt: "Em equipe · Instituto de Computação", en: "Team · Institute of Computing" }}
            problem={{
              pt: "Quem precisa de software não tinha onde encontrar os estudantes e projetos do Instituto de Computação, e o contato dependia de quem conhecia quem.",
              en: "People who needed software had nowhere to find the Institute of Computing’s students and projects, so contact depended on who knew whom.",
            }}
            built={{
              pt: "Em equipe de três, um catálogo público e um fluxo de demandas em React, Fastify e PostgreSQL. Cuidei do banco de dados e da condução técnica.",
              en: "In a team of three, a public catalog and a request flow in React, Fastify and PostgreSQL. I owned the database and the technical lead.",
            }}
            result={{
              pt: "Migrei JSON guardado em texto para 39 tabelas normalizadas (3FN). O contato só é liberado pela API depois que os dois lados aceitam.",
              en: "I migrated JSON stored as text into 39 normalized tables (3NF). The API releases contact details only after both sides accept.",
            }}
            stack={["React", "TypeScript", "Fastify", "PostgreSQL", "Vitest"]}
            links={[
              { href: "/projetos/vitrineic/", label: { pt: "Estudo de caso", en: "Case study" }, context: "VitrineIC" },
              { href: "https://github.com/Dom1ng0s/VitrineIC", label: { pt: "Código no GitHub", en: "Code on GitHub" }, context: "VitrineIC" },
            ]}
            visual={<img className="card-img" src="/assets/img/vitrineic/catalogo-700.webp" srcSet="/assets/img/vitrineic/catalogo-700.webp 700w, /assets/img/vitrineic/catalogo.webp 1400w" sizes="(min-width: 860px) 560px, calc(100vw - 32px)" alt="Catálogo público de projetos do VitrineIC" width={1400} height={875} loading="lazy" />}
          />

          <div className="grid">
            <ProjectCard
              title={{ pt: "Radar de Vagas", en: "Job Radar" }}
              tag={{ pt: "Automação com IA", en: "AI automation" }}
              kind={{ pt: "Individual · Cinco agentes", en: "Solo · Five agents" }}
              problem={{
                pt: "Encontrar estágio compatível exigia ler cada vaga até o fim atrás do requisito que me eliminava.",
                en: "Finding a matching internship meant reading every posting to the end, hunting for the requirement that ruled me out.",
              }}
              built={{
                pt: "Agentes que varrem sites de vagas e editais, aplicam o mesmo critério e só me chamam no WhatsApp quando há algo a fazer.",
                en: "Agents that scan job sites and public calls, apply the same rules and message me on WhatsApp only when there is something to do.",
              }}
              result={{
                pt: "Aprendi que o gargalo era enviar a candidatura, não achar a vaga, e criei um agente que monta o kit de envio.",
                en: "I learned the bottleneck was sending applications, not finding them, so I added an agent that assembles the application kit.",
              }}
              stack={["Python", "OpenBot", "MCP", "JSON Schema"]}
              links={[{ href: "/projetos/radar-de-vagas/", label: { pt: "Estudo de caso", en: "Case study" }, context: "Radar de Vagas" }]}
              note={{ pt: "Código ainda não publicado", en: "Code not published yet" }}
              visual={
                <div className="radar-visual" aria-hidden="true">
                  <div className="sources">{["Gupy", "Inhire", "Sólides", "Greenhouse", "Lever", "Workable", "UFAL · FAPEAL"].map((source) => <span key={source}>{source}</span>)}</div>
                  <div className="flow"><span><T pt="Fontes" en="Sources" /></span><b>→</b><span><T pt="Crivo" en="Screening" /></span><b>→</b><span>WhatsApp</span></div>
                </div>
              }
            />

            <ProjectCard
              title={{ pt: "Agro e Dados", en: "Agriculture and data" }}
              tag={{ pt: "Banco de dados e coleta", en: "Database and data collection" }}
              kind={{ pt: "Individual · Sistema-Gado e Gado-Scraper", en: "Solo · Sistema-Gado and Gado-Scraper" }}
              problem={{
                pt: "Planilhas não calculavam o ganho de peso de cada animal, e o preço do boi não tinha fonte oficial que um programa pudesse consultar.",
                en: "Spreadsheets did not calculate each animal’s weight gain, and cattle prices had no official source a program could query.",
              }}
              built={{
                pt: "Um sistema em Flask e PostgreSQL para rebanho e caixa, e um coletor em Python que busca cotações de 33 praças pelo GitHub Actions.",
                en: "A Flask and PostgreSQL system for herd and cash flow, and a Python collector that fetches prices from 33 markets through GitHub Actions.",
              }}
              result={{
                pt: "Testei e rejeitei uma sugestão de IA que não performava e calculei o ganho de peso numa view SQL. O coletor somou 171 coletas em 181 dias (até 26/06/2026).",
                en: "I tested and rejected an AI suggestion that did not perform, then computed weight gain in a SQL view. The collector logged 171 snapshots in 181 days (up to 26 Jun 2026).",
              }}
              stack={["Flask", "PostgreSQL", "Python", "pandas", "GitHub Actions"]}
              links={[
                { href: "/projetos/sistema-gado/", label: { pt: "Caso: sistema", en: "Case: system" }, context: "Sistema-Gado" },
                { href: "/projetos/gado-scraper/", label: { pt: "Caso: coletor", en: "Case: collector" }, context: "Gado-Scraper" },
                { href: "https://github.com/Dom1ng0s/sistema_gado", label: { pt: "Código: sistema", en: "Code: system" }, context: "Sistema-Gado" },
                { href: "https://github.com/Dom1ng0s/Gado-Scraper", label: { pt: "Código: coletor", en: "Code: collector" }, context: "Gado-Scraper" },
              ]}
              visual={
                <div className="shot-pair">
                  <img className="card-img" src="/assets/img/sistema-gado/rebanho-700.webp" alt="Tela de rebanho do Sistema-Gado, com ganho de peso médio e alertas" width={700} height={450} loading="lazy" />
                  <img className="card-img" src="/assets/img/gado-scraper/workflow-700.webp" alt="Execução do workflow do Gado-Scraper no GitHub Actions" width={700} height={382} loading="lazy" />
                </div>
              }
            />
          </div>

          <h3 className="grid-title"><T pt="Também com IA" en="Also with AI" /></h3>
          <div className="grid grid-compact">
            <ProjectCard
              variant="compact"
              title={{ pt: "Polymorph", en: "Polymorph" }}
              tag={{ pt: "Automação com IA", en: "AI automation" }}
              kind={{ pt: "Individual · Ferramenta de terminal", en: "Solo · Command-line tool" }}
              problem={{
                pt: "Adaptar o currículo à mão para cada vaga é lento e repetitivo.",
                en: "Tailoring a résumé by hand for every job posting is slow and repetitive.",
              }}
              built={{
                pt: "Programa de terminal que usa o Gemini para gerar um PDF adaptado à vaga, a partir do currículo em JSON.",
                en: "A terminal program that uses Gemini to turn a JSON résumé into a PDF tailored to the posting.",
              }}
              result={{
                pt: "O prompt proíbe inventar informações. Cache e backoff tratam o limite de requisições.",
                en: "The prompt forbids making things up. Caching and backoff handle the rate limit.",
              }}
              stack={["Python", "Gemini API"]}
              links={[{ href: "https://github.com/Dom1ng0s/polymorph", label: { pt: "Código no GitHub", en: "Code on GitHub" }, context: "Polymorph" }]}
              visual={<ShotSlot flow={{ pt: "Currículo + vaga → PDF adaptado", en: "Résumé + job posting → tailored PDF" }} />}
            />

            <ProjectCard
              variant="compact"
              title={{ pt: "Claude-Skills", en: "Claude-Skills" }}
              tag={{ pt: "IA na engenharia", en: "AI in engineering" }}
              kind={{ pt: "Individual · Claude Code", en: "Solo · Claude Code" }}
              problem={{
                pt: "Pedir revisão de código num chat dá respostas soltas, sem um processo que se repita.",
                en: "Asking a chat to review code gives loose answers, with no process you can repeat.",
              }}
              built={{
                pt: "Skills para o Claude Code que rodam auditoria, testes, documentação e checagem pré-deploy no terminal.",
                en: "Claude Code skills that run audits, tests, documentation and pre-deploy checks in the terminal.",
              }}
              result={{
                pt: "IA usada como ferramenta, com processo definido e verificação.",
                en: "AI used as a tool, with a defined process and verification.",
              }}
              stack={["Claude Code", "Python"]}
              links={[{ href: "https://github.com/Dom1ng0s/Claude-Skills", label: { pt: "Código no GitHub", en: "Code on GitHub" }, context: "Claude-Skills" }]}
              visual={<ShotSlot flow={{ pt: "Auditoria · Testes · Docs · Pré-deploy", en: "Audit · Tests · Docs · Pre-deploy" }} />}
            />
          </div>
        </div>
      </section>

      <hr className="rule" />

      {/* Sobre */}
      <section id="sobre">
        <div className="container about">
          <img
            className="about-photo"
            src="/assets/img/profile-520.webp"
            srcSet="/assets/img/profile-520.webp 520w, /assets/img/profile.webp 1182w"
            sizes="260px"
            alt="Foto de Davi Domingos de Oliveira"
            width={1182}
            height={1182}
            loading="lazy"
          />
          <div>
            <p className="eyebrow">
              <span className="eyebrow-num" aria-hidden="true">02</span>
              <span lang="pt">Sobre</span>
              <span lang="en">About</span>
            </p>
            <h2>
              <span lang="pt">Sobre mim</span>
              <span lang="en">About me</span>
            </h2>
            <p lang="pt">
              Estudo Ciência da Computação na UFAL, no 5º semestre de 8, com
              formatura prevista em dezembro de 2028. Sou desenvolvedor web no
              GEDO, laboratório da UFAL, no InovaSelect, um sistema em Django.
              Antes, no Laboratório TOCA, desenvolvi minigames em Unity e C#
              para o Loodus, um app que ensina Libras a crianças.
            </p>
            <p lang="pt">
              Meu foco é desenvolvimento web, automação e IA aplicada, com
              interesse em dados. Uso Claude Code e Codex como ferramentas de
              engenharia.
            </p>
            <p lang="en">
              I study Computer Science at UFAL, in semester 5 of 8, and expect
              to graduate in December 2028. I’m a web developer at GEDO, a UFAL
              research lab, working on InovaSelect, a Django system. Before
              that, at the TOCA Lab, I built minigames in Unity and C# for
              Loodus, an app that teaches Brazilian Sign Language to children.
            </p>
            <p lang="en">
              I focus on web development, automation and applied AI, with an
              interest in data. I use Claude Code and Codex as engineering
              tools.
            </p>

            <div className="facts">
              <div>
                <h3>
                  <span lang="pt">Experiência</span>
                  <span lang="en">Experience</span>
                </h3>
                <ol className="timeline">
                  <li className="is-current">
                    <div className="tl-when">
                      <span lang="pt">set. 2026 até hoje</span>
                      <span lang="en">Sep 2026 to now</span>
                    </div>
                    <div className="tl-what">
                      <h4>
                        <span lang="pt">
                          Desenvolvedor web · InovaSelect, GEDO (UFAL)
                        </span>
                        <span lang="en">
                          Web developer · InovaSelect, GEDO (UFAL)
                        </span>
                      </h4>
                      <p>
                        <span lang="pt">
                          Sistema de apoio à decisão multicritério em Django, no
                          edital PIBITI 03/2026.
                        </span>
                        <span lang="en">
                          A multi-criteria decision support system in Django,
                          under the PIBITI 03/2026 grant.
                        </span>
                      </p>
                    </div>
                  </li>
                  <li>
                    <div className="tl-when">
                      <span lang="pt">fev. a out. 2026</span>
                      <span lang="en">Feb to Oct 2026</span>
                    </div>
                    <div className="tl-what">
                      <h4>
                        <span lang="pt">
                          Desenvolvimento Unity/C# ·{" "}
                          <a href="https://loodus.app.br/" rel="noopener">
                            Loodus
                          </a>
                          , Laboratório TOCA (IC/UFAL)
                        </span>
                        <span lang="en">
                          Unity/C# development ·{" "}
                          <a href="https://loodus.app.br/" rel="noopener">
                            Loodus
                          </a>
                          , TOCA Lab (IC/UFAL)
                        </span>
                      </h4>
                      <p>
                        <span lang="pt">
                          Minigames de um app que ensina Libras a crianças
                          surdas e ouvintes.
                        </span>
                        <span lang="en">
                          Minigames for an app that teaches Brazilian Sign
                          Language to deaf and hearing children.
                        </span>
                      </p>
                    </div>
                  </li>
                  <li>
                    <div className="tl-when">
                      <span lang="pt">desde 2025</span>
                      <span lang="en">since 2025</span>
                    </div>
                    <div className="tl-what">
                      <h4>
                        <span lang="pt">Ciência da Computação · UFAL</span>
                        <span lang="en">B.Sc. Computer Science · UFAL</span>
                      </h4>
                      <p>
                        <span lang="pt">
                          5º semestre de 8, com formatura prevista em dezembro de 2028.
                        </span>
                        <span lang="en">
                          Semester 5 of 8, expected graduation in December 2028.
                        </span>
                      </p>
                    </div>
                  </li>
                  <li>
                    <div className="tl-when">
                      <span lang="pt">2023</span>
                      <span lang="en">2023</span>
                    </div>
                    <div className="tl-what">
                      <h4>
                        <span lang="pt">
                          Vice-campeão nacional · Hackathon SEB
                        </span>
                        <span lang="en">
                          National runner-up · SEB Hackathon
                        </span>
                      </h4>
                      <p>
                        <span lang="pt">
                          Empresa parceira: Ligga Arena / Athletico Paranaense.
                        </span>
                        <span lang="en">
                          Partner company: Ligga Arena / Athletico Paranaense.
                        </span>
                      </p>
                    </div>
                  </li>
                  <li>
                    <div className="tl-when">
                      <span lang="pt">2022</span>
                      <span lang="en">2022</span>
                    </div>
                    <div className="tl-what">
                      <h4>
                        <span lang="pt">
                          Vice-campeão regional · Hackathon SEB
                        </span>
                        <span lang="en">
                          Regional runner-up · SEB Hackathon
                        </span>
                      </h4>
                      <p>
                        <span lang="pt">Empresa parceira: COPEL.</span>
                        <span lang="en">Partner company: COPEL.</span>
                      </p>
                    </div>
                  </li>
                </ol>
              </div>
              <div>
                <h3>Stack</h3>
                <div className="stack-group">
                  <strong>
                    <span lang="pt">Backend, onde uso com segurança</span>
                    <span lang="en">Backend, where I’m confident</span>
                  </strong>
                  <ul className="tags">
                    <li>Python</li>
                    <li>Django</li>
                    <li>Flask</li>
                    <li>SQL</li>
                    <li>C</li>
                  </ul>
                </div>
                <div className="stack-group">
                  <strong>
                    <span lang="pt">Frontend, em projeto real</span>
                    <span lang="en">Frontend, in real projects</span>
                  </strong>
                  <ul className="tags">
                    <li>JavaScript</li>
                    <li>React</li>
                    <li>Vite</li>
                    <li>Tailwind</li>
                    <li>HTML</li>
                    <li>CSS</li>
                  </ul>
                </div>
                <div className="stack-group">
                  <strong>
                    <span lang="pt">Também já usei</span>
                    <span lang="en">Also used</span>
                  </strong>
                  <ul className="tags">
                    <li>C#</li>
                    <li>Unity</li>
                    <li>Java</li>
                    <li>Docker</li>
                    <li>GitHub Actions</li>
                  </ul>
                </div>
                <div className="stack-group">
                  <strong>
                    <span lang="pt">Estudando agora</span>
                    <span lang="en">Learning now</span>
                  </strong>
                  <ul className="tags">
                    <li>Machine Learning</li>
                  </ul>
                </div>
                <div className="stack-group">
                  <strong>
                    <span lang="pt">Automação, IA e ferramentas</span>
                    <span lang="en">Automation, AI and tools</span>
                  </strong>
                  <ul className="tags">
                    <li>Claude Code</li>
                    <li>Codex</li>
                    <li>Gemini API</li>
                    <li>Linux</li>
                    <li>Git</li>
                  </ul>
                </div>
                <p className="lang-note">
                  <span lang="pt">
                    Idiomas: português (nativo), inglês (avançado), espanhol
                    (básico).
                  </span>
                  <span lang="en">
                    Languages: Portuguese (native), English (advanced), Spanish
                    (basic).
                  </span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <hr className="rule" />

      {/* Contato */}
      <section id="contato" className="contact">
        <div className="container">
          <p className="eyebrow">
            <span className="eyebrow-num" aria-hidden="true">03</span>
            <span lang="pt">Contato</span>
            <span lang="en">Contact</span>
          </p>
          <h2>
            <span lang="pt">Procuro estágio em TI.</span>
            <span lang="en">I’m looking for an IT internship.</span>
          </h2>
          <p>
            <span lang="pt">
              Remoto, 30h semanais, ou presencial em Maceió. Fale comigo pelo
              LinkedIn ou por e-mail.
            </span>
            <span lang="en">
              Remote, 30 hours a week, or on-site in Maceió, Brazil. Reach me on
              LinkedIn or by email.
            </span>
          </p>
          <div className="actions">
            <a
              className="btn btn-primary"
              href="https://www.linkedin.com/in/davidomingosdeoliveira/"
              rel="noopener"
            >
              <span lang="pt">Mensagem no LinkedIn</span>
              <span lang="en">Message me on LinkedIn</span>
            </a>
            <a className="btn" href="mailto:odomingosdavi@gmail.com">
              <span lang="pt">Enviar e-mail</span>
              <span lang="en">Send an email</span>
            </a>
          </div>
          <div className="minor-links">
            <a href="mailto:odomingosdavi@gmail.com">odomingosdavi@gmail.com</a>
            <a href="https://github.com/Dom1ng0s" rel="noopener">
              github.com/Dom1ng0s
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
