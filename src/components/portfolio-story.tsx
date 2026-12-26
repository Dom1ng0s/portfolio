"use client";

import { useState } from "react";
import { AnimatePresence, LazyMotion, MotionConfig, domAnimation, type Variants } from "motion/react";
import * as m from "motion/react-m";

/* A troca de projeto conta o caminho na ordem em que ele acontece: a origem
   entra, o trilho se estende, o resultado chega e o gráfico sobe. */
const scene: Variants = {
  hidden: { opacity: 0 },
  shown: { opacity: 1, transition: { staggerChildren: 0.12 } },
  gone: { opacity: 0, transition: { duration: 0.15 } },
};
const source: Variants = { hidden: { opacity: 0, x: -18 }, shown: { opacity: 1, x: 0 } };
const rail: Variants = { hidden: { scaleX: 0 }, shown: { scaleX: 1 } };
const result: Variants = {
  hidden: { opacity: 0, x: 18, scale: 0.94 },
  shown: { opacity: 1, x: 0, scale: 1, transition: { type: "spring", stiffness: 260, damping: 22, staggerChildren: 0.06 } },
};
const bar: Variants = {
  hidden: { scaleY: 0 },
  shown: { scaleY: 1, transition: { type: "spring", stiffness: 300, damping: 18 } },
};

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
      <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
      <AnimatePresence mode="wait" initial={false}>
      <m.div className="portfolio-story-scene" key={active} variants={scene} initial="hidden" animate="shown" exit="gone">
        <div className="portfolio-story-top">
          <span className="portfolio-story-index">0{active + 1} / 03</span>
          <span>{project.name}</span>
        </div>
        <div className="portfolio-story-flow">
          <m.div className="portfolio-story-source" variants={source}>
            <span className="portfolio-story-eyebrow"><Copy pt="Na origem" en="At the source" /></span>
            <span className="portfolio-story-icon" aria-hidden="true">{project.short}</span>
            <strong><Copy {...project.source} /></strong>
          </m.div>
          <m.div className="portfolio-story-rail" aria-hidden="true" variants={rail}><span /></m.div>
          <m.div className="portfolio-story-result" variants={result}>
            <div className="portfolio-story-window" aria-hidden="true"><i /><i /><i /></div>
            <span className="portfolio-story-eyebrow"><Copy pt="No sistema" en="In the system" /></span>
            <div className="portfolio-story-chart" aria-hidden="true">
              {[0, 1, 2, 3, 4].map((i) => <m.i key={i} variants={bar} />)}
            </div>
            <strong><Copy {...project.result} /></strong>
          </m.div>
        </div>
        <div className="portfolio-story-caption" aria-live="polite">
          <span className="portfolio-story-dot" aria-hidden="true" />
          <Copy {...project.process} />
        </div>
      </m.div>
      </AnimatePresence>
      </MotionConfig>
      </LazyMotion>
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
