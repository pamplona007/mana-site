# CLAUDE.md — Maná Pizzas & Eventos (Site)

Instruções específicas deste repositório. Complementa as convenções gerais do workspace.

## O que é este projeto

Site institucional da **Maná Pizzas & Eventos** — rodízio de pizza de longa maturação (fermentação a frio) em Fortaleza e região. Next.js 16 App Router + React 19 + TypeScript strict, SCSS Modules, sem backend. Deploy na **Vercel**, repositório no GitHub (`pamplona007/mana-site`).

O epic atual é **frontend apenas**: sem CMS, sem API, sem formulário que persista dados. O contato acontece por WhatsApp.

Antes de escrever qualquer texto, leia **[docs/PESQUISA.md](docs/PESQUISA.md)** (o que é fato e o que é invenção) e **[docs/BRAND.md](docs/BRAND.md)** (paleta, tipografia, voz).

## Comandos

Use **npm** (`package-lock.json`; `npm ci`).

| Comando | Quando usar |
|---|---|
| `npm ci` | Instalação limpa. |
| `npm run dev` | Dev server em `http://localhost:3000`. |
| `npm run build` | Build de produção — é o typecheck + build. |
| `npm run lint` | ESLint (flat config, `eslint-config-next`). |
| `npm run typecheck` | Só o typecheck. |
| `npm test` | Vitest, uma execução. |
| `npm run test:watch` | Vitest em watch. |
| `npm run test:e2e` | Playwright (Chromium), dev server na porta fixa `5181`. |
| `npm run test:e2e:ui` / `npm run test:e2e:headed` | Playwright em modo UI / com navegador visível. |
| `node scripts/gerar-og-image.mjs` | Regera `public/og-image.png` (só quando a arte em `scripts/og/` mudar). |

**E2E local:** na primeira vez, `npx playwright install --with-deps chromium`.

## Regras inegociáveis

1. **Nada de dado inventado.** Cardápio, preços, telefone, regiões e regras vêm de `src/data/` (espelhados de `mana-orcamentos`). Sem depoimento, sem número de clientes, sem prêmio, sem endereço completo — ver `docs/PESQUISA.md`.
2. **Tokens, não hex.** Cor, espaçamento, raio, sombra e tipografia saem de `src/styles/tokens.scss` via `var(--...)`.
3. **SCSS Modules por componente.** Uma pasta por componente/página, com `index.tsx` + `styles.module.scss`. Classes globais só no `global.scss` (reset, tipografia base, foco, skip-link).
4. **Fraunces é display; Inter é corpo.** Nunca use Inter como título.
5. **TypeScript strict** — `noUncheckedIndexedAccess`, `noUnusedLocals`, `noUnusedParameters`, `verbatimModuleSyntax` (importe tipos com `import type`). **Nada de `any`.**
6. **Ícones:** `@tabler/icons-react`.
7. **Formulários:** React Hook Form + Zod + `@hookform/resolvers`, validação no schema. (Só existe o formulário de `/contato`.)
8. **Testes antes do código** (TDD). PR com exatamente **2 commits**: `feat:` e `test:`.
9. **Acessibilidade:** WCAG AA mínimo, foco visível, `alt` em toda imagem, navegação por teclado, `prefers-reduced-motion` respeitado.
10. **Mobile-first.** 390px é o viewport de referência.

## Estrutura

```text
src/
├── app/           # rotas (App Router): uma pasta por rota + layout.tsx, sitemap.ts, robots.ts
├── components/    # reutilizáveis: uma pasta por componente (index.tsx + styles.module.scss)
├── data/          # dados do negócio — fonte única de verdade (empresa, cardápio, planos, galeria)
├── schemas/       # validação de formulários (Zod), um arquivo por formulário
├── styles/        # tokens.scss, fonts.scss, global.scss
└── utils/         # domínio puro: moeda, slugs, formatação
tests/unit/        # Vitest
e2e/               # Playwright
scripts/           # geradores de asset (og-image): HTML de origem + script de render
docs/              # PESQUISA.md, BRAND.md, PLANO-DO-SITE.md
```

- Alias: `@/` → `src/`.
- `src/data/` é **read-only para componentes**: eles importam, nunca redeclaram preço/sabor/telefone dentro do JSX. O teste `tests/unit/dados.test.ts` trava a consistência.
- A camada `utils/` é pura: não importa de `app/`, `components/` nem de dados de negócio.

## Como adicionar uma rota

1. Crie `src/app/nome-da-rota/page.tsx` e `src/app/nome-da-rota/styles.module.scss`.
2. Exporte `metadata = metadataDaRota({ caminho, titulo, descricao })`, de `@/app/seo`. O helper monta título absoluto com a marca, canonical, Open Graph e Twitter. Sem ele, a rota herda o canonical e o `og:*` da home.
3. Adicione a rota em `src/app/sitemap.ts` e em `ROTAS` de `tests/unit/seo.test.ts`, **no mesmo PR**.
4. Se for link novo de navegação, adicione em `src/components/SiteHeader/index.tsx` e `SiteFooter`.
5. Escreva o teste antes (Vitest para conteúdo/dados, Playwright para o fluxo).

## Como adicionar um componente

1. `src/components/NomeDoComponente/index.tsx` exportando `export function NomeDoComponente`, props tipadas com `type` local.
2. `src/components/NomeDoComponente/styles.module.scss`, importado como `styles`.
3. Tokens de `src/styles/tokens.scss`; ícones Tabler; `aria-label` em botão de ícone; `aria-current` em link ativo.

## Git

- Branch por tarefa; PR com 2 commits (`feat:` + `test:`).
- Deploy de produção = merge na `main` (Vercel). PR gera Preview URL.
- Não commite `.env*` além do `.env.example`.

## Antes de abrir o PR

- [ ] `npm run lint && npm run typecheck && npm test && npm run build` verdes
- [ ] `npm run test:e2e` verde (ou o motivo explícito no PR)
- [ ] Nenhum hex solto fora dos tokens
- [ ] Nenhum dado fora de `src/data/`
- [ ] Rota nova no `sitemap.ts`
- [ ] Metadados da rota preenchidos
- [ ] Verificado em 390 / 768 / 1440
