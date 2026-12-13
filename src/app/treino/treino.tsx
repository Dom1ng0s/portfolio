"use client";

import { useEffect, useState } from "react";
import {
  ASSUMPTIONS, BLOCK, CLOSING, DAYS, RECORD, RESTING_HR, RULES, RUN_RULES, WEEKEND,
  blockWeek, type Day, type Exercise,
} from "./data";

const TABS = [
  ...DAYS.map((d) => ({ id: d.id, label: d.id.toUpperCase() })),
  { id: "dom", label: "DOM" },
  { id: "bloco", label: "BLOCO" },
];

function localIso(date: Date) {
  const p = (n: number) => String(n).padStart(2, "0");
  return `${date.getFullYear()}-${p(date.getMonth() + 1)}-${p(date.getDate())}`;
}

function todayId() {
  const weekday = new Date().getDay();
  return weekday >= 1 && weekday <= 5 ? DAYS[weekday - 1].id : "dom";
}

export function Treino() {
  const [selected, setSelected] = useState("seg");
  const [today, setToday] = useState<string | null>(null);

  useEffect(() => {
    const fromHash = window.location.hash.slice(1);
    // O dia local só é conhecido com segurança no navegador.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setSelected(TABS.some((t) => t.id === fromHash) ? fromHash : todayId());
    setToday(localIso(new Date()));
    const onHash = () => {
      const id = window.location.hash.slice(1);
      if (TABS.some((t) => t.id === id)) setSelected(id);
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  function choose(id: string) {
    setSelected(id);
    history.replaceState(null, "", `#${id}`);
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  const day = DAYS.find((item) => item.id === selected);

  return (
    <div className="tr">
      <header className="tr-head">
        <p className="tr-overline">Bloco de 14/12 a 10/01</p>
        <h1>Treino</h1>
        <p>Meta: 21 km por volta de junho de 2027, sem largar a hipertrofia. Musculação ~1 h + cardio.</p>
      </header>

      <nav className="tr-daybar" aria-label="Dias de treino">
        <div className="tr-daybuttons">
          {TABS.map((item) => (
            <button key={item.id} type="button" aria-current={selected === item.id ? "page" : undefined}
              onClick={() => choose(item.id)}>{item.label}</button>
          ))}
        </div>
      </nav>

      <div className="tr-content" id="treino-conteudo">
        {day ? <DayView day={day} today={today} />
          : selected === "dom" ? <WeekendView onBlock={() => choose("bloco")} />
          : <BlockView today={today} />}
      </div>
    </div>
  );
}

/* Semana do bloco que vale para hoje; antes do início mostra a semana 1. */
function currentWeek(today: string | null) {
  if (!today) return null;
  if (today < BLOCK[0].start) return BLOCK[0];
  return blockWeek(today);
}

function DayView({ day, today }: { day: Day; today: string | null }) {
  const before = day.cardio.when === "antes";
  return (
    <>
      <div className="tr-dayhead">
        <p className="tr-overline">{day.day}</p>
        <h2>{day.group}</h2>
        <p>{day.note}</p>
      </div>

      <section className="tr-section" aria-labelledby="tr-warmup">
        <h3 id="tr-warmup">Aquecimento</h3>
        <p>{day.warmup}</p>
      </section>

      {/* A ordem na tela é a ordem de execução, e vem do dado. */}
      {before && <CardioSection day={day} today={today} />}

      <section className="tr-section" aria-labelledby="tr-exercises">
        <h3 id="tr-exercises">Musculação <span>{day.exercises.length} exercícios</span></h3>
        <ol className="tr-exercises" key={day.id}>
          {day.exercises.map((exercise, index) => <ExerciseRow key={`${day.id}-${index}`} exercise={exercise} index={index + 1} />)}
        </ol>
        {day.extra && <div className="tr-callout">
          <p className="tr-detail-label">{day.extra.title}</p>
          <p>{day.extra.text}</p>
        </div>}
      </section>

      {day.core && <section className="tr-section" aria-labelledby="tr-core">
        <h3 id="tr-core">Abdômen <span>6–8 min</span></h3>
        <p className="tr-core-intro">Descanso de 45 s entre as séries.</p>
        <ol className="tr-exercises" key={`core-${day.id}`}>
          {day.core.map((exercise, index) => <ExerciseRow key={`core-${day.id}-${index}`} exercise={exercise} index={index + 1} />)}
        </ol>
      </section>}

      {!before && <CardioSection day={day} today={today} />}

      <section className="tr-section" aria-labelledby="tr-stretch">
        <h3 id="tr-stretch">Alongamento <span>~5 min</span></h3>
        <ul className="tr-stretch">
          {day.stretch.map((item) => <li key={item.name}><span>{item.name}</span><span>{item.time}</span></li>)}
        </ul>
      </section>

      <Guide />
    </>
  );
}

function CardioSection({ day, today }: { day: Day; today: string | null }) {
  const { cardio } = day;
  const week = cardio.run ? currentWeek(today) : null;
  const ended = cardio.run && today && today > BLOCK[BLOCK.length - 1].end;
  return (
    <section className="tr-section" aria-labelledby="tr-cardio">
      <h3 id="tr-cardio">Cardio <span>{cardio.time}</span></h3>
      <p><strong>{cardio.title}</strong>{cardio.when === "antes" ? " · antes da musculação" : " · depois da musculação"}</p>
      {week && cardio.run && <div className="tr-callout">
        <p className="tr-detail-label">Semana {week.n} · {week.label}</p>
        <p><strong>{week[cardio.run]}</strong></p>
        <p className="tr-media-note">{week.note}</p>
      </div>}
      {ended && <p><strong>O bloco terminou em 10/01.</strong> Use o plano novo de 20 semanas.</p>}
      <p>{cardio.detail}</p>
    </section>
  );
}

function WeekendView({ onBlock }: { onBlock: () => void }) {
  const sun = WEEKEND.sunday;
  return (
    <>
      <div className="tr-dayhead">
        <p className="tr-overline">Fim de semana</p>
        <h2>Descanso</h2>
        <p>Sábado parado; domingo leve, e dia de fechar os dados da semana.</p>
      </div>

      <section className="tr-section" aria-labelledby="tr-sat">
        <h3 id="tr-sat">Sábado</h3>
        <p>{WEEKEND.saturday}</p>
      </section>

      <section className="tr-section" aria-labelledby="tr-sun">
        <h3 id="tr-sun">Domingo <span>{sun.time}</span></h3>
        <p><strong>{sun.title}</strong></p>
        <Demo name="Bike fácil" img={sun.img} />
        <p>{sun.detail}</p>
      </section>

      <section className="tr-section" aria-labelledby="tr-tasks">
        <h3 id="tr-tasks">No domingo, anote</h3>
        <ul className="tr-bullets">
          {WEEKEND.tasks.map((t) => <li key={t}>{t}</li>)}
        </ul>
        <p><button type="button" className="tr-linkbutton" onClick={onBlock}>Como medir a FC de repouso →</button></p>
      </section>
    </>
  );
}

function BlockView({ today }: { today: string | null }) {
  const current = today ? blockWeek(today) : null;
  return (
    <>
      <div className="tr-dayhead">
        <p className="tr-overline">14/12/2026 a 10/01/2027</p>
        <h2>Bloco de 4 semanas</h2>
        <p>A rotina de hoje, bem registrada, para medir FC de repouso e a velocidade em que você corre fácil antes do plano de 20 semanas até os 21 km.</p>
      </div>

      <section className="tr-section" aria-labelledby="tr-weeks">
        <h3 id="tr-weeks">Corrida por semana</h3>
        <ol className="tr-weeks">
          {BLOCK.map((w) => (
            <li key={w.n} aria-current={current?.n === w.n ? "true" : undefined}>
              <p className="tr-detail-label">Semana {w.n}{w.n === 4 ? " · descarga" : ""} · {w.label}{current?.n === w.n ? " · agora" : ""}</p>
              <p><span className="tr-weekday">Seg</span> {w.seg}</p>
              <p><span className="tr-weekday">Sex</span> {w.sex}</p>
              <p className="tr-media-note">{w.note}</p>
            </li>
          ))}
        </ol>
        <ul className="tr-bullets">
          {RUN_RULES.map((r) => <li key={r}>{r}</li>)}
        </ul>
      </section>

      <section className="tr-section" aria-labelledby="tr-record">
        <h3 id="tr-record">O que gravar e onde anotar</h3>
        <p>Grave todas as sessões no Zepp (corrida, caminhada inclinada, musculação, bike de domingo) com o tipo certo de atividade. Inicie a musculação no aquecimento.</p>
        <ul className="tr-stretch tr-record">
          {RECORD.map((r) => <li key={r.what}><span><strong>{r.what}</strong><br />{r.where}</span><span>{r.when}</span></li>)}
        </ul>
      </section>

      <section className="tr-section" aria-labelledby="tr-rhr">
        <h3 id="tr-rhr">FC de repouso, de manhã</h3>
        <ol className="tr-steps">{RESTING_HR.map((s) => <li key={s}>{s}</li>)}</ol>
      </section>

      <section className="tr-section" aria-labelledby="tr-close">
        <h3 id="tr-close">Fechamento <span>dom 10/01</span></h3>
        <ol className="tr-steps">{CLOSING.map((s) => <li key={s}>{s}</li>)}</ol>
      </section>

      <section className="tr-section" aria-labelledby="tr-assume">
        <h3 id="tr-assume">Suposições do plano</h3>
        <ul className="tr-bullets">{ASSUMPTIONS.map((a) => <li key={a}>{a}</li>)}</ul>
      </section>

      <Guide />
    </>
  );
}

function ExerciseRow({ exercise, index }: { exercise: Exercise; index: number }) {
  const [open, setOpen] = useState(false);
  return (
    <li>
      <details className="tr-exercise" onToggle={(event) => setOpen(event.currentTarget.open)}>
        <summary>
          <span className="tr-index">{String(index).padStart(2, "0")}</span>
          <span className="tr-summary-main">
            <strong>{exercise.name}</strong>
            <span className="tr-dose"><span>{exercise.sets}</span><span>descanso {exercise.rest}</span></span>
          </span>
          <span className="tr-chevron" aria-hidden="true" />
        </summary>
        {open && <div className="tr-detail">
          {exercise.video
            ? <Video src={exercise.video} poster={exercise.img} name={exercise.name} />
            : <>{exercise.img && <Demo name={exercise.name} img={exercise.img} />}<VideoSearch name={exercise.name} label="Buscar vídeo da execução" /></>}
          <p className="tr-detail-label">Execução</p>
          <p>{exercise.tip}</p>
          <p className="tr-detail-label">Substituto</p>
          <p><strong>{exercise.substitute}</strong></p>
          {exercise.substituteSets && <p>Séries do substituto: {exercise.substituteSets}</p>}
          {exercise.substituteVideo
            ? <Video src={exercise.substituteVideo} name={exercise.substitute ?? "Substituto"} />
            : exercise.substituteImg
              ? <><Demo name={exercise.substitute ?? "Substituto"} img={exercise.substituteImg} /><VideoSearch name={exercise.substitute ?? ""} label="Buscar vídeo do substituto" /></>
              : <VideoSearch name={exercise.substitute ?? ""} label="Buscar vídeo do substituto" />}
          <p className="tr-media-note">{exercise.substituteSets ? "Mantenha o descanso de 45 s." : "Mesmo número de séries, repetições e descanso. Recalibre a carga."}</p>
        </div>}
      </details>
    </li>
  );
}

function VideoSearch({ name, label }: { name: string; label: string }) {
  return <a className="tr-video-link" href={`https://www.youtube.com/results?search_query=${encodeURIComponent(`${name} execução exercício`)}`} target="_blank" rel="noreferrer">{label} ↗</a>;
}

function Video({ src, poster, name }: { src: string; poster?: string; name: string }) {
  return <video className="tr-video" controls playsInline preload="none" poster={poster ? `/treino/${poster}-0.webp` : undefined} aria-label={`Vídeo demonstrativo: ${name}`}>
    <source src={src} type="video/mp4" />
    Seu navegador não reproduz este vídeo.
  </video>;
}

function Demo({ name, img }: { name: string; img: string }) {
  return <div className="tr-demo" aria-label={`Sequência ilustrada: ${name}`}>
    {/* As duas fotos locais mostram as posições inicial e final; são exibidas apenas ao abrir o exercício. */}
    <img src={`/treino/${img}-0.webp`} alt={`Posição inicial: ${name}`} width="640" height="427" loading="lazy" />
    <img className="tr-demo-end" src={`/treino/${img}-1.webp`} alt="" aria-hidden="true" width="640" height="427" loading="lazy" />
    <span>Sequência ilustrada</span>
  </div>;
}

function Guide() {
  return <details className="tr-guide">
    <summary>Orientações gerais <span className="tr-chevron" aria-hidden="true" /></summary>
    <div>
      <ul>{RULES.map((rule) => <li key={rule.title}><strong>{rule.title}.</strong> {rule.text}</li>)}</ul>
      <p className="tr-source">Imagens: <a href="https://github.com/yuhonas/free-exercise-db" target="_blank" rel="noreferrer">free-exercise-db</a>. Vídeos CC0: <a href="https://github.com/namnq/workout-free-videos" target="_blank" rel="noreferrer">Workout Free Videos</a>.</p>
    </div>
  </details>;
}
