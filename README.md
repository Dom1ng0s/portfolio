# Portfólio · Davi Domingos de Oliveira

Site pessoal de Fullstack Developer, com estudos de caso dos meus projetos. Em português e inglês.

**No ar:** [davioliveira.is-a.dev](https://davioliveira.is-a.dev)

## Páginas

| Endereço | Conteúdo |
|---|---|
| `/` | Apresentação, projetos, sobre (experiência e stack) e contato |
| `/projetos/rastria/` | RastrIA: saúde e desempenho físico para instituições (Django + React, em desenvolvimento) |
| `/projetos/sistema-gado/` | Sistema-Gado: gestão de rebanho e fluxo de caixa (Flask + PostgreSQL) |
| `/projetos/gado-scraper/` | Gado-Scraper: coleta diária de cotações via GitHub Actions |
| `/projetos/vitrineic/` | VitrineIC: plataforma que liga projetos e estudantes do IC a quem precisa de software (React + Fastify + PostgreSQL) |
| `/projetos/radar-de-vagas/` | Radar de Vagas: cinco agentes que varrem ATSs e editais e entregam no WhatsApp |
| `/404.html` | Página de erro, servida pelo GitHub Pages em qualquer endereço inexistente |
| `/ui/` | Página de trabalho: as bibliotecas de interface instaladas, cada uma com um componente rodando. Fora do menu e com `noindex` |

## Stack

Next.js 16 (App Router) em **export estático**: `next build` escreve o `out/`, e é esse diretório que o GitHub Pages publica. Não há servidor — o site continua sendo HTML, CSS e JS entregues como arquivo.

```
portfolio/
├── src/
│   ├── app/
│   │   ├── layout.tsx          # <html>, metadados, script de tema, header/footer
│   │   ├── page.tsx            # home
│   │   ├── not-found.tsx       # vira out/404.html no export
│   │   ├── projetos/<nome>/page.tsx
│   │   └── ui/                 # showcase das bibliotecas (noindex)
│   ├── components/             # header, footer, paleta de comandos, toaster
│   │   └── ui/                 # botão, overlays, gráfico, cartão de KPI
│   ├── lib/utils.ts            # cn() do shadcn
│   └── styles/
│       ├── globals.css         # Tailwind (sem Preflight) + daisyUI + imports
│       ├── site.css            # a folha original: tokens e layout (2 correções, abaixo)
│       └── palette.css         # estilo da paleta de comandos
├── public/
│   ├── CNAME                   # domínio; o export copia para out/CNAME
│   ├── hexagon-letter-d.svg
│   └── assets/img, assets/*.pdf
├── scripts/                    # ferramentas da migração (ver abaixo)
├── .github/workflows/deploy.yml
├── .storybook/
└── AUDITORIA.md                # auditoria de interface e o que foi corrigido
```

- **Idiomas:** cada texto existe em PT e EN no próprio JSX (`<span lang="pt">` / `<span lang="en">`), como antes. O CSS esconde o idioma que não está ativo, e a escolha fica salva no navegador. Título e metatags trocam junto, pelo componente `PageMeta`, que cada página alimenta com as duas versões.
- **Tema:** segue o sistema por padrão, com um botão para trocar manualmente. Um script inline no `<head>` aplica o estado salvo antes da primeira pintura, então a página não pisca no tema errado durante a hidratação.
- **Fontes:** Source Serif 4 (títulos) e Inter (texto), via Google Fonts. O `<link>` é o mesmo de antes de propósito: `next/font` mudaria o nome da família que o `site.css` referencia.
- **Imagens:** `<img>` com `srcset` escrito à mão (variantes `-700`/`-520` em WebP). O `next/image` não entra porque o export estático não tem otimizador, e o `srcset` manual é mais preciso que o que ele geraria.

## Rodar localmente

```bash
npm install
npm run dev          # http://localhost:3000
```

| Comando | O que faz |
|---|---|
| `npm run dev` | servidor de desenvolvimento |
| `npm run build` | gera o `out/` (export estático) |
| `npm run lint` | ESLint |
| `npm run verify` | compara o texto do `out/` com o HTML de antes da migração |
| `npm run storybook` | Storybook em :6006 |

## Deploy

O Pages deixou de servir arquivos commitados na raiz. Agora `.github/workflows/deploy.yml` roda o build a cada push na `main` e publica o `out/`.

> **Passo manual, uma vez:** em **Settings → Pages → Source**, trocar de *Deploy from a branch* para **GitHub Actions**. Sem isso o Pages continua servindo a raiz da `main`, que não tem mais o site.

O `CNAME` mora em `public/`, então o export o copia para `out/CNAME` e o domínio próprio se mantém. O workflow falha de propósito se `out/CNAME` ou `out/404.html` não existirem.

## Bibliotecas de interface

Instaladas e demonstradas em `/ui/`. Só três viraram recurso do site: **cmdk** (paleta de comandos em Ctrl/Cmd+K), **Sonner** (confirma a cópia do e-mail) e **Tabler Icons** (os três ícones do header). O resto está instalado e funcionando, mas sem trabalho a fazer nas páginas do portfólio.

### Colisões de nome, e por que elas importam

O `site.css` usa nomes genéricos — `.btn`, `.card`, `.card-body`, `.grid`, `.container`, `.timeline` — e entra **fora de `@layer`**, então vence qualquer regra em camada. Isso já causou dois estragos reais:

1. **`.timeline`**: o componente do daisyUI é horizontal e o do site nunca declara `display`, então a linha do tempo da home esticou para 3413px de largura. Resolvido com `prefix: d-` no plugin — nenhuma classe do daisyUI colide mais, e é por isso que as classes em `/ui/` são `d-badge`, `d-alert`, `d-kbd`.
2. **`.grid`**: a utility do Tailwind perde para o `.grid` do site (duas colunas acima de 720px), então `sm:grid-cols-3` não tinha efeito. Nos componentes novos, layout em flexbox.

Tailwind entra **sem o Preflight**: o reset dele zera margem de heading, bullet de lista e borda, que o `site.css` conta como padrão do navegador. `globals.css` importa as camadas uma a uma em vez de `tailwindcss` inteiro.

### Duas correções no `site.css`

A folha original foi preservada, com duas exceções — o mesmo bug, medido também no HTML e no CSS de antes da migração, então **anterior a ela**:

A linha mais longa do `<pre>` do SQL no Sistema-Gado mede ~700px. Item de grid tem `min-width: auto`, ou seja, não encolhe abaixo do min-content do conteúdo — então a coluna travava em 700px e a página ganhava rolagem horizontal. O `overflow-x: auto` do `<pre>` só rola por dentro **depois** que a coluna aceita encolher.

1. `.case-main { min-width: 0 }` — destrava a coluna (326px de estouro a 390px).
2. `.case-layout` passou a usar `minmax(0, 1fr) 280px` acima de 900px, o mesmo padrão que o `.featured` já usava na linha 218, com o comentário explicando o motivo.

Medido depois: 0 de overflow em 29 combinações de página e largura, de 1440 a 320px.

### Tremor

O pacote `@tremor/react` publicado (3.18) pede `react@^18` e Tailwind 3; aqui é react 19.3 com Tailwind 4, e ele não instala sem `--force`. O próprio Tremor passou a distribuir os componentes por cópia, e é assim que o cartão de KPI em `src/components/ui/stat-card.tsx` está feito.

## Migração

`scripts/html-to-tsx.mjs` converteu os cinco estudos de caso do HTML para o App Router (caminhos relativos → absolutos, nomes de atributo do JSX, `<a>` interno → `<Link>`). Roda uma vez; está versionado como registro.

`scripts/verify-parity.mjs` compara o texto visível de cada página exportada com o HTML original, lido do git:

```bash
npm run verify            # compara com a main
node scripts/verify-parity.mjs <ref>
```

Contra a `main` de antes da migração, seis das sete páginas batem caractere a caractere. A sétima, o Gupy Orchestrator, difere de propósito: cinco construções "X, não Y" foram reescritas em PT e EN, uma pendência que a `AUDITORIA.md` tinha deixado anotada. O script imprime o antes e o depois.

## Contato

[LinkedIn](https://www.linkedin.com/in/davidomingosdeoliveira/) · [GitHub](https://github.com/Dom1ng0s) · odomingosdavi@gmail.com

## Medição do portfólio

O beacon do Cloudflare Web Analytics no layout mede visitas, páginas e desempenho. Ele não aceita eventos personalizados; por isso os cliques não aparecem nesse painel. O componente `OutcomeTracking` já envia eventos para `zaraz.track` quando o Cloudflare Zaraz estiver habilitado no domínio. Sem Zaraz, ele não faz requisições e os links funcionam normalmente.

Eventos preparados: `portfolio_resume_click`, `portfolio_email_click`, `portfolio_linkedin_click`, `portfolio_case_open`, `portfolio_code_click` e `portfolio_demo_click`. Cada evento leva apenas o caminho da página e o caminho de destino; não envia endereço de e-mail, nome ou conteúdo da página. Para ativar, configure o Zaraz no Cloudflare para receber esses seis nomes de evento. O serviço precisa estar ativo no domínio publicado; localhost não produz uma linha de base confiável.

Após ativar, acompanhe por semana: visitas à home, aberturas de estudos de caso, cliques em currículo e contato, e cliques em código/demo. A medida principal é `(cliques em currículo + LinkedIn + e-mail) / visitas à home`, contada como interação, não como candidatura. Compare pelo menos duas semanas antes de mudar a ordem ou o texto dos projetos. Web Analytics continua sendo a fonte das visitas e dos Core Web Vitals.

**Pendência de conteúdo:** a formatura confirmada para 2028.2 já aparece no portfólio. O crivo operacional em `openbot-agents/01-carreira-estagio` foi corrigido e sincronizado aos agentes em 26/11/2026. Vagas descartadas antes dessa correção por data de formatura ainda precisam ser reavaliadas.
