"use client";

import { type CSSProperties, useEffect, useRef, useState } from "react";

function Copy({ pt, en }: { pt: string; en: string }) {
  return <><span lang="pt">{pt}</span><span lang="en">{en}</span></>;
}

function useSceneEntrance() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scene = ref.current;
    if (!scene || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio < 0.25) return;
      scene.dataset.entered = "true";
      observer.disconnect();
    }, { threshold: 0.25 });

    observer.observe(scene);
    return () => observer.disconnect();
  }, []);

  return ref;
}

/* O three.js nao encolhe: um WebGLRenderer com uma cena vazia ja da 132 KB
   comprimidos, e as nossas formas somam menos de 100 bytes nisso. O que da para
   controlar e QUANDO ele chega. O import so sai depois que o navegador fica
   ocioso, e nao sai de jeito nenhum para quem pediu economia de dados. */
function whenIdle(run: () => void) {
  if (typeof window.requestIdleCallback === "function") {
    const handle = window.requestIdleCallback(run, { timeout: 1500 });
    return () => window.cancelIdleCallback(handle);
  }
  const handle = window.setTimeout(run, 400);
  return () => window.clearTimeout(handle);
}

function savingData() {
  return Boolean((navigator as { connection?: { saveData?: boolean } }).connection?.saveData);
}

function ThreeVisual({ kind, onAnchors }: { kind: "stack" | "matching" | "individual" | "command"; onAnchors?: (anchors: number[]) => void }) {
  const ref = useRef<HTMLCanvasElement>(null);
  /* A ref guarda o callback para que trocar de callback nao derrube a cena. Ela
     e escrita num efeito proprio, declarado antes: refs nao se escrevem durante
     o render, e os efeitos rodam na ordem em que aparecem. */
  const report = useRef(onAnchors);

  useEffect(() => {
    report.current = onAnchors;
  }, [onAnchors]);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;

    if (savingData()) {
      canvas.dataset.failed = "true";
      return () => {
        delete canvas.dataset.failed;
      };
    }

    let disposed = false;
    let frame = 0;
    let idle: (() => void) | undefined;
    let release: (() => void) | undefined;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const play = async () => {
      const { createPortfolioRenderer } = await import("@/lib/portfolio-three");
      if (disposed) return;
      const scene = createPortfolioRenderer(canvas, kind);
      if (!scene) {
        canvas.dataset.failed = "true";
        return;
      }
      release = () => scene.dispose();

      scene.draw(motion.matches ? 1 : 0);
      canvas.dataset.ready = "true";
      const anchors = scene.anchors();
      if (anchors) report.current?.(anchors);

      /* O tema vive num data-theme no <html> (ou na preferencia do sistema,
         quando o visitante nunca escolheu). Nos dois casos as custom properties
         do canvas mudam, e a cena so precisa reler e redesenhar. */
      const scheme = window.matchMedia("(prefers-color-scheme: dark)");
      const repaint = () => scene.retint();
      const themes = new MutationObserver(repaint);
      themes.observe(document.documentElement, { attributeFilter: ["data-theme"] });
      scheme.addEventListener("change", repaint);
      const previous = release;
      release = () => {
        themes.disconnect();
        scheme.removeEventListener("change", repaint);
        previous?.();
      };
      if (motion.matches) return;
      const start = performance.now();
      const tick = (now: number) => {
        /* Progresso linear: cada cena decide a propria curva, porque a pilha
           quer desacelerar no fim e a ida-e-volta nao. */
        const progress = motion.matches ? 1 : Math.min((now - start) / 1800, 1);
        scene.draw(progress);
        if (progress < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    };
    const start = () => {
      void play().catch(() => {
        delete canvas.dataset.ready;
        canvas.dataset.failed = "true";
      });
    };
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      idle = whenIdle(start);
    }, { rootMargin: "200px" });
    observer.observe(canvas);
    return () => {
      disposed = true;
      observer.disconnect();
      idle?.();
      cancelAnimationFrame(frame);
      release?.();
      delete canvas.dataset.ready;
      delete canvas.dataset.failed;
    };
  }, [kind]);

  return <canvas ref={ref} className="portfolio-three" data-kind={kind} width={480} height={240} aria-hidden="true" />;
}

export function FullstackScene() {
  const ref = useSceneEntrance();
  /* A pilha do three.js desenha as placas de baixo para cima; os rotulos vem na
     ordem de leitura. Por isso o indice e invertido ao ancorar. */
  const [anchors, setAnchors] = useState<number[]>();
  const line = (index: number) =>
    anchors && ({ "--y": `${anchors[anchors.length - 1 - index] * 100}%` } as CSSProperties);

  return (
    <div ref={ref} className="portfolio-stack" aria-hidden="true">
      <ThreeVisual kind="stack" onAnchors={setAnchors} />
      <div className="portfolio-interface" style={line(0)}><Copy pt="Interface" en="Interface" /></div>
      <div className="portfolio-api" style={line(1)}>API</div>
      <div className="portfolio-database" style={line(2)}><Copy pt="Banco de dados" en="Database" /></div>
    </div>
  );
}

export function MatchingScene() {
  const ref = useSceneEntrance();

  return (
    <div ref={ref} className="portfolio-match">
      <ThreeVisual kind="matching" />
      <ol className="portfolio-match-steps">
        <li><strong><Copy pt="Demanda" en="Request" /></strong><Copy pt="Uma ONG pede ajuda para criar um site." en="A nonprofit asks for help building a website." /></li>
        <li><strong><Copy pt="Curadoria" en="Curation" /></strong><Copy pt="A equipe indica um perfil com as competências pedidas." en="The team recommends a student with the requested skills." /></li>
        <li><strong><Copy pt="Aceite dos dois lados" en="Both sides accept" /></strong><Copy pt="Estudante e solicitante aceitam. A API libera o contato." en="The student and requester accept. The API reveals the contact details." /></li>
      </ol>
    </div>
  );
}

export function RastriaScene() {
  const ref = useSceneEntrance();
  const [command, setCommand] = useState(false);

  return (
    <div ref={ref} className="portfolio-request">
      <div className="portfolio-roles" role="group" aria-label="Perfil / Role">
        <button type="button" aria-pressed={!command} onClick={() => setCommand(false)}>
          <Copy pt="Perfil individual" en="Individual profile" />
        </button>
        <button type="button" aria-pressed={command} onClick={() => setCommand(true)}>
          <Copy pt="Comando" en="Command staff" />
        </button>
      </div>
      <ThreeVisual kind={command ? "command" : "individual"} />
      <div className="portfolio-connection" aria-hidden="true">
        <span>React</span><i key={String(command)} /><span>Django REST</span>
      </div>
      <div className="portfolio-payload" aria-live="polite">
        <strong><Copy pt="Resposta simulada da API" en="Simulated API response" /></strong>
        {command ? (
          <p><Copy pt="Avaliações concluídas na unidade · 18 de 24" en="Completed assessments in the unit · 18 of 24" /></p>
        ) : (
          <p><Copy pt="Minha última avaliação física · concluída" en="My last physical assessment · completed" /></p>
        )}
      </div>
    </div>
  );
}
