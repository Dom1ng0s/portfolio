"use client";

import { motion, useReducedMotion } from "motion/react";

/* Efeito no estilo do Magic UI (borda que percorre o card), feito com o motion.
   Fica aqui no showcase de propósito: a auditoria do site elogia a contenção
   visual das páginas do portfólio, e brilho correndo num estudo de caso
   trabalharia contra isso.

   prefers-reduced-motion desliga a animação em vez de só encurtá-la. */
export function ShineCard({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  const reduced = useReducedMotion();

  return (
    <div className="relative overflow-hidden rounded-[var(--radius)] border border-[var(--line)] bg-[var(--surface)] p-5">
      {!reduced && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(115deg, transparent 35%, var(--accent-soft) 50%, transparent 65%)",
          }}
          initial={{ x: "-120%" }}
          animate={{ x: "120%" }}
          transition={{
            duration: 2.4,
            repeat: Infinity,
            repeatDelay: 1.6,
            ease: "easeInOut",
          }}
        />
      )}
      <div className="relative">
        <p className="m-0 font-[var(--serif)] text-[1.05rem] font-semibold text-[var(--text)]">
          {title}
        </p>
        <p className="m-0 mt-1.5 font-[var(--sans)] text-[0.92rem] text-[var(--muted)]">
          {children}
        </p>
      </div>
    </div>
  );
}
