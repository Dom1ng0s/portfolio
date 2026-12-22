"use client";

import { useState } from "react";

type Translated = { pt: string; en: string };

function Copy({ pt, en }: Translated) {
  return <><span lang="pt">{pt}</span><span lang="en">{en}</span></>;
}

export const STORY_PROJECTS = [
  {
    name: "RastrIA",
    source: { pt: "Dados de saúde", en: "Health records" },
    process: { pt: "Indicadores reunidos", en: "Unified indicators" },
    result: { pt: "Visão institucional", en: "Institutional view" },
    short: "RA",
  },
  {
    name: "VitrineIC",
    source: { pt: "Produção acadêmica", en: "Academic work" },
    process: { pt: "Catálogo acessível", en: "Accessible catalog" },
    result: { pt: "Projetos encontrados", en: "Discoverable projects" },
    short: "VI",
  },
  {
    name: "Sistema Gado",
    source: { pt: "Pesagem no campo", en: "Field weighing" },
    process: { pt: "Histórico organizado", en: "Organized history" },
    result: { pt: "Evolução do rebanho", en: "Herd progress" },
    short: "SG",
  },
];

export function PortfolioStory() {
  const [active, setActive] = useState(0);
  const project = STORY_PROJECTS[active];

  return (
    <div className="portfolio-story" role="group" aria-label="Do problema à solução / From problem to solution">
      <div className="portfolio-story-scene" key={active}>
        <div className="portfolio-story-top">
          <span className="portfolio-story-index">0{active + 1} / 03</span>
          <span>{project.name}</span>
        </div>
        <div className="portfolio-story-flow">
          <div className="portfolio-story-source">
            <span className="portfolio-story-eyebrow"><Copy pt="Na origem" en="At the source" /></span>
            <span className="portfolio-story-icon" aria-hidden="true">{project.short}</span>
            <strong><Copy {...project.source} /></strong>
          </div>
          <div className="portfolio-story-rail" aria-hidden="true"><span /></div>
          <div className="portfolio-story-result">
            <div className="portfolio-story-window" aria-hidden="true"><i /><i /><i /></div>
            <span className="portfolio-story-eyebrow"><Copy pt="No sistema" en="In the system" /></span>
            <div className="portfolio-story-chart" aria-hidden="true"><i /><i /><i /><i /><i /></div>
            <strong><Copy {...project.result} /></strong>
          </div>
        </div>
        <div className="portfolio-story-caption" aria-live="polite">
          <span className="portfolio-story-dot" aria-hidden="true" />
          <Copy {...project.process} />
        </div>
      </div>
      <div className="portfolio-story-controls" role="group" aria-label="Projetos / Projects">
        {STORY_PROJECTS.map((item, index) => (
          <button key={item.name} type="button" aria-pressed={active === index} onClick={() => setActive(index)}>
            {item.name}
          </button>
        ))}
      </div>
    </div>
  );
}
