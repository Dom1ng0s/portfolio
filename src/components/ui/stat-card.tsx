import { IconTrendingDown, IconTrendingUp } from "@tabler/icons-react";
import { cn } from "@/lib/utils";

/* Cartão de KPI no formato do Tremor.
   O pacote @tremor/react não entra aqui: a versão publicada (3.18) pede
   react@^18 e Tailwind 3, e este projeto está em react 19.3 com Tailwind 4 —
   instalar à força daria uma árvore quebrada. O próprio Tremor passou a
   distribuir os componentes por cópia (Tremor Raw) por esse motivo, então o
   cartão é escrito aqui, com os tokens do site.

   A direção nunca é só cor: vem com ícone e com o sinal no texto, para quem
   não distingue verde de vermelho. */

type Props = {
  label: string;
  value: string;
  delta?: { value: string; direction: "up" | "down"; good: boolean };
  hint?: string;
  className?: string;
};

export function StatCard({ label, value, delta, hint, className }: Props) {
  const Icon = delta?.direction === "down" ? IconTrendingDown : IconTrendingUp;

  return (
    <div
      className={cn(
        "rounded-[var(--radius)] border border-[var(--line)] bg-[var(--surface)] p-5",
        className,
      )}
    >
      <p className="m-0 font-[var(--sans)] text-[0.8rem] font-medium text-[var(--muted)]">
        {label}
      </p>
      <p className="m-0 mt-1.5 font-[var(--serif)] text-[1.6rem] font-semibold leading-none text-[var(--text)]">
        {value}
      </p>
      {delta && (
        <p
          className={cn(
            "m-0 mt-2 flex items-center gap-1 font-[var(--sans)] text-[0.85rem]",
            delta.good ? "text-[var(--accent)]" : "text-[var(--muted)]",
          )}
        >
          <Icon size={15} aria-hidden="true" />
          {delta.direction === "up" ? "+" : "−"}
          {delta.value}
        </p>
      )}
      {hint && (
        <p className="m-0 mt-2 font-[var(--sans)] text-[0.8rem] text-[var(--muted)]">
          {hint}
        </p>
      )}
    </div>
  );
}
