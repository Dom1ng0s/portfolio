"use client";

import Link from "next/link";
import { useState } from "react";
import { PortfolioStory, STORY_PROJECTS } from "@/components/portfolio-story";

function Copy({ pt, en }: { pt: string; en: string }) {
  return <><span lang="pt">{pt}</span><span lang="en">{en}</span></>;
}

function HeroText() {
  return (
    <div className={"teste-heroText"}>
      <p className={"teste-previewLabel"}><Copy pt="Prévia no hero" en="Hero preview" /></p>
      <h3>Davi Domingos de Oliveira</h3>
      <p className={"teste-role"}>Fullstack Developer</p>
      <p className={"teste-lede"}>
        <Copy
          pt="Construo sistemas web de ponta a ponta, do banco de dados à interface, para problemas que vi de perto."
          en="I build web systems end to end, from the database to the interface, for problems I’ve seen up close."
        />
      </p>
      <p className={"teste-meta"}>
        <Copy pt="Ciência da Computação na UFAL · Maceió, AL" en="Computer Science at UFAL · Maceió, Brazil" />
      </p>
      <span className={"teste-fakeButton"}><Copy pt="Currículo (PDF)" en="Résumé (PDF)" /></span>
    </div>
  );
}

function MapScene() {
  const [active, setActive] = useState(0);
  return (
    <div className={`teste-mapScene teste-scene`}>
      <div className={"teste-mapHeader"}>
        <span className={"teste-sceneIndex"}>02 / 03</span>
        <span><Copy pt="PROBLEMA → SISTEMA → RESULTADO" en="PROBLEM → SYSTEM → RESULT" /></span>
      </div>
      <div className={"teste-mapRows"}>
        {STORY_PROJECTS.map((project, index) => (
          <button
            type="button"
            key={project.name}
            className={"teste-mapRow"}
            aria-pressed={active === index}
            onClick={() => setActive(index)}
          >
            <span className={"teste-mapNumber"}>0{index + 1}</span>
            <span className={"teste-mapName"}>{project.name}</span>
            <span className={"teste-mapTrack"} aria-hidden="true"><i /><i /><i /></span>
            <span className={"teste-mapArrow"}>↗</span>
          </button>
        ))}
      </div>
      <div className={"teste-mapDetail"} key={active}>
        <div><small><Copy pt="Ponto de partida" en="Starting point" /></small><strong><Copy {...STORY_PROJECTS[active].source} /></strong></div>
        <span aria-hidden="true">→</span>
        <div><small><Copy pt="O que muda" en="What changes" /></small><strong><Copy {...STORY_PROJECTS[active].result} /></strong></div>
      </div>
    </div>
  );
}

function SignatureScene() {
  return (
    <div className={`teste-signatureScene teste-scene`}>
      <div className={"teste-signatureTop"}><span className={"teste-sceneIndex"}>03 / 03</span><span>DDO / SYSTEMS</span></div>
      <svg className={"teste-signatureGraphic"} viewBox="0 0 320 220" role="img" aria-label="Letra D formada por caminhos de dados conectados">
        <defs>
          <linearGradient id="signature-ink" x1="0" x2="1" y1="1" y2="0"><stop stopColor="#70918d" /><stop offset="1" stopColor="#dcebe6" /></linearGradient>
        </defs>
        <path className={"teste-signatureGhost"} d="M77 25 V195 M77 25 H151 C214 25 259 59 259 110 C259 161 214 195 151 195 H77" />
        <path className={"teste-signatureLine"} d="M77 25 V195 M77 25 H151 C214 25 259 59 259 110 C259 161 214 195 151 195 H77" />
        <path className={"teste-signatureBranch"} d="M77 68 H149 L183 102 H250 M77 149 H147 L183 114 H250" />
        <circle className={"teste-nodeA"} cx="77" cy="68" r="5" /><circle className={"teste-nodeB"} cx="183" cy="102" r="5" /><circle className={"teste-nodeC"} cx="250" cy="114" r="5" />
        <circle className={"teste-travelDot"} r="4"><animateMotion dur="5s" repeatCount="indefinite" path="M77 25 H151 C214 25 259 59 259 110 C259 161 214 195 151 195 H77" /></circle>
      </svg>
      <div className={"teste-signatureBottom"}>
        <span className={"teste-signatureMonogram"}>D<span>.</span></span>
        <p><Copy pt="Dados entram. Decisões ficam mais claras." en="Data comes in. Decisions become clearer." /></p>
      </div>
    </div>
  );
}

const options = [
  {
    id: "historia",
    number: "01",
    title: { pt: "Do problema à solução", en: "From problem to solution" },
    description: { pt: "Um dado real atravessa o sistema e vira algo útil. Troque o projeto para ver a mesma ideia em três contextos.", en: "A real input moves through the system and becomes useful. Switch projects to see the idea in three contexts." },
    visual: <PortfolioStory />,
  },
  {
    id: "mapa",
    number: "02",
    title: { pt: "Mapa dos projetos", en: "Project map" },
    description: { pt: "Os trabalhos ganham caminhos próprios. Clique em cada linha para revelar o problema e o resultado.", en: "Each project gets its own path. Select a row to reveal the problem and outcome." },
    visual: <MapScene />,
  },
  {
    id: "assinatura",
    number: "03",
    title: { pt: "Assinatura gráfica", en: "Graphic signature" },
    description: { pt: "Uma marca construída de fluxos e conexões. A opção mais abstrata, com identidade visual mais forte.", en: "A mark built from flows and connections. The most abstract option, with the strongest visual identity." },
    visual: <SignatureScene />,
  },
];

export default function TestePage() {
  return (
    <div className={"teste-page"}>
      <div className="container">
        <div className={"teste-intro"}>
          <Link href="/" className={"teste-back"}>← <Copy pt="Voltar ao portfólio" en="Back to portfolio" /></Link>
          <p className="eyebrow"><Copy pt="Exploração visual · hero" en="Visual exploration · hero" /></p>
          <h1><Copy pt="Três caminhos para o hero" en="Three directions for the hero" /></h1>
          <p><Copy pt="A mesma apresentação, com três formas diferentes de mostrar como você trabalha. Estas são simulações para escolher uma direção." en="The same introduction, with three ways to show how you work. These are prototypes for choosing a direction." /></p>
        </div>
        <nav className={"teste-jump"} aria-label="Opções">
          {options.map((option) => <a href={`#${option.id}`} key={option.id}>{option.number} · <Copy {...option.title} /></a>)}
        </nav>
        {options.map((option) => (
          <section className={"teste-option"} id={option.id} key={option.id} aria-labelledby={`${option.id}-title`}>
            <div className={"teste-optionHeading"}>
              <span>{option.number}</span>
              <div><h2 id={`${option.id}-title`}><Copy {...option.title} /></h2><p><Copy {...option.description} /></p></div>
            </div>
            <div className={"teste-heroPreview"}><HeroText />{option.visual}</div>
          </section>
        ))}
      </div>
    </div>
  );
}
