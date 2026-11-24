"use client";

import { useId, useState } from "react";
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Button } from "./button";

/* Série única, então sem legenda: o título nomeia a série.
   A cor é var(--accent) — o token que a folha do site já define separadamente
   para claro (navy-700) e escuro (sage-200), os dois acima de 3:1 contra a
   superfície do seu tema. Eixo e rótulo usam tokens de texto, nunca a cor da
   série.
   Os dados são de exemplo, para o showcase: não são a cotação real. */
const DATA = [
  { mes: "Jun", valor: 318 },
  { mes: "Jul", valor: 324 },
  { mes: "Ago", valor: 311 },
  { mes: "Set", valor: 329 },
  { mes: "Out", valor: 341 },
  { mes: "Nov", valor: 337 },
];

const LAST = DATA[DATA.length - 1];

export function PriceChart() {
  const [showTable, setShowTable] = useState(false);
  const tableId = useId();

  return (
    <figure className="m-0">
      <figcaption className="mb-1 font-[var(--serif)] text-[1.05rem] font-semibold text-[var(--text)]">
        Arroba do boi gordo, média mensal
      </figcaption>
      <p className="mb-4 mt-0 text-[0.85rem] text-[var(--muted)]">
        Dados de exemplo, em R$ por arroba. Recharts.
      </p>

      <div className="h-[220px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={DATA}
            margin={{ top: 8, right: 44, bottom: 0, left: -16 }}
          >
            {/* Grade recessiva: só as horizontais, na cor de linha do site. */}
            <CartesianGrid
              stroke="var(--line)"
              strokeDasharray="0"
              vertical={false}
            />
            <XAxis
              dataKey="mes"
              tick={{ fill: "var(--muted)", fontSize: 12 }}
              stroke="var(--line)"
              tickLine={false}
            />
            <YAxis
              tick={{ fill: "var(--muted)", fontSize: 12 }}
              stroke="var(--line)"
              tickLine={false}
              domain={[300, 350]}
            />
            <Tooltip
              cursor={{ stroke: "var(--muted)", strokeWidth: 1 }}
              contentStyle={{
                background: "var(--surface)",
                border: "1px solid var(--line)",
                borderRadius: "var(--radius)",
                color: "var(--text)",
                fontFamily: "var(--sans)",
                fontSize: "0.9rem",
              }}
              labelStyle={{ color: "var(--muted)" }}
              formatter={(v) => [`R$ ${v}`, "Arroba"]}
            />
            <Line
              type="monotone"
              dataKey="valor"
              stroke="var(--accent)"
              strokeWidth={2}
              dot={false}
              /* 8px de diâmetro: o mínimo que a especificação de marca pede. */
              activeDot={{
                r: 4,
                fill: "var(--accent)",
                stroke: "var(--surface)",
                strokeWidth: 2,
              }}
              isAnimationActive={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Rótulo direto só no último ponto, em vez de um número em cada um. */}
      <p className="mt-1 text-right text-[0.85rem] text-[var(--muted)]">
        {LAST.mes}: <strong className="text-[var(--text)]">R$ {LAST.valor}</strong>
      </p>

      <Button
        variant="ghost"
        size="sm"
        aria-expanded={showTable}
        aria-controls={tableId}
        onClick={() => setShowTable((v) => !v)}
      >
        {showTable ? "Esconder a tabela" : "Ver como tabela"}
      </Button>

      {showTable && (
        <table id={tableId} className="metrics mt-2">
          <caption className="sr-only">
            Arroba do boi gordo, média mensal, dados de exemplo
          </caption>
          <thead>
            <tr>
              <th scope="col">Mês</th>
              <th scope="col">R$ por arroba</th>
            </tr>
          </thead>
          <tbody>
            {DATA.map((d) => (
              <tr key={d.mes}>
                <th scope="row">{d.mes}</th>
                <td>{d.valor}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </figure>
  );
}
