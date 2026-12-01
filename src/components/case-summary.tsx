type CaseSummaryProps = {
  contribution: { pt: string; en: string };
  evidence: { pt: string; en: string };
  status: { pt: string; en: string };
};

export function CaseSummary({ contribution, evidence, status }: CaseSummaryProps) {
  return (
    <dl className="case-summary" aria-label="Resumo do projeto">
      <div><dt><span lang="pt">Minha contribuição</span><span lang="en">My contribution</span></dt><dd><span lang="pt">{contribution.pt}</span><span lang="en">{contribution.en}</span></dd></div>
      <div><dt><span lang="pt">Evidência</span><span lang="en">Evidence</span></dt><dd><span lang="pt">{evidence.pt}</span><span lang="en">{evidence.en}</span></dd></div>
      <div><dt><span lang="pt">Estado atual</span><span lang="en">Current status</span></dt><dd><span lang="pt">{status.pt}</span><span lang="en">{status.en}</span></dd></div>
    </dl>
  );
}
