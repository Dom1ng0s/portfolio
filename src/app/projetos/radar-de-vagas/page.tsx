import Link from "next/link";
import type { Metadata } from "next";
import { CaseSummary } from "@/components/case-summary";
import { PageMeta } from "@/components/page-meta";

const META = {
  pt: {
    title: "Radar de Vagas · Estudo de caso · Davi Oliveira",
    desc: "Radar de Vagas: cinco agentes que varrem ATSs e editais, descartam por critério escrito e só me chamam no WhatsApp quando existe ação minha pendente.",
    ogdesc: "Radar de Vagas: cinco agentes que varrem ATSs e editais e só me chamam quando existe ação minha pendente.",
  },
  en: {
    title: "Job Radar · Case study · Davi Oliveira",
    desc: "Job Radar: five agents that sweep ATSs and public calls, rule postings out by written criteria, and reach me on WhatsApp only when something needs my action.",
    ogdesc: "Job Radar: five agents that sweep ATSs and public calls and reach me only when something needs my action.",
  },
};

export const metadata: Metadata = {
  title: META.pt.title,
  description: META.pt.desc,
  alternates: { canonical: "/projetos/radar-de-vagas/" },
  openGraph: {
    type: "article",
    title: META.pt.title,
    description: META.pt.ogdesc,
    url: "/projetos/radar-de-vagas/",
    images: ["/assets/img/og.png"],
    locale: "pt_BR",
    alternateLocale: "en_US",
  },
};

export default function Page() {
  return (
    <>
      <PageMeta pt={META.pt} en={META.en} />

      <div className="container case-hero">
        <Link className="back" href="/#projetos">← <span lang="pt">Todos os projetos</span><span lang="en">All projects</span></Link>
        <p className="eyebrow"><span lang="pt">Individual · Cinco agentes, rodando toda semana</span><span lang="en">Solo · Five agents, running every week</span></p>
        <h1><span lang="pt">Radar de Vagas</span><span lang="en">Job Radar</span></h1>
        <p className="lede"><span lang="pt">Eu não procuro estágio à mão. Opero um sistema de cinco agentes que varre ATSs e editais, descarta por critério escrito e só me chama quando existe ação minha pendente.</span><span lang="en">I don’t look for an internship by hand. I run a system of five agents that sweeps ATSs and public calls, rules postings out by written criteria, and reaches me only when something needs my action.</span></p>
      </div>
      <div className="container"><CaseSummary contribution={{ pt: 'Cinco agentes e um crivo compartilhado para buscar estágio.', en: 'Five agents and shared screening rules for internship search.' }} evidence={{ pt: '37 oportunidades entregues e nenhuma candidatura registrada em 16/11/2026.', en: '37 opportunities delivered and no applications recorded on 16 Nov 2026.' }} status={{ pt: 'Uso pessoal semanal; sem demo ou código público.', en: 'Personal weekly use; no public demo or code.' }} /></div>
      <div className="container case-layout">
        <div className="case-main">
          <figure className="case-cover" style={{ background: "#011a36" }}>
            <img src="/assets/img/capas/radar.webp" alt="" width="1530" height="681" />
            <figcaption className="sr-only"><span lang="pt">Radar, filtro e aviso no celular</span><span lang="en">Radar, filter and phone alert</span></figcaption>
          </figure>
          <section>
            <h2><span lang="pt">O problema</span><span lang="en">The problem</span></h2>
            <p lang="pt">Eu lia descrição de vaga até o fim, todo dia. O volume dava para dar conta; o que custava tempo estava enterrado no último parágrafo. Vaga que parecia certa pedia formatura até 2027, e minha formatura está prevista para dezembro de 2028. O trabalho real era descartar: ler a vaga inteira, achar o requisito que me eliminava e fechar a aba.</p>
            <p lang="pt">Pior que o tempo era a inconsistência. Numa semana de prova, eu simplesmente não olhava, e vaga tem prazo.</p>
            <p lang="en">I read job descriptions to the end, every day. The volume was manageable; what cost me time sat buried in the last paragraph. A posting that looked right would ask for a degree completed by 2027, and I expect to graduate in December 2028. The real work was ruling things out: read the whole thing, find the requirement that disqualifies me, close the tab.</p>
            <p lang="en">Worse than the time was the inconsistency. On an exam week I simply didn’t look, and postings have deadlines.</p>
          </section>
          <section>
            <h2><span lang="pt">Como funciona</span><span lang="en">How it works</span></h2>
            <p lang="pt">São cinco agentes com funções separadas e horários próprios. Três varrem: o <strong>Gupy-Gestor</strong> (segunda, 10h) cobre a Gupy pelo conector oficial; o <strong>Multi-ATS Watcher</strong> (terça, 8h) cobre Inhire, Sólides, Greenhouse, Lever e Workable; o <strong>Alagoas Radar</strong> (quinta, 8h30) cobre editais da UFAL, da FAPEAL, do CIPT e do Sebrae-AL. O <strong>Alfaiate</strong> monta o kit de candidatura sob demanda. O <strong>Status Tracker</strong> (segunda, quarta e sexta, 9h) acompanha o que já foi enviado.</p>
            <p lang="pt">Todos passam pelo mesmo crivo, que vive num arquivo só: cinco critérios que eliminam a vaga (curso exigido, período mínimo, data de conclusão, falso remoto, critério afirmativo restrito) e um sexto que informa e nunca elimina, a carga horária. Requisito excludente e requisito desejável são separados explicitamente: faltar uma ferramenta da minha lista de lacunas declaradas vira um parágrafo de gap honesto, não um descarte.</p>
            <p lang="pt">A entrega é no WhatsApp, com uma regra que eu considero a mais importante do sistema: <strong>silêncio absoluto</strong>. O monitor não manda mensagem quando não há ação pendente. Relatório que chega toda semana dizendo &quot;nada novo&quot; é relatório que eu paro de abrir.</p>
            <p lang="en">Five agents with separate jobs and their own schedules. Three sweep: <strong>Gupy-Gestor</strong> (Monday, 10am) covers Gupy through its official connector; <strong>Multi-ATS Watcher</strong> (Tuesday, 8am) covers Inhire, Sólides, Greenhouse, Lever and Workable; <strong>Alagoas Radar</strong> (Thursday, 8:30am) covers public calls from UFAL, FAPEAL, CIPT and Sebrae-AL. <strong>Alfaiate</strong> assembles the application kit on demand. <strong>Status Tracker</strong> (Monday, Wednesday and Friday, 9am) follows what has already gone out.</p>
            <p lang="en">They all run through the same screen, which lives in a single file: five criteria that disqualify a posting (required degree, minimum semester, graduation date, fake remote, restricted affirmative-action criteria) and a sixth that informs and never disqualifies, the weekly hours. Disqualifying and nice-to-have requirements are separated explicitly: a missing tool from my own list of declared gaps becomes an honest paragraph, not a rejection.</p>
            <p lang="en">Delivery is over WhatsApp, under the rule I consider the most important in the system: <strong>absolute silence</strong>. The monitor sends nothing when there is no pending action. A weekly report that shows up to say “nothing new” is a report I stop opening.</p>
          </section>
          <section>
            <h2><span lang="pt">Uma regra para os cinco agentes</span><span lang="en">One rule for all five agents</span></h2>
            <p lang="pt">O agente lê um único arquivo de instruções no workspace dele, e não dá para confiar que o modelo vá abrir um arquivo vizinho em tempo de execução. Então o texto compartilhado (perfil, crivo, guardrails, formato de entrega) é <strong>inlinado em tempo de build</strong>: <code>build.py</code> renderiza <code>AGENTS.tmpl.md</code> com os parciais e escreve um <code>AGENTS.md</code> autocontido para cada agente, que o <code>sync.py</code> copia para o workspace. Eu edito o crivo num lugar; os cinco agentes recebem a mesma regra inline. Prefiro montar o arquivo antes porque, em runtime, eu dependeria do modelo decidir abri-lo.</p>
            <p lang="pt">A regra mais difícil de escrever foi a da data de conclusão, e ela é o motivo de o sistema existir. A descrição de vaga não marca o que elimina. &quot;Conclusão prevista entre julho/2027 e janeiro/2029&quot; e &quot;desejável conhecimento em Power BI&quot; aparecem na mesma lista, com a mesma formatação. Pior: a exigência de formatura tem duas formas que dão resultados <em>opostos</em>. Janela fechada (&quot;conclusão entre X e Y&quot;) só elimina se excluir todo o segundo semestre de 2028. Uma janela que termina em janeiro/2029 inclui a minha previsão; uma que termina em janeiro/2028 a exclui. Prazo mínimo restante (&quot;pelo menos um ano até a formatura&quot;) depende da data da vaga. Se o mês exato de formatura mudar a resposta, o agente pede confirmação em vez de descartar. O agente é obrigado a dizer qual das duas formas a vaga usa, e a tratar como ausente quando a vaga não fala de formatura.</p>
            <p lang="pt">O que dá confiança no resto é o <code>test_guardrails.py</code>: ele quebra as coisas de propósito numa cópia temporária e exige que cada script reclame: variável inexistente no template, <code>include</code> apontando para arquivo apagado, BOM no JSON, status fora do enum, <code>AGENTS.md</code> editado à mão, migração que perderia um registro, dado pessoal vazando para os arquivos de exemplo. Assim sei que os validadores reprovam de verdade.</p>
            <p lang="en">An agent reads a single instruction file in its own workspace, and you can’t count on the model to open a neighbouring file at runtime. So the shared text (profile, screening criteria, guardrails, delivery format) is <strong>inlined at build time</strong>: <code>build.py</code> renders <code>AGENTS.tmpl.md</code> with its partials and writes a self-contained <code>AGENTS.md</code> for each agent, which <code>sync.py</code> copies into the workspace. I edit the screening rules in one place; all five agents get the same rule inline. I assemble the file beforehand because at runtime I would depend on the model choosing to open it.</p>
            <p lang="en">The hardest rule to write was the graduation-date one, and it’s the reason the system exists. A job description doesn’t label what disqualifies you. “Graduating between July 2027 and January 2029” and “Power BI a plus” appear in the same list, in the same formatting. Worse, the graduation requirement comes in two shapes with <em>opposite</em> outcomes. A closed window (“graduating between X and Y”) rules me out only if it excludes the entire second half of 2028. A window ending in January 2029 includes my expected graduation; one ending in January 2028 excludes it. A minimum remaining term (“at least one year left before graduating”) depends on the posting date. If the exact graduation month could change the answer, the agent asks for confirmation instead of rejecting the posting. The agent is required to state which of the two shapes a posting uses, and to treat the requirement as absent when the posting doesn’t mention graduation at all.</p>
            <p lang="en">What gives me confidence in the rest is <code>test_guardrails.py</code>: it breaks things on purpose in a temporary copy and demands that each script complain: a nonexistent variable in the template, an <code>include</code> pointing at a deleted file, a BOM in the JSON, a status outside the schema’s enum, an <code>AGENTS.md</code> edited by hand, a migration that would lose one record, personal data leaking into the example files. That way I know the validators really do fail things.</p>
          </section>
          <section>
            <h2><span lang="pt">O que os números dizem</span><span lang="en">What the numbers say</span></h2>
            <p lang="pt">Em 16 de novembro de 2026, o relatório do funil dava <strong>37 oportunidades entregues e 0 candidaturas registradas</strong>: 16 pela Sólides, 9 pela Gupy, 4 pelo Greenhouse, 2 pela FAPEAL, 2 pela UFAL, 2 pelo Workable e 2 de outras fontes.</p>
            <p lang="pt">Esse número é um resultado ruim, e foi ele que me ensinou a coisa mais útil do projeto: o gargalo nunca esteve na descoberta. Eu tinha construído três agentes para achar vaga e nenhum para me fazer enviar. O quinto agente, o Alfaiate, nasceu daí: ele monta o kit de candidatura, que é a etapa onde eu de fato parava.</p>
            <p lang="en">On 16 November 2026, the funnel report read <strong>37 opportunities delivered and 0 applications recorded</strong>: 16 from Sólides, 9 from Gupy, 4 from Greenhouse, 2 from FAPEAL, 2 from UFAL, 2 from Workable and 2 from other sources.</p>
            <p lang="en">That number is a bad result, and it taught me the most useful thing in the project: the bottleneck was never discovery. I had built three agents to find postings and none to get me to send anything. The fifth agent, Alfaiate, came out of that: it assembles the application kit, which is the step where I was actually stopping.</p>
          </section>
          <section>
            <h2><span lang="pt">Limitações</span><span lang="en">Limitations</span></h2>
            <p lang="pt">Não tem demo pública, e o código ainda não está publicado. O sistema roda sobre o meu perfil e o meu WhatsApp: o histórico de candidatura e o arquivo de perfil ficam fora do git por <code>.gitignore</code>, e um script gera as versões de exemplo que seriam publicáveis. Para adaptar a outra pessoa, troca-se um arquivo só.</p>
            <p lang="pt">A leitura da vaga é feita por modelo de linguagem, então não é determinística: a mesma vaga pode receber análises com palavras diferentes, e um requisito ambíguo pode ser classificado de um jeito numa semana e de outro na seguinte. Os guardrails (não inventar vaga, link, prazo ou valor de bolsa; nunca prometer aprovação; nunca se candidatar sozinho) estão escritos no prompt, e prompt é instrução, não garantia de execução.</p>
            <p lang="pt">A cobertura é a dos conectores e dos sites que eu mapeei. Vaga que não está em nenhum deles não aparece. E a decisão de enviar é sempre minha: nenhum agente se candidata, responde empresa ou fala com recrutador.</p>
            <p lang="pt"><strong>Revisão histórica:</strong> minha previsão de formatura foi corrigida para 2028.2 no crivo em 26/11/2026. Os descartes anteriores feitos com julho de 2029 ainda precisam de revisão; os números do funil acima são um retrato histórico.</p>
            <p lang="en">There’s no public demo, and the code isn’t published yet. The system runs on my profile and my WhatsApp number: the application history and the profile file are kept out of git by <code>.gitignore</code>, and a script generates the publishable example versions. Adapting it to someone else means swapping a single file.</p>
            <p lang="en">Reading a posting is done by a language model, so it isn’t deterministic: the same posting can come back worded differently, and an ambiguous requirement can be classified one way this week and another way next. The guardrails (never invent a posting, a link, a deadline or a grant amount; never promise an offer; never apply on its own) are written into the prompt, and a prompt is an instruction, not a runtime guarantee.</p>
            <p lang="en">Coverage is whatever the connectors and the sites I mapped give. A posting on none of them doesn’t show up. And the decision to apply is always mine: no agent applies, answers a company or talks to a recruiter.</p>
            <p lang="en"><strong>Historical review:</strong> my expected graduation was corrected to the second half of 2028 in the screening rules on 26 Nov 2026. Earlier rejections made with July 2029 still need review; the funnel numbers above are a historical snapshot.</p>
          </section>
          <section>
            <h2><span lang="pt">Fale comigo</span><span lang="en">Get in touch</span></h2>
            <p lang="pt">Posso mostrar o crivo inteiro, o build que inlina as regras nos cinco agentes ou o teste que quebra as coisas de propósito. Mensagem no LinkedIn ou e-mail, os dois chegam em mim.</p>
            <p lang="en">I can walk you through the whole screening file, the build that inlines the rules into all five agents, or the test that breaks things on purpose. A LinkedIn message or an email, both reach me.</p>
            <div className="actions">
              <a className="btn btn-primary" href="https://www.linkedin.com/in/davidomingosdeoliveira/" rel="noopener"><span lang="pt">Mensagem no LinkedIn</span><span lang="en">Message me on LinkedIn</span></a>
              <a className="btn" href="mailto:odomingosdavi@gmail.com?subject=Radar%20de%20Vagas"><span lang="pt">Enviar e-mail</span><span lang="en">Send an email</span></a>
            </div>
          </section>
        </div>
        <aside className="aside" aria-label="Ficha técnica">
          <dl><dt><span lang="pt">Papel</span><span lang="en">Role</span></dt><dd><span lang="pt">Individual</span><span lang="en">Solo</span></dd><dt><span lang="pt">Stack</span><span lang="en">Stack</span></dt><dd>Python, OpenBot, MCP, JSON Schema, WhatsApp</dd><dt><span lang="pt">Agentes</span><span lang="en">Agents</span></dt><dd><span lang="pt">Cinco, com horário próprio: três de varredura, um de kit de candidatura e um de acompanhamento</span><span lang="en">Five, each on its own schedule: three sweepers, one application kit, one follow-up</span></dd><dt><span lang="pt">Fontes</span><span lang="en">Sources</span></dt><dd><span lang="pt">Gupy, Inhire, Sólides, Greenhouse, Lever, Workable, UFAL, FAPEAL, CIPT, Sebrae-AL</span><span lang="en">Gupy, Inhire, Sólides, Greenhouse, Lever, Workable, UFAL, FAPEAL, CIPT, Sebrae-AL</span></dd><dt><span lang="pt">Entrega</span><span lang="en">Output</span></dt><dd><span lang="pt">WhatsApp, só quando existe ação pendente</span><span lang="en">WhatsApp, only when there is a pending action</span></dd></dl>
        </aside>
      </div>

    <section className="case-foot">
      <div className="container">
        <div>
          <p className="next-label"><span lang="pt">Próximo projeto</span><span lang="en">Next project</span></p>
          <h2><Link href="/projetos/sistema-gado/">Sistema-Gado →</Link></h2>
          <p><span lang="pt">Gestão de rebanho e caixa em Flask e PostgreSQL, com o ganho de peso calculado no banco.</span><span lang="en">Herd and cash flow management in Flask and PostgreSQL, with weight gain computed in the database.</span></p>
          <p className="minor-links"><Link href="/#projetos"><span lang="pt">Ver todos os projetos</span><span lang="en">See all projects</span></Link></p>
        </div>
        <div>
          <h2><span lang="pt">Vamos conversar</span><span lang="en">Let’s talk</span></h2>
          <p><span lang="pt">Procuro estágio em TI: remoto, 30h semanais, ou presencial em Maceió. Se quiser falar sobre este projeto ou sobre uma vaga, é só escrever.</span><span lang="en">I’m looking for an IT internship: remote, 30 hours a week, or on-site in Maceió. If you want to talk about this project or about a role, just write.</span></p>
          <div className="actions">
            <a className="btn btn-primary" href="mailto:odomingosdavi@gmail.com"><span lang="pt">Enviar e-mail</span><span lang="en">Send an email</span></a>
            <a className="btn" href="https://www.linkedin.com/in/davidomingosdeoliveira/" rel="noopener">LinkedIn</a>
          </div>
        </div>
      </div>
    </section>
    </>
  );
}
