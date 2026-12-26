"use client";

import { useEffect, useState } from "react";
import { ToolCallCard, type ToolCallStatus } from "@/components/affectui/tool-call-card";
import { Button } from "@/components/ui/button";

/* As etapas seguem polymorph/core.py, ai.py e pdf_engine.py. As entradas são os
   arquivos de exemplo do repositório. Não é a gravação de uma execução: por isso
   não há durações nem texto gerado pelo modelo. */
const STEPS = [
  {
    name: "ler_curriculo",
    summary: "Lê o currículo em JSON e o texto da vaga",
    args: { resume: "inputs/resume_example.json", job: "inputs/vagas_teste/agrotech.txt" },
    result: { campos: ["name", "summary", "skills", "experience", "projects"] },
  },
  {
    name: "consultar_cache",
    summary: "Procura o resultado desta vaga no disco",
    args: { chave: "md5(texto da vaga)", pasta: "outputs/cache" },
    result: { encontrado: false },
  },
  {
    name: "gemini.generate_content",
    summary: "Pede resumo, skills reordenadas e descrições ajustadas",
    args: { model: "models/gemini-2.5-flash", regra: "VERACIDADE TOTAL. Não invente skills.", tentativas_em_429: 3 },
    result: { chaves: ["company", "keywords", "new_summary", "prioritized_skills", "new_experience", "new_projects"] },
  },
  {
    name: "renderizar_pdf",
    summary: "Monta o HTML e gera o PDF com Playwright",
    args: { template: "templates/resume.html", formato: "A4" },
    result: { pasta: "outputs/" },
  },
];

export function PolymorphTrace() {
  /* current = número de etapas já concluídas. */
  const [current, setCurrent] = useState(STEPS.length);

  useEffect(() => {
    if (current >= STEPS.length) return;
    const timer = window.setTimeout(() => setCurrent((n) => n + 1), 900);
    return () => window.clearTimeout(timer);
  }, [current]);

  return (
    <div className="flex max-w-[560px] flex-col gap-2">
      <p className="text-[var(--muted)]">Exemplo ilustrativo do fluxo, não é o registro de uma execução.</p>
      {STEPS.slice(0, current + 1).map((step, index) => {
        const status: ToolCallStatus = index < current ? "success" : "running";
        return <ToolCallCard key={step.name} {...step} status={status} result={status === "success" ? step.result : undefined} />;
      })}
      <div>
        <Button variant="outline" onClick={() => setCurrent(0)}>Reproduzir</Button>
      </div>
    </div>
  );
}
