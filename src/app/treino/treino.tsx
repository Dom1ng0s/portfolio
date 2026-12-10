"use client";

import { useEffect, useState } from "react";
import { DAYS, KNEE_ALERTS, RULES, type Day, type Exercise } from "./data";

function todayId() {
  const weekday = new Date().getDay();
  return DAYS[weekday >= 1 && weekday <= 5 ? weekday - 1 : 0].id;
}

export function Treino() {
  const [selected, setSelected] = useState("seg");

  useEffect(() => {
    const fromHash = window.location.hash.slice(1);
    // O dia local só é conhecido com segurança no navegador.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setSelected(DAYS.some((day) => day.id === fromHash) ? fromHash : todayId());
    const onHash = () => {
      const id = window.location.hash.slice(1);
      if (DAYS.some((day) => day.id === id)) setSelected(id);
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  const day = DAYS.find((item) => item.id === selected) ?? DAYS[0];
  function choose(id: string) {
    setSelected(id);
    history.replaceState(null, "", `#${id}`);
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  return (
    <div className="tr">
      <header className="tr-head">
        <p className="tr-overline">Segunda a sexta</p>
        <h1>Treino</h1>
        <p>Musculação ~1 h · cardio adicional</p>
      </header>

      <nav className="tr-daybar" aria-label="Dias de treino">
        <div className="tr-daybuttons">
          {DAYS.map((item) => (
            <button key={item.id} type="button" aria-current={selected === item.id ? "date" : undefined}
              onClick={() => choose(item.id)}>{item.id.toUpperCase()}</button>
          ))}
        </div>
      </nav>

      <div className="tr-content" id="treino-conteudo">
        <div className="tr-dayhead">
          <p className="tr-overline">{day.day}</p>
          <h2>{day.group}</h2>
          <p>{day.note}</p>
        </div>

        <section className="tr-section" aria-labelledby="tr-warmup">
          <h3 id="tr-warmup">Aquecimento</h3>
          <p>{day.warmup}</p>
        </section>

        <section className="tr-section" aria-labelledby="tr-exercises">
          <h3 id="tr-exercises">Musculação <span>{day.exercises.length} exercícios</span></h3>
          <ol className="tr-exercises" key={day.id}>
            {day.exercises.map((exercise, index) => <ExerciseRow key={`${day.id}-${index}`} exercise={exercise} index={index + 1} />)}
          </ol>
        </section>

        {day.core && <section className="tr-section" aria-labelledby="tr-core">
          <h3 id="tr-core">Abdômen <span>6–8 min</span></h3>
          <p className="tr-core-intro">Estabilidade do tronco para o arranque e o chute. Descanso de 45 s entre as séries.</p>
          <ol className="tr-exercises" key={`core-${day.id}`}>
            {day.core.map((exercise, index) => <ExerciseRow key={`core-${day.id}-${index}`} exercise={exercise} index={index + 1} />)}
          </ol>
        </section>}

        <section className="tr-section" aria-labelledby="tr-cardio">
          <h3 id="tr-cardio">Cardio <span>{day.cardio.time}</span></h3>
          <p><strong>{day.cardio.title}</strong>{day.cardio.when === "antes" ? " · antes da musculação" : " · depois da musculação"}</p>
          <p>{day.cardio.detail}</p>
        </section>

        <section className="tr-section" aria-labelledby="tr-stretch">
          <h3 id="tr-stretch">Alongamento <span>~5 min</span></h3>
          <ul className="tr-stretch">
            {day.stretch.map((item) => <li key={item.name}><span>{item.name}</span><span>{item.time}</span></li>)}
          </ul>
        </section>

        <Guide day={day} />
      </div>
    </div>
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

function Guide({ day }: { day: Day }) {
  return <details className="tr-guide">
    <summary>Orientações gerais e cuidados com o joelho <span className="tr-chevron" aria-hidden="true" /></summary>
    <div>
      <ul>{RULES.map((rule) => <li key={rule.title}><strong>{rule.title}.</strong> {rule.text}</li>)}</ul>
      {day.id === "qua" && <p>Quarta: sem agachamento livre pesado nem amplitude máxima na cadeira extensora.</p>}
      <h3>Sinais para parar e trocar o exercício</h3>
      <ul>{KNEE_ALERTS.map((alert) => <li key={alert}>{alert}</li>)}</ul>
      <p>Desconforto leve que passa ao aquecer permite seguir. Se algum sinal voltar mais de uma vez, procure fisioterapeuta ou ortopedista antes de insistir.</p>
      <p>Revise o plano em 6 a 8 semanas.</p>
      <p className="tr-source">Imagens: <a href="https://github.com/yuhonas/free-exercise-db" target="_blank" rel="noreferrer">free-exercise-db</a>. Vídeos CC0: <a href="https://github.com/namnq/workout-free-videos" target="_blank" rel="noreferrer">Workout Free Videos</a>.</p>
    </div>
  </details>;
}
