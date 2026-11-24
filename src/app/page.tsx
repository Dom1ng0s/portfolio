import Link from "next/link";
import { PageMeta } from "@/components/page-meta";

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
              Ciência da Computação na UFAL · Maceió, AL · Aberto a estágio
              remoto ou presencial
            </span>
            <span lang="en">
              Computer Science at UFAL · Maceió, Brazil · Open to remote or
              on-site internships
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
      </section>

      <hr className="rule" />

      {/* Projetos */}
      <section id="projetos">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">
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
                  Destaque · Projeto em equipe · Em desenvolvimento
                </span>
                <span lang="en">
                  Featured · Team project · In development
                </span>
              </p>
              <h3>RastrIA</h3>
              <p>
                <span lang="pt">
                  Plataforma institucional de acompanhamento de saúde e
                  desempenho físico. Desenvolvida em equipe para o Edital
                  Centelha, com foco na unificação de prontuários da Polícia
                  Militar de Alagoas. Trabalho no backend em Django e no
                  frontend em React.
                </span>
                <span lang="en">
                  Institutional platform for tracking health and physical
                  performance. Built as a team for the Centelha program, focused
                  on unifying the medical records of the Alagoas Military
                  Police. I work on both the Django backend and the React
                  frontend.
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
                alt="Tela de rebanho do Sistema-Gado"
                width={1400}
                height={900}
                loading="lazy"
              />
              <div className="card-body">
                <p className="kind">
                  <span lang="pt">Individual · Usado na fazenda</span>
                  <span lang="en">Solo · Used on the farm</span>
                </p>
                <h3>Sistema-Gado</h3>
                <p>
                  <span lang="pt">
                    Sistema de gestão para a fazenda da minha família. Mostra
                    quanto cada animal engordou, quanto dinheiro entrou e saiu e
                    quanto vale o rebanho hoje. Antes isso ficava espalhado em
                    planilhas.
                  </span>
                  <span lang="en">
                    A management system for my family’s farm. It shows how much
                    weight each animal gained, what money came in and out, and
                    what the herd is worth today. All of it used to live in
                    scattered spreadsheets.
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
                  <span lang="pt">Individual · Rodando diariamente</span>
                  <span lang="en">Solo · Runs daily</span>
                </p>
                <h3>Gado-Scraper</h3>
                <p>
                  <span lang="pt">
                    Todo dia, sem ninguém apertar nada, o programa busca o preço
                    do boi em 33 regiões do país e arquiva o resultado. Roda
                    sozinho há mais de seis meses e abastece o Sistema-Gado.
                  </span>
                  <span lang="en">
                    Every day, with nobody pressing anything, the program
                    fetches cattle prices from 33 regions and files the result.
                    It has run on its own for over six months and feeds
                    Sistema-Gado.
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
              <div className="card-body">
                <p className="kind">
                  <span lang="pt">Individual · Ferramenta própria</span>
                  <span lang="en">Solo · Personal tool</span>
                </p>
                <h3>PolyMorph</h3>
                <p>
                  <span lang="pt">
                    Programa que reescreve meu currículo para cada vaga usando
                    IA, sem inventar nenhuma informação sobre mim. Fiz porque eu
                    mesmo precisava, e uso nas minhas candidaturas.
                  </span>
                  <span lang="en">
                    A program that rewrites my résumé for each job posting using
                    AI, without inventing anything about me. I built it because
                    I needed it, and I use it in my own applications.
                  </span>
                </p>
                <ul className="tags" aria-label="Stack">
                  <li>Python</li>
                  <li>Gemini API</li>
                  <li>Playwright</li>
                </ul>
                <div className="card-links">
                  <Link href="/projetos/polymorph/">
                    <span lang="pt">Estudo de caso</span>
                    <span lang="en">Case study</span>
                    <span className="sr-only">: PolyMorph</span> →
                  </Link>
                  <a
                    href="https://github.com/Dom1ng0s/polymorph"
                    rel="noopener"
                  >
                    <span lang="pt">Código</span>
                    <span lang="en">Code</span>
                    <span className="sr-only">: PolyMorph</span>
                  </a>
                </div>
              </div>
            </article>

            <article className="card">
              <div className="card-body">
                <p className="kind">
                  <span lang="pt">Individual · Rodando toda semana</span>
                  <span lang="en">Solo · Runs weekly</span>
                </p>
                <h3>Gupy Orchestrator</h3>
                <p>
                  <span lang="pt">
                    Automação que varre as vagas da Gupy toda semana, filtra por
                    modalidade e localização e cruza cada descrição com o PDF do
                    meu currículo. Me manda no WhatsApp só o que é novo, com um
                    parágrafo sobre o quanto eu encaixo e um aviso quando o
                    requisito é excludente.
                  </span>
                  <span lang="en">
                    An automation that sweeps Gupy’s job listings every week,
                    filters by work model and location, and reads each
                    description against the PDF of my résumé. It sends me only
                    the new ones over WhatsApp, with a paragraph on how well I
                    fit and a flag when a requirement rules me out.
                  </span>
                </p>
                <ul className="tags" aria-label="Stack">
                  <li>OpenBot</li>
                  <li>MCP</li>
                  <li>Python</li>
                  <li>WhatsApp API</li>
                </ul>
                <div className="card-links">
                  <Link href="/projetos/gupy-orchestrator/">
                    <span lang="pt">Estudo de caso</span>
                    <span lang="en">Case study</span>
                    <span className="sr-only">: Gupy Orchestrator</span> →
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
              Computação na UFAL, com formatura prevista para 2029. Em 2026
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
              graduating in 2029. In 2026 I worked at the TOCA Lab (Accessible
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
                          4º período, com formatura prevista para 2029.
                        </span>
                        <span lang="en">
                          4th semester, graduating in 2029.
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
