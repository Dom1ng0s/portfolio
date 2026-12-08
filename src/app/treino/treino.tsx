"use client";

import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type PanInfo,
} from "motion/react";
import { Footprints, StretchHorizontal, Timer, TriangleAlert } from "lucide-react";
import { DAYS, KNEE_ALERTS, RULES, type Cardio, type Exercise } from "./data";

const TABS = [
  ...DAYS.map((d) => ({ id: d.id, top: d.day.slice(0, 3), label: d.group })),
  { id: "regras", top: "Guia", label: "Regras" },
];

/* Mola criticamente amortecida (damping 1.0, response ~0.35s): sem overshoot
   para mudanças que não vieram de um gesto com impulso. */
const SPRING = { type: "spring", bounce: 0, duration: 0.35 } as const;

/* Projeção de impulso da Apple: onde o gesto pararia se continuasse. */
const project = (v: number, d = 0.998) => ((v / 1000) * d) / (1 - d);

function todayTab() {
  const wd = new Date().getDay(); // 0 dom … 6 sáb
  return wd >= 1 && wd <= 5 ? DAYS[wd - 1].id : DAYS[0].id;
}

export function Treino() {
  const [tab, setTab] = useState(DAYS[0].id);
  const [dir, setDir] = useState(0);
  const reduce = useReducedMotion();
  const barRef = useRef<HTMLDivElement>(null);

  // Abre no dia de hoje, ou no que estiver no #hash.
  useEffect(() => {
    const h = window.location.hash.slice(1);
    const start = TABS.some((t) => t.id === h) ? h : todayTab();
    // eslint-disable-next-line react-hooks/set-state-in-effect -- data/hash só existem no cliente (export estático)
    setTab(start);
    // Troca de #hash sem recarregar (link, botão voltar) também muda a aba.
    const onHash = () => {
      const id = window.location.hash.slice(1);
      if (TABS.some((t) => t.id === id)) setTab(id);
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  const index = TABS.findIndex((t) => t.id === tab);

  function go(next: number) {
    if (next < 0 || next >= TABS.length || next === index) return;
    setDir(next > index ? 1 : -1);
    setTab(TABS[next].id);
    history.replaceState(null, "", `#${TABS[next].id}`);
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  }

  // Mantém a aba ativa visível na barra rolável.
  useEffect(() => {
    const el = barRef.current?.querySelector<HTMLElement>(`[data-id="${tab}"]`);
    el?.scrollIntoView({ inline: "center", block: "nearest", behavior: reduce ? "auto" : "smooth" });
  }, [tab, reduce]);

  function onDragEnd(_: unknown, info: PanInfo) {
    const landing = info.offset.x + project(info.velocity.x);
    if (landing < -120) go(index + 1);
    else if (landing > 120) go(index - 1);
  }

  const day = DAYS.find((d) => d.id === tab);
  const offset = reduce ? 0 : 24;

  return (
    <div className="tr">
      <header className="tr-head">
        <p className="tr-eyebrow">Segunda a sexta · 1h + esteira</p>
        <h1 className="tr-title">Treino</h1>
      </header>

      <nav className="tr-bar" aria-label="Dias de treino">
        <div className="tr-tabs" ref={barRef} role="tablist">
          {TABS.map((t, i) => (
            <button
              key={t.id}
              data-id={t.id}
              role="tab"
              type="button"
              aria-selected={t.id === tab}
              aria-controls="tr-panel"
              className="tr-tab"
              onClick={() => go(i)}
            >
              {t.id === tab && (
                <motion.span
                  layoutId="tr-pill"
                  className="tr-pill"
                  transition={reduce ? { duration: 0 } : SPRING}
                />
              )}
              <span className="tr-tab-top">{t.top}</span>
              <span className="tr-tab-label">{t.label}</span>
            </button>
          ))}
        </div>
      </nav>

      <AnimatePresence mode="popLayout" initial={false} custom={dir}>
        <motion.section
          key={tab}
          id="tr-panel"
          role="tabpanel"
          className="tr-panel"
          custom={dir}
          initial={{ opacity: 0, x: dir * offset }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -dir * offset }}
          transition={reduce ? { duration: 0.15 } : SPRING}
          drag="x"
          dragDirectionLock
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.18}
          dragSnapToOrigin
          onDragEnd={onDragEnd}
          style={{ touchAction: "pan-y" }}
        >
          {day ? <DayView day={day} /> : <RulesView />}
        </motion.section>
      </AnimatePresence>
    </div>
  );
}

function DayView({ day }: { day: (typeof DAYS)[number] }) {
  const before = day.cardio.when === "antes";
  return (
    <>
      <div className="tr-dayhead">
        <p className="tr-eyebrow">{day.day}</p>
        <h2 className="tr-h2">{day.group}</h2>
        <p className="tr-note">{day.note}</p>
      </div>

      {/* A ordem na tela é a ordem de execução, e vem do dado. */}
      {before && (
        <>
          <h3 className="tr-section">Antes da musculação</h3>
          <CardioCard cardio={day.cardio} />
        </>
      )}

      <h3 className="tr-section">
        Exercícios <span>{day.exercises.length}</span>
      </h3>
      <ol className="tr-grid">
        {day.exercises.map((ex, i) => (
          <ExerciseCard key={ex.name} ex={ex} n={i + 1} eager={i < 2} />
        ))}
      </ol>

      <h3 className="tr-section">Depois da musculação</h3>
      <div className="tr-grid tr-grid-2">
        {!before && <CardioCard cardio={day.cardio} />}
        <article className="tr-card tr-stretch">
          <div className="tr-body">
            <p className="tr-kicker">
              <StretchHorizontal size={15} aria-hidden /> Alongamento · 5 min
            </p>
            <ul className="tr-stretch-list">
              {day.stretch.map((s) => (
                <li key={s.name}>
                  <span>{s.name}</span>
                  <span className="tr-stretch-time">{s.time}</span>
                </li>
              ))}
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}

function CardioCard({ cardio }: { cardio: Cardio }) {
  return (
    <article className="tr-card tr-cardio">
      <Frames img={cardio.img} alt="Esteira" />
      <div className="tr-body">
        <p className="tr-kicker">
          <Footprints size={15} aria-hidden /> Cardio · {cardio.time} · {cardio.distance}
        </p>
        <h4 className="tr-name">{cardio.title}</h4>
        <p className="tr-tip">{cardio.detail}</p>
      </div>
    </article>
  );
}

function ExerciseCard({ ex, n, eager }: { ex: Exercise; n: number; eager: boolean }) {
  return (
    <li className="tr-card">
      <Frames img={ex.img} alt={ex.name} eager={eager} />
      <div className="tr-body">
        <div className="tr-row">
          <span className="tr-num" aria-hidden>
            {n}
          </span>
          <h4 className="tr-name">{ex.name}</h4>
        </div>
        <div className="tr-meta">
          <span className="tr-sets">{ex.sets}</span>
          <span className="tr-rest">
            <Timer size={14} aria-hidden /> {ex.rest}
          </span>
        </div>
        <p className="tr-tip">{ex.tip}</p>
      </div>
    </li>
  );
}

/* Dois quadros (início e fim do movimento) alternando como um GIF. */
function Frames({ img, alt, eager = false }: { img: string; alt: string; eager?: boolean }) {
  const loading = eager ? "eager" : "lazy";
  return (
    <div className="tr-media">
      { }
      <img src={`/treino/${img}-0.webp`} alt={alt} loading={loading} width={640} height={427} />
      { }
      <img src={`/treino/${img}-1.webp`} alt="" aria-hidden loading={loading} width={640} height={427} className="tr-f1" />
    </div>
  );
}

function RulesView() {
  return (
    <>
      <div className="tr-dayhead">
        <p className="tr-eyebrow">Como treinar</p>
        <h2 className="tr-h2">Regras</h2>
        <p className="tr-note">Anote carga e reps de cada série. Sem registro não dá pra ver a progressão.</p>
      </div>

      <ul className="tr-list">
        {RULES.map((r) => (
          <li key={r.title}>
            <span className="tr-list-title">{r.title}</span>
            <span className="tr-list-text">{r.text}</span>
          </li>
        ))}
      </ul>

      <h3 className="tr-section">Joelho</h3>
      <div className="tr-card tr-alert">
        <div className="tr-body">
          <p className="tr-kicker">
            <TriangleAlert size={15} aria-hidden /> Pare e troque o exercício se aparecer
          </p>
          <ul className="tr-bullets">
            {KNEE_ALERTS.map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ul>
          <p className="tr-tip">
            Desconforto leve que passa ao aquecer: segue. Se algum sinal voltar mais de uma vez,
            procure um fisioterapeuta ou ortopedista antes de insistir.
          </p>
        </div>
      </div>

      <p className="tr-foot">
        Revise o plano em 6 a 8 semanas. Fotos:{" "}
        <a href="https://github.com/yuhonas/free-exercise-db" target="_blank" rel="noreferrer">
          free-exercise-db
        </a>{" "}
        (domínio público).
      </p>
    </>
  );
}
