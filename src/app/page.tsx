import Link from "next/link";
import { PageMeta } from "@/components/page-meta";
import { PortfolioStory } from "@/components/portfolio-story";
import { Cover, ProjectCard, T } from "@/components/project-card";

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
                pt="Construo sistemas web do banco de dados à interface, para problemas reais. Onde dá para automatizar, uso automação e IA."
                en="I build web systems, from the database to the interface, for real problems. Where something can be automated, I use automation and AI."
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
              pt: "Na PMAL, os dados de saúde e preparo físico de cada policial ficam em registros separados, e a instituição não consegue vê-los juntos.",
              en: "At the Alagoas Military Police, each officer’s health and fitness data sits in separate records, and the institution can’t see them together.",
            }}
            built={{
              pt: "Estou construindo com a equipe uma plataforma que junta esses prontuários, com API em Django REST e interface em React. Cada papel vê só o que pode: o comando não enxerga dado clínico individual. Trabalho nas duas pontas.",
              en: "My team and I are building a platform that brings those records together, with a Django REST API and a React interface. Each role sees only what it should: command staff can’t see individual clinical data. I work on both ends.",
            }}
            result={{
              pt: "A auditoria de acessibilidade passou pelas 30 rotas e gerou 18 correções. Boa parte da verificação virou teste automático, para o problema não voltar. O MVP está em desenvolvimento, com uma versão de testes no ar.",
              en: "The accessibility audit went through all 30 routes and led to 18 fixes. Much of the checking became automated tests, so the problems don’t come back. The MVP is in development, with a test build online.",
            }}
            stack={["Django", "Django REST Framework", "React", "Tailwind"]}
            links={[
              { href: "/projetos/rastria/", label: { pt: "Estudo de caso", en: "Case study" }, context: "RastrIA" },
              { href: "https://rastria.up.railway.app/", label: { pt: "Demo", en: "Demo" }, context: "RastrIA" },
              { href: "https://github.com/Dom1ng0s/RastrIA", label: { pt: "Código no GitHub", en: "Code on GitHub" }, context: "RastrIA" },
            ]}
            visual={<Cover art="rastria" alt="Ilustração: fichas de saúde e treino reunidas num prontuário protegido" shot={{ src: "/assets/img/rastria/landing-700.webp", alt: "Página inicial do RastrIA", width: 700, height: 397 }} />}
          />

          <ProjectCard
            variant="wide"
            title={{ pt: "VitrineIC", en: "VitrineIC" }}
            tag={{ pt: "Plataforma web", en: "Web platform" }}
            kind={{ pt: "Em equipe · Instituto de Computação", en: "Team · Institute of Computing" }}
            problem={{
              pt: "Quem precisava de software não sabia onde achar os estudantes do Instituto de Computação. O contato dependia de quem conhecia quem.",
              en: "People who needed software didn’t know where to find Institute of Computing students. Contact depended on who knew whom.",
            }}
            built={{
              pt: "Em três pessoas, fizemos um catálogo público e um fluxo de demandas em React, Fastify e PostgreSQL. Fiquei com o banco de dados e a condução técnica.",
              en: "Three of us built a public catalog and a request flow in React, Fastify and PostgreSQL. I took the database and the technical lead.",
            }}
            result={{
              pt: "A primeira versão guardava JSON em campos de texto, e eu migrei tudo para 39 tabelas em 3FN. A API só libera o contato depois que os dois lados aceitam.",
              en: "The first version kept JSON in text fields, and I migrated it all to 39 tables in 3NF. The API releases contact details only after both sides accept.",
            }}
            stack={["React", "TypeScript", "Fastify", "PostgreSQL", "Vitest"]}
            links={[
              { href: "/projetos/vitrineic/", label: { pt: "Estudo de caso", en: "Case study" }, context: "VitrineIC" },
              { href: "https://github.com/Dom1ng0s/VitrineIC", label: { pt: "Código no GitHub", en: "Code on GitHub" }, context: "VitrineIC" },
            ]}
            visual={<Cover art="vitrineic" alt="Ilustração: projetos de estudantes se encaixando no pedido de uma organização" shot={{ src: "/assets/img/vitrineic/catalogo-700.webp", alt: "Catálogo público de projetos do VitrineIC", width: 700, height: 438 }} />}
          />

          <div className="grid">
            <ProjectCard
              title={{ pt: "Radar de Vagas", en: "Job Radar" }}
              tag={{ pt: "Automação com IA", en: "AI automation" }}
              kind={{ pt: "Individual · Cinco agentes", en: "Solo · Five agents" }}
              problem={{
                pt: "Eu lia cada vaga até o fim só para achar, no último parágrafo, o requisito que me eliminava.",
                en: "I kept reading postings to the end only to find, in the last paragraph, the requirement that ruled me out.",
              }}
              built={{
                pt: "Montei agentes que varrem sites de vagas e editais, aplicam o mesmo critério e só me chamam no WhatsApp quando tenho algo a fazer.",
                en: "I set up agents that scan job sites and public calls, apply the same rules and message me on WhatsApp only when I have something to do.",
              }}
              result={{
                pt: "Achar vaga não era o problema. Eu travava na hora de me candidatar, então criei um agente que monta o kit de envio.",
                en: "Finding openings wasn’t the problem. I got stuck when it was time to apply, so I added an agent that puts the application kit together.",
              }}
              stack={["Python", "OpenBot", "MCP", "JSON Schema"]}
              links={[{ href: "/projetos/radar-de-vagas/", label: { pt: "Estudo de caso", en: "Case study" }, context: "Radar de Vagas" }]}
              note={{ pt: "Código ainda não publicado", en: "Code not published yet" }}
              visual={<Cover art="radar" alt="Ilustração: um radar encontra vagas, um filtro separa as compatíveis e o celular recebe o aviso" />}
            />

            <ProjectCard
              title={{ pt: "Agro e Dados", en: "Agriculture and data" }}
              tag={{ pt: "Banco de dados e coleta", en: "Database and data collection" }}
              kind={{ pt: "Individual · Sistema-Gado e Gado-Scraper", en: "Solo · Sistema-Gado and Gado-Scraper" }}
              problem={{
                pt: "A planilha não calculava quanto cada animal engordava, e não havia fonte oficial de preço do boi que um programa pudesse consultar.",
                en: "The spreadsheet didn’t work out how much weight each animal gained, and there was no official cattle price source a program could query.",
              }}
              built={{
                pt: "Fiz um sistema em Flask e PostgreSQL para rebanho e caixa, e um coletor em Python que busca o preço em 33 praças pelo GitHub Actions.",
                en: "I built a Flask and PostgreSQL system for the herd and cash flow, plus a Python collector that fetches prices from 33 markets through GitHub Actions.",
              }}
              result={{
                pt: "Testei uma sugestão de IA para o ganho de peso, ela não performou e eu descartei. O cálculo ficou numa view SQL. Até 26/06/2026, o coletor somava 171 coletas em 181 dias.",
                en: "I tried an AI suggestion for the weight gain math, it didn’t perform and I dropped it. The calculation lives in a SQL view. By 26 Jun 2026, the collector had 171 snapshots over 181 days.",
              }}
              stack={["Flask", "PostgreSQL", "Python", "pandas", "GitHub Actions"]}
              links={[
                { href: "/projetos/sistema-gado/", label: { pt: "Caso: sistema", en: "Case: system" }, context: "Sistema-Gado" },
                { href: "/projetos/gado-scraper/", label: { pt: "Caso: coletor", en: "Case: collector" }, context: "Gado-Scraper" },
                { href: "https://github.com/Dom1ng0s/sistema_gado", label: { pt: "Código: sistema", en: "Code: system" }, context: "Sistema-Gado" },
                { href: "https://github.com/Dom1ng0s/Gado-Scraper", label: { pt: "Código: coletor", en: "Code: collector" }, context: "Gado-Scraper" },
              ]}
              visual={<Cover art="agro" alt="Ilustração: gado na balança, banco de dados com cotações e gráfico de ganho de peso" shot={{ src: "/assets/img/sistema-gado/rebanho-700.webp", alt: "Tela de rebanho do Sistema-Gado", width: 700, height: 450 }} inset={{ src: "/assets/img/gado-scraper/workflow-700.webp", alt: "Execução do workflow do Gado-Scraper no GitHub Actions", width: 700, height: 382 }} />}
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
                pt: "Ajustar o currículo à mão para cada vaga toma tempo.",
                en: "Adjusting a résumé by hand for each posting takes time.",
              }}
              built={{
                pt: "Um programa de terminal lê o currículo em JSON e usa o Gemini para gerar um PDF ajustado à vaga.",
                en: "A terminal program reads the résumé in JSON and uses Gemini to produce a PDF fitted to the posting.",
              }}
              result={{
                pt: "O prompt proíbe inventar informação. Quando a API limita as requisições, o programa espera e tenta de novo, e guarda em cache o que já gerou.",
                en: "The prompt forbids making things up. When the API rate limits, the program waits and retries, and it caches what it has already generated.",
              }}
              stack={["Python", "Gemini API"]}
              links={[{ href: "https://github.com/Dom1ng0s/polymorph", label: { pt: "Código no GitHub", en: "Code on GitHub" }, context: "Polymorph" }]}
              visual={<Cover art="polymorph" alt="Ilustração: currículo e vaga passam por um modelo de IA e saem como um PDF ajustado" />}
            />

            <ProjectCard
              variant="compact"
              title={{ pt: "Claude-Skills", en: "Claude-Skills" }}
              tag={{ pt: "IA na engenharia", en: "AI in engineering" }}
              kind={{ pt: "Individual · Claude Code", en: "Solo · Claude Code" }}
              problem={{
                pt: "Pedir revisão de código num chat dá uma resposta diferente a cada vez, sem processo.",
                en: "Asking a chat to review code gets a different answer every time, with no process.",
              }}
              built={{
                pt: "Escrevi skills para o Claude Code que fazem auditoria, testes, documentação e checagem antes do deploy, direto no terminal.",
                en: "I wrote Claude Code skills that handle audits, tests, documentation and pre-deploy checks right in the terminal.",
              }}
              result={{
                pt: "Cada tarefa segue os mesmos passos, e o resultado passa por verificação.",
                en: "Each task follows the same steps, and the output gets checked.",
              }}
              stack={["Claude Code", "Python"]}
              links={[{ href: "https://github.com/Dom1ng0s/Claude-Skills", label: { pt: "Código no GitHub", en: "Code on GitHub" }, context: "Claude-Skills" }]}
              visual={<Cover art="claude-skills" alt="Ilustração: auditoria, testes, documentação, checagem e deploy em sequência" />}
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
                <div className="stack-group">
                  <strong>
                    <span lang="pt">Cursos da Anthropic</span>
                    <span lang="en">Anthropic courses</span>
                  </strong>
                  <ul className="tags">
                    <li>Claude 101</li>
                    <li>Claude Code 101</li>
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
