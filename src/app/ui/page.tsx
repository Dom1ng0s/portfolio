"use client";

import { toast } from "sonner";
import {
  IconBrandGithub,
  IconClock,
  IconDatabase,
  IconWorld,
} from "@tabler/icons-react";
import { Button } from "@/components/ui/button";
import {
  DemoDialog,
  DemoDrawer,
  DemoMenu,
  DemoPopover,
} from "@/components/ui/overlays";
import { PriceChart } from "@/components/ui/price-chart";
import { StatCard } from "@/components/ui/stat-card";
import { ShineCard } from "@/components/ui/shine";
import { MantineDemo } from "@/components/ui/mantine-demo";
import { openPalette } from "@/components/command-palette";
import { PolymorphTrace } from "@/components/ui/polymorph-trace";

function Block({
  name,
  what,
  children,
}: {
  name: string;
  what: string;
  children: React.ReactNode;
}) {
  return (
    <section className="!py-10 border-t border-[var(--line)] first:border-t-0">
      <h2 className="!text-[1.35rem]">{name}</h2>
      <p className="max-w-[60ch] text-[var(--muted)]">{what}</p>
      <div className="mt-6">{children}</div>
    </section>
  );
}

export default function UiPage() {
  return (
    <div className="container !py-12">
      <p className="eyebrow">Página de trabalho</p>
      <h1 className="!text-[2.2rem]">Componentes</h1>
      <p className="max-w-[62ch] text-[var(--muted)]">
        Cada biblioteca de interface instalada no projeto, com um componente
        rodando de verdade. Nenhuma delas é usada nas páginas do portfólio: esta
        página existe para conferir que funcionam aqui dentro, com os tokens de
        cor do site e nos dois temas. Não está no menu nem na busca.
      </p>

      <Block
        name="affectui: fluxo do Polymorph"
        what="Protótipo com o Tool Call Card do affectui (MIT, copiado para src/components/affectui). Cada cartão abre e mostra o que a etapa recebe e devolve."
      >
        <PolymorphTrace />
      </Block>

      <Block
        name="shadcn/ui + Radix"
        what="O botão segue o formato do shadcn (cva + cn), pintado com os tokens do site. Os overlays são Radix: foco preso, Esc, clique fora e papéis ARIA prontos."
      >
        <div className="flex flex-wrap items-center gap-3">
          <Button>Primário</Button>
          <Button variant="outline">Contorno</Button>
          <Button variant="ghost">Fantasma</Button>
          <Button variant="outline" disabled>
            Desabilitado
          </Button>
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <DemoDialog />
          <DemoMenu />
          <DemoPopover />
        </div>
      </Block>

      <Block
        name="cmdk"
        what="A paleta de comandos do site. Ctrl ou Cmd + K em qualquer página: navega, troca tema e idioma, copia o e-mail e abre o currículo. É o único item da lista que virou recurso do portfólio."
      >
        <Button variant="outline" onClick={openPalette}>
          Abrir a paleta
        </Button>
      </Block>

      <Block
        name="Sonner"
        what="Toasts empilhados, com o tema acompanhando o do site. No portfólio ele confirma a cópia do e-mail pela paleta."
      >
        <div className="flex flex-wrap gap-3">
          <Button
            variant="outline"
            onClick={() =>
              toast.success("Pronto", { description: "Um toast de sucesso." })
            }
          >
            Sucesso
          </Button>
          <Button
            variant="outline"
            onClick={() => toast.error("Algo falhou aqui.")}
          >
            Erro
          </Button>
        </div>
      </Block>

      <Block
        name="Vaul"
        what="Gaveta com gesto de arrastar, do mesmo autor do Sonner. Faz sentido num app de celular; a navegação deste site tem três links e não precisa de uma."
      >
        <DemoDrawer />
      </Block>

      <Block
        name="Tabler Icons"
        what="5.900+ ícones de linha. Os três do header do site são daqui: a paleta, o idioma e o tema."
      >
        <div className="flex flex-wrap items-center gap-5 text-[var(--muted)]">
          <IconWorld aria-hidden="true" />
          <IconDatabase aria-hidden="true" />
          <IconClock aria-hidden="true" />
          <IconBrandGithub aria-hidden="true" />
          <span className="text-[0.9rem]">24px, stroke 2</span>
        </div>
      </Block>

      <Block
        name="Recharts"
        what="Série única, sem legenda, grade recessiva e rótulo direto só no último ponto. A cor da linha é var(--accent), que a folha do site já define separadamente para claro e escuro — os dois acima de 3:1 contra a superfície."
      >
        <div className="max-w-[560px] rounded-[var(--radius)] border border-[var(--line)] bg-[var(--surface)] p-5">
          <PriceChart />
        </div>
      </Block>

      <Block
        name="Tremor"
        what="O pacote @tremor/react publicado pede react 18 e Tailwind 3; aqui é react 19.3 com Tailwind 4, então ele não instala sem quebrar a árvore. O próprio Tremor passou a distribuir por cópia, e é assim que estes cartões de KPI estão feitos."
      >
        {/* Sem a classe `grid` do Tailwind: a folha do site já define um
            `.grid` próprio, de duas colunas acima de 720px, e ela entra fora de
            @layer, então venceria a utility. Flexbox evita a colisão. */}
        <div className="flex flex-col gap-4 sm:flex-row">
          <StatCard
            className="flex-1"
            label="Praças coletadas"
            value="33"
            hint="Gado-Scraper, por dia"
          />
          <StatCard
            className="flex-1"
            label="Rodando sem falha"
            value="6 meses"
            delta={{ value: "0 intervenções", direction: "up", good: true }}
          />
          <StatCard
            className="flex-1"
            label="Relatório semanal"
            value="1×"
            hint="VitrineIC"
          />
        </div>
      </Block>

      <Block
        name="Magic UI"
        what="Efeitos animados, aqui com o motion. Fica nesta página de propósito: a auditoria do site elogia a contenção visual das páginas do portfólio, e brilho correndo num estudo de caso trabalharia contra isso. A animação desliga em prefers-reduced-motion."
      >
        <div className="flex max-w-[560px] flex-col gap-4 sm:flex-row [&>*]:flex-1">
          <ShineCard title="Borda que percorre">
            Um gradiente atravessando o card, em loop.
          </ShineCard>
          <ShineCard title="Mesma coisa, de novo">
            Dois juntos para ver o compasso.
          </ShineCard>
        </div>
      </Block>

      <Block
        name="Mantine"
        what="Traz o próprio sistema de estilo, independente do Tailwind. O tema repassa cor e fontes do site na mão, e o CSS dele é importado só nesta rota."
      >
        <div className="max-w-[420px] rounded-[var(--radius)] border border-[var(--line)] bg-[var(--surface)] p-5">
          <MantineDemo />
        </div>
      </Block>

      <Block
        name="daisyUI"
        what="Plugin do Tailwind: componentes por classe, todas com o prefixo d-. O prefixo veio de um estrago real: o .timeline do daisyUI é horizontal, o .timeline do site nunca declara display, e a linha do tempo da home esticou para 3413px de largura. Os temas se chamam light e dark e leem data-theme, o mesmo atributo que o botão de tema do site já troca, então as duas paletas viram uma só."
      >
        <div className="flex flex-col items-start gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <span className="d-badge d-badge-neutral">d-badge</span>
            <span className="d-badge d-badge-outline">d-badge-outline</span>
            <kbd className="d-kbd d-kbd-sm">⌘</kbd>
            <kbd className="d-kbd d-kbd-sm">K</kbd>
          </div>
          <div role="alert" className="d-alert max-w-[420px]">
            <span>Um alert do daisyUI, sem uma linha de CSS escrita.</span>
          </div>
          <progress className="d-progress w-56" value={70} max={100} />
        </div>
      </Block>

      <Block
        name="Tailwind CSS"
        what="Instalado sem o Preflight. O reset dele zera margem de heading, bullet de lista e borda, que a folha original do site conta como padrão do navegador — então entram só o tema e as utilities, e esta página inteira é escrita com elas."
      >
        <p className="max-w-[60ch] text-[0.92rem] text-[var(--muted)]">
          As páginas do portfólio continuam no CSS escrito à mão, com o sistema
          de tokens em duas camadas.
        </p>
      </Block>

      <Block
        name="Storybook"
        what="Roda fora do site, em npm run storybook. As stories ficam ao lado de cada componente, em *.stories.tsx."
      >
        <code className="rounded bg-[var(--accent-soft)] px-1.5 py-0.5 text-[0.9em]">
          npm run storybook
        </code>
      </Block>
    </div>
  );
}
