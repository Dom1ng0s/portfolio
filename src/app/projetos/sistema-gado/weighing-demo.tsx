"use client";

import { useEffect, useRef } from "react";

const duration = 5000;
const firstWeight = 320;
const lastWeight = 344;
const days = 30;
const gain = ((lastWeight - firstWeight) / days).toFixed(2);

export function WeighingScene() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const modelRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const cow = new Path2D("M-63 -59 Q-61 -76 -42 -77 L18 -75 Q31 -74 38 -82 L49 -94 L62 -90 L68 -81 L78 -79 L77 -65 L64 -62 L48 -68 L38 -46 L35 -12 L25 -12 L24 -42 L-11 -39 L-40 -46 L-46 -12 L-57 -12 L-55 -52 Q-64 -48 -70 -32 L-75 -33 Q-74 -52 -63 -59 Z");
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let elapsed = 0;
    let disposed = false;
    let model: { draw: (progress: number) => void; dispose: () => void } | undefined;

    function draw(time: number) {
      if (!context) return;
      const approach = Math.max(0, Math.min(1, (time - 650) / 1950));
      const x = 105 + 122 * (approach * approach * (3 - 2 * approach));
      const chart = Math.max(0, Math.min(1, (time - 3200) / 1300));
      context.clearRect(0, 0, 600, 290);
      context.fillStyle = "#e7ede4";
      context.fillRect(0, 0, 600, 290);
      context.fillStyle = "#ccd8c9";
      context.fillRect(30, 218, 540, 2);
      if (model) {
        model.draw(approach * approach * (3 - 2 * approach));
      } else {
        context.fillStyle = "#385b4c";
        context.fillRect(144, 205, 165, 13);
        context.fillStyle = "#789485";
        context.fillRect(144, 202, 165, 4);
        context.save();
        context.translate(x, 230 - 16 * approach);
        context.fillStyle = "#31473c";
        context.fill(cow);
        context.fillStyle = "#d0ac66";
        context.fillRect(55, -79, 7, 9);
        context.restore();
      }

      context.fillStyle = "#f6f8f3";
      context.fillRect(327, 50, 235, 152);
      context.fillStyle = "#c9d6ca";
      for (const y of [92, 126, 160]) context.fillRect(347, y, 193, 1);
      context.fillStyle = "#234c3c";
      context.font = "bold 20px system-ui";
      context.fillText(`${time >= 2750 ? lastWeight : firstWeight} kg`, 347, 80);

      const chartX = 357 + 171 * chart;
      const chartY = 155 - 54 * chart;
      context.beginPath();
      context.moveTo(357, 155);
      context.lineTo(chartX, chartY);
      context.lineWidth = 4;
      context.strokeStyle = "#347657";
      context.stroke();
      for (const [pointX, pointY] of [[357, 155], [chartX, chartY]]) {
        context.beginPath();
        context.arc(pointX, pointY, 5, 0, Math.PI * 2);
        context.fill();
      }
    }

    function finish() {
      cancelAnimationFrame(frame);
      elapsed = duration;
      draw(elapsed);
    }

    /* Mesma regra das outras cenas: quem pediu economia de dados fica com a vaca
       em canvas 2D, que ja esta desenhada aqui e nao custa download nenhum. */
    const thrifty = Boolean((navigator as { connection?: { saveData?: boolean } }).connection?.saveData);
    const modelCanvas = thrifty ? null : modelRef.current;
    if (modelCanvas) {
      void import("@/lib/portfolio-three").then(async ({ createWeighingModel }) => {
        if (disposed) return;
        const loaded = await createWeighingModel(modelCanvas);
        if (disposed) {
          loaded?.dispose();
          return;
        }
        model = loaded;
        if (model) draw(elapsed);
      }).catch(() => {
        model?.dispose();
        model = undefined;
        if (!disposed) draw(elapsed);
      });
    }

    if (motion.matches || !("IntersectionObserver" in window)) {
      finish();
      return () => {
        disposed = true;
        model?.dispose();
      };
    }

    draw(0);
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.intersectionRatio < 0.25 || elapsed >= duration) return;
      if (motion.matches) {
        finish();
        return;
      }
      const offset = performance.now() - elapsed;
      const tick = (now: number) => {
        elapsed = Math.min(now - offset, duration);
        draw(elapsed);
        if (elapsed < duration) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    }, { threshold: 0.25 });

    function updateMotion() {
      if (motion.matches) finish();
    }

    observer.observe(canvas);
    motion.addEventListener("change", updateMotion);
    return () => {
      disposed = true;
      model?.dispose();
      observer.disconnect();
      cancelAnimationFrame(frame);
      motion.removeEventListener("change", updateMotion);
    };
  }, []);

  return (
    <div className="weighing-visual">
      <canvas ref={canvasRef} className="weighing-scene" width={600} height={290} aria-hidden="true" />
      <canvas ref={modelRef} className="weighing-model" width={320} height={290} aria-hidden="true" />
    </div>
  );
}

export function WeighingDemo() {
  return (
    <div id="pesagem">
      <h2><span lang="pt">Da balança ao ganho diário</span><span lang="en">From scale to daily gain</span></h2>
      <figure>
        <WeighingScene />
        <dl className="weighing-readings">
          <div><dt><span lang="pt">Dia 0</span><span lang="en">Day 0</span></dt><dd>{firstWeight} kg</dd></div>
          <div><dt><span lang="pt">Dia {days}</span><span lang="en">Day {days}</span></dt><dd>{lastWeight} kg</dd></div>
          <div><dt><span lang="pt">Ganho médio diário</span><span lang="en">Average daily gain</span></dt><dd><span lang="pt">+{gain.replace(".", ",")} kg/dia</span><span lang="en">+{gain} kg/day</span></dd></div>
        </dl>
        <figcaption>
          <span lang="pt">Exemplo fictício de duas pesagens do mesmo animal.</span>
          <span lang="en">Two sample weigh-ins for the same animal.</span>
        </figcaption>
      </figure>
    </div>
  );
}
