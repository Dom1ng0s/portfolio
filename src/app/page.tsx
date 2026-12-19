import Link from "next/link";
import { PageMeta } from "@/components/page-meta";
import { PortfolioStory } from "@/components/portfolio-story";

const META = {
  pt: {
    title: "Davi Oliveira · Fullstack Developer",
    desc: "Davi Domingos de Oliveira, desenvolvedor fullstack e estudante de Ciência da Computação na UFAL. Projetos em Django, React, Flask e SQL.",
    ogdesc: "Sistemas web de ponta a ponta, do banco de dados à interface.",
  },
  en: {
    title: "Davi Oliveira · Fullstack Developer",
    desc: "Davi Domingos de Oliveira, fullstack developer and Computer Science student at UFAL, Brazil. Projects in Django, React, Flask and SQL.",
    ogdesc: "Web systems end to end, from the database to the interface.",
  },
};

export default function Home() {
  return (
    <>
      <PageMeta pt={META.pt} en={META.en} />

      {/* Hero */}
      <section className="hero" id="top">
        <div className="container">
          <div className="hero-intro">
            {/* Primeira pergunta de quem recruta: está disponível? Fica acima
               do nome para ser respondida antes da primeira rolagem. */}
            <p className="availability">
              <span lang="pt">Disponível para estágio</span>
              <span lang="en">Available for an internship</span>
            </p>
            <h1>Davi Domingos de Oliveira</h1>
            <p className="role">Fullstack Developer</p>
            <p className="lede">
              <span lang="pt">
                Construo sistemas web de ponta a ponta, do banco de dados à
                interface, para problemas que vi de perto.
              </span>
              <span lang="en">
                I build web systems end to end, from the database to the
                interface, for problems I’ve seen up close.
              </span>
            </p>
            <p className="meta">
              <span lang="pt">
                Ciência da Computação na UFAL · Maceió, AL · Remoto ou
                presencial
              </span>
              <span lang="en">
                Computer Science at UFAL · Maceió, Brazil · Remote or on-site
              </span>
            </p>
            <div className="actions">
              <a
                className="btn btn-primary"
                href="/assets/davi-oliveira-curriculo.pdf"
                target="_blank"
                rel="noopener"
              >
                <span lang="pt">Currículo (PDF)</span>
                <span lang="en">Résumé (PDF)</span>
              </a>
              {/* Quem não quer o PDF quer ver o que foi construído: a segunda
                 rota sai do hero em vez de depender da rolagem. */}
              <Link className="btn" href="/#projetos">
                <span lang="pt">Ver projetos</span>
                <span lang="en">See projects</span>
                <span aria-hidden="true">↓</span>
              </Link>
            </div>
            <div className="minor-links">
              <a
                href="https://www.linkedin.com/in/davidomingosdeoliveira/"
                rel="noopener"
              >
                LinkedIn
              </a>
              <a href="https://github.com/Dom1ng0s" rel="noopener">
                github.com/Dom1ng0s
              </a>
              <a href="mailto:odomingosdavi@gmail.com">odomingosdavi@gmail.com</a>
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

          <article className="featured">
            <div className="featured-body">
              <p className="kind">
                <span lang="pt">
                  <b className="kind-tag">Fullstack</b> · Destaque · Em equipe ·
                  Em desenvolvimento
                </span>
                <span lang="en">
                  <b className="kind-tag">Fullstack</b> · Featured · Team ·
                  In development
                </span>
              </p>
              <h3>RastrIA</h3>
              <p>
                <span lang="pt">
                  Prontuários e indicadores físicos da PMAL estavam separados.
                  No RastrIA, trabalho no Django e no React para reuni-los numa
                  plataforma institucional. O MVP está em desenvolvimento e
                  uma versão de testes está no ar.
                </span>
                <span lang="en">
                  PMAL health records and fitness indicators were scattered.
                  On RastrIA, I work on Django and React to bring them into one
                  institutional platform. The MVP is in development and a test
                  build is live.
                </span>
              </p>
              <ul className="tags" aria-label="Stack">
                <li>Django</li>
                <li>Django REST Framework</li>
                <li>React</li>
                <li>Vite</li>
                <li>Tailwind</li>
              </ul>
              <div className="card-links">
                <Link href="/projetos/rastria/">
                  <span lang="pt">Estudo de caso</span>
                  <span lang="en">Case study</span>
                  <span className="sr-only">: RastrIA</span> →
                </Link>
                <a href="https://rastria.up.railway.app/" rel="noopener">
                  Demo<span className="sr-only">: RastrIA</span>
                </a>
                <a href="https://github.com/Dom1ng0s/RastrIA" rel="noopener">
                  <span lang="pt">Código</span>
                  <span lang="en">Code</span>
                  <span className="sr-only">: RastrIA</span>
                </a>
              </div>
            </div>
            <div className="featured-visual" aria-hidden="true">
              <div className="rastria-logo">
                <svg width="56" height="34" viewBox="0 16 40 24">
                  <circle cx="8" cy="30" r="5" fill="#14B892" />
                  <path
                    d="M8 30 C14 30 15 20 20 20 C24 20 25 34 29 34 C32 34 32 26 36 26"
                    fill="none"
                    stroke="#fff"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <circle cx="36" cy="26" r="3.5" fill="#FF6B4A" />
                </svg>
                <span>Rastria</span>
              </div>
              <img className="featured-screen" src="/assets/img/rastria/landing-700.webp" alt="" width={700} height={397} loading="lazy" />
              <div className="big">Django + React</div>
              <p>
                <span lang="pt">Edital Centelha · PMAL</span>
                <span lang="en">Centelha program · PMAL</span>
              </p>
            </div>
          </article>

          <div className="grid">
            <article className="card">
              <img
                className="card-img"
                src="/assets/img/sistema-gado/rebanho.webp"
                srcSet="/assets/img/sistema-gado/rebanho-700.webp 700w, /assets/img/sistema-gado/rebanho.webp 1400w"
                sizes="(min-width: 1140px) 498px, (min-width: 720px) 46vw, calc(100vw - 32px)"
                alt="Tela de gestão do rebanho do Sistema-Gado, com o total de animais, o ganho de peso médio e o alerta dos animais que engordam pouco"
                width={1400}
                height={900}
                loading="lazy"
              />
              <div className="card-body">
                <p className="kind">
                  <span lang="pt">
                    <b className="kind-tag">Fullstack</b> · Individual · Da
                    fazenda da família
                  </span>
                  <span lang="en">
                    <b className="kind-tag">Fullstack</b> · Solo · From my
                    family’s farm
                  </span>
                </p>
                <h3>Sistema-Gado</h3>
                <p>
                  <span lang="pt">
                    Na fazenda da família, rebanho e caixa ficavam em planilhas
                    separadas. Construí sozinho um sistema em Flask e PostgreSQL
                    que calcula o ganho de peso e reúne as finanças. Foi usado
                    na fazenda e hoje roda localmente.
                  </span>
                  <span lang="en">
                    On my family’s farm, herd records and cash flow lived in
                    separate spreadsheets. I built a Flask and PostgreSQL
                    system that calculates weight gain and brings finances
                    together. It was used on the farm and now runs locally.
                  </span>
                </p>
                <ul className="tags" aria-label="Stack">
                  <li>Flask</li>
                  <li>PostgreSQL</li>
                  <li>Redis</li>
                  <li>Playwright</li>
                </ul>
                <div className="card-links">
                  <Link href="/projetos/sistema-gado/">
                    <span lang="pt">Estudo de caso</span>
                    <span lang="en">Case study</span>
                    <span className="sr-only">: Sistema-Gado</span> →
                  </Link>
                  <a
                    href="https://github.com/Dom1ng0s/sistema_gado"
                    rel="noopener"
                  >
                    <span lang="pt">Código</span>
                    <span lang="en">Code</span>
                    <span className="sr-only">: Sistema-Gado</span>
                  </a>
                </div>
              </div>
            </article>

            <article className="card">
              <img
                className="card-img"
                src="/assets/img/gado-scraper/workflow.webp"
                srcSet="/assets/img/gado-scraper/workflow-700.webp 700w, /assets/img/gado-scraper/workflow.webp 1400w"
                sizes="(min-width: 1140px) 498px, (min-width: 720px) 46vw, calc(100vw - 32px)"
                alt="Execução do workflow do Gado-Scraper no GitHub Actions"
                width={1400}
                height={764}
                loading="lazy"
              />
              <div className="card-body">
                <p className="kind">
                  <span lang="pt">
                    <b className="kind-tag">Dados e automação</b> · Individual ·
                    Rodando diariamente
                  </span>
                  <span lang="en">
                    <b className="kind-tag">Data &amp; automation</b> · Solo ·
                    Runs daily
                  </span>
                </p>
                <h3>Gado-Scraper</h3>
                <p>
                  <span lang="pt">
                    Cotações de 33 praças precisavam chegar ao Sistema-Gado
                    diariamente. Criei um pipeline em GitHub Actions que coleta
                    os preços e guarda cada resultado em commits. Roda sozinho
                    há mais de seis meses e abastece o sistema da fazenda.
                  </span>
                  <span lang="en">
                    Prices from 33 markets needed to reach Sistema-Gado each
                    day. I built a GitHub Actions pipeline that collects the
                    prices and stores each result in commits. It has run on
                    its own for over six months and feeds the farm system.
                  </span>
                </p>
                <ul className="tags" aria-label="Stack">
                  <li>Python</li>
                  <li>pandas</li>
                  <li>BeautifulSoup</li>
                  <li>GitHub Actions</li>
                </ul>
                <div className="card-links">
                  <Link href="/projetos/gado-scraper/">
                    <span lang="pt">Estudo de caso</span>
                    <span lang="en">Case study</span>
                    <span className="sr-only">: Gado-Scraper</span> →
                  </Link>
                  <a
                    href="https://github.com/Dom1ng0s/Gado-Scraper"
                    rel="noopener"
                  >
                    <span lang="pt">Código</span>
                    <span lang="en">Code</span>
                    <span className="sr-only">: Gado-Scraper</span>
                  </a>
                </div>
              </div>
            </article>

            <article className="card">
              <img
                className="card-img"
                src="/assets/img/vitrineic/catalogo.webp"
                srcSet="/assets/img/vitrineic/catalogo-700.webp 700w, /assets/img/vitrineic/catalogo.webp 1400w"
                sizes="(min-width: 1140px) 498px, (min-width: 720px) 46vw, calc(100vw - 32px)"
                alt="Catálogo público de projetos do VitrineIC"
                width={1400}
                height={875}
                loading="lazy"
              />
              <div className="card-body">
                <p className="kind">
                  <span lang="pt">
                    <b className="kind-tag">Banco de dados e API</b> · Em equipe ·
                    Instituto de Computação
                  </span>
                  <span lang="en">
                    <b className="kind-tag">Database &amp; API</b> · Team ·
                    Institute of Computing
                  </span>
                </p>
                <h3>VitrineIC</h3>
                <p>
                  <span lang="pt">
                    Projetos e estudantes do Instituto de Computação precisavam
                    chegar a quem busca software. Conduzi a parte técnica e
                    migrei o banco de JSON em texto para 39 tabelas em 3FN no
                    PostgreSQL. O fluxo de curadoria já está implementado.
                  </span>
                  <span lang="en">
                    Institute of Computing projects and students needed a way to
                    reach people seeking software. I led the technical work and
                    migrated the database from JSON in text to 39 tables in
                    PostgreSQL 3NF. The curation flow is implemented.
                  </span>
                </p>
                <ul className="tags" aria-label="Stack">
                  <li>React</li>
                  <li>TypeScript</li>
                  <li>Fastify</li>
                  <li>PostgreSQL</li>
                  <li>Vitest</li>
                </ul>
                <div className="card-links">
                  <Link href="/projetos/vitrineic/">
                    <span lang="pt">Estudo de caso</span>
                    <span lang="en">Case study</span>
                    <span className="sr-only">: VitrineIC</span> →
                  </Link>
                  <a
                    href="https://github.com/Dom1ng0s/VitrineIC"
                    rel="noopener"
                  >
                    <span lang="pt">Código</span>
                    <span lang="en">Code</span>
                    <span className="sr-only">: VitrineIC</span>
                  </a>
                </div>
              </div>
            </article>
            <article className="card">
              <div className="radar-visual" role="img" aria-label="Fontes de vagas passam pelo crivo compartilhado antes de chegar ao WhatsApp"><div className="sources"><span>Gupy</span><span>Inhire</span><span>Sólides</span><span>Greenhouse</span><span>Lever</span><span>Workable</span><span>UFAL · FAPEAL</span></div><div className="flow"><span>Fontes</span><b>→</b><span>Crivo</span><b>→</b><span>WhatsApp</span></div><div className="result">37 oportunidades entregues · 0 candidaturas registradas em 16/11/2026</div></div>
              <div className="card-body">
                <p className="kind">
                  <span lang="pt">
                    <b className="kind-tag">Automação com IA</b> · Individual ·
                    Cinco agentes, rodando toda semana
                  </span>
                  <span lang="en">
                    <b className="kind-tag">AI automation</b> · Solo · Five
                    agents, running every week
                  </span>
                </p>
                <h3>Radar de Vagas</h3>
                <p>
                  <span lang="pt">
                    Cinco agentes varrem sites de vagas e editais para que eu não
                    perca prazos de estágio. Escrevi um crivo compartilhado que
                    descarta requisitos incompatíveis e só envia ações ao
                    WhatsApp. As primeiras 37 oportunidades expuseram o novo
                    gargalo: nenhuma candidatura registrada.
                  </span>
                  <span lang="en">
                    Five agents scan job sites and public calls so I do not miss
                    internship deadlines. I wrote shared screening rules that
                    reject incompatible requirements and send actionable items
                    to WhatsApp. The first 37 opportunities exposed a new
                    bottleneck: no applications recorded.
                  </span>
                </p>
                <ul className="tags" aria-label="Stack">
                  <li>Python</li>
                  <li>OpenBot</li>
                  <li>MCP</li>
                  <li>JSON Schema</li>
                  <li>WhatsApp</li>
                </ul>
                <div className="card-links">
                  <Link href="/projetos/radar-de-vagas/">
                    <span lang="pt">Estudo de caso</span>
                    <span lang="en">Case study</span>
                    <span className="sr-only">: Radar de Vagas</span> →
                  </Link>
                </div>
              </div>
            </article>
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
              Uso a computação para resolver problemas que encontro por perto: a
              gestão da fazenda da família, a adaptação de um currículo para
              cada vaga, a busca por estágio. Estou no 4º período de Ciência da
              Computação na UFAL, com formatura prevista para o segundo semestre de 2028. Em 2026
              trabalhei no Laboratório TOCA (Tecnologias em Computação
              Acessível), no Loodus, um app que ensina Libras a crianças surdas
              e ouvintes por meio de jogos, onde desenvolvi minigames em Unity e
              C#. Desde setembro estou no GEDO, num sistema em Django de apoio à
              decisão para avaliação de projetos inovadores. Meus interesses são
              desenvolvimento web, ciência de dados e machine learning.
            </p>
            <p lang="en">
              I use computing to solve problems close to me: managing my
              family’s farm, tailoring a résumé to each job, looking for an
              internship. I’m in the 4th semester of Computer Science at UFAL,
              graduating in the second half of 2028. In 2026 I worked at the TOCA Lab (Accessible
              Computing Technologies) on Loodus, a game-based app that teaches
              Brazilian Sign Language to deaf and hearing children, where I
              built minigames in Unity and C#. Since September I’ve been at
              GEDO, on a Django decision support system for evaluating
              innovation projects. I’m interested in web development, data
              science and machine learning.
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
                      <span lang="pt">set. 2026 – atual</span>
                      <span lang="en">Sep 2026 – present</span>
                    </div>
                    <div className="tl-what">
                      <h4>
                        <span lang="pt">
                          Desenvolvimento web · InovaSelect, GEDO (UFAL)
                        </span>
                        <span lang="en">
                          Web development · InovaSelect, GEDO (UFAL)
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
                      <span lang="pt">fev. – out. 2026</span>
                      <span lang="en">Feb – Oct 2026</span>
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
                          4º período, com formatura prevista para o segundo semestre de 2028.
                        </span>
                        <span lang="en">
                          4th semester, graduating in the second half of 2028.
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
                    <span lang="pt">Ferramentas</span>
                    <span lang="en">Tools</span>
                  </strong>
                  <ul className="tags">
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
            <span lang="pt">Procuro estágio em desenvolvimento.</span>
            <span lang="en">I’m looking for a development internship.</span>
          </h2>
          <p>
            <span lang="pt">
              Remoto ou presencial em Maceió. O jeito mais rápido de falar
              comigo é pelo LinkedIn ou por email.
            </span>
            <span lang="en">
              Remote or on-site in Maceió, Brazil. The fastest way to reach me
              is LinkedIn or email.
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
