# Maná Pizzas & Eventos — Site

Site institucional da **Maná Pizzas & Eventos**: rodízio de pizza de longa maturação, com fermentação à frio, na sua casa ou no seu evento.

> **Escopo do epic atual: frontend apenas.** Sem backend, sem CMS, sem formulário que grave dados. O contato acontece por **WhatsApp** — o site prepara a mensagem e abre o app. Não invente números de depoimentos, prêmios, anos de mercado ou outros dados que não estejam em [docs/PESQUISA.md](docs/PESQUISA.md).

## Stack

| Tecnologia | Versão | Onde aparece |
|---|---|---|
| Next.js | 16.5 | App Router em `src/app/` (RSC por padrão, páginas estáticas) |
| React | 19.3 | UI |
| TypeScript | ~6.0 | `strict` + `noUncheckedIndexedAccess` + `noUnusedLocals/Parameters` |
| Sass (SCSS Modules) | 1.108 | um `styles.module.scss` por componente/página; tokens em `src/styles/` |
| `@tabler/icons-react` | 3.55 | ícones da UI |
| Vitest | 5.1 | testes unitários (`tests/`) |
| @testing-library/react | 16.3 | testes de componente |
| @playwright/test | 1.65 | E2E (`e2e/`) |
| ESLint | 9.39 | `eslint-config-next` (flat config) |
| React Hook Form + Zod | 7.93 / 4.6 | formulário de `/contato` (`src/schemas/`) |

**Por que Next.js e não Vite SPA:** o site precisa ser indexável (cardápio, planos e eventos no Google), com metadados e OG por rota. Uma SPA client-side do Vite entregaria HTML vazio ao crawler. O app interno de orçamentos (`mana-orcamentos`) é Vite porque é uma ferramenta logada; aqui o requisito é oposto.

**Deploy:** Vercel (projeto `mana-site`). Push em `main` dispara deploy de produção; Pull Requests geram Preview URL automático.

## Comandos

Use **npm** (há `package-lock.json`; instale com `npm ci`).

| Comando | Quando usar |
|---|---|
| `npm ci` | Instalação limpa, reproduzível. |
| `npm run dev` | Dev server em `http://localhost:3000`. |
| `npm run build` | Build de produção (`next build`) — é o typecheck + build. |
| `npm start` | Serve o build de produção. |
| `npm run lint` | ESLint. |
| `npm run typecheck` | Só o typecheck (`tsc --noEmit`). |
| `npm test` | Vitest, uma execução. |
| `npm run test:watch` | Vitest em watch. |
| `npm run test:e2e` | Playwright (Chromium) sobre o dev server na porta fixa `5181`. |
| `npm run test:e2e:ui` | Playwright em modo UI. |
| `npm run test:e2e:headed` | Playwright com navegador visível. |
| `node scripts/gerar-og-image.mjs` | Regera `public/og-image.png` (1200×630) a partir de `scripts/og/og-image.html`. Só quando a arte mudar. |

**E2E local:** na primeira vez, rode `npx playwright install --with-deps chromium`. O `playwright.config.ts` sobe o dev server em `http://127.0.0.1:5181` e reaproveita um servidor já aberto nessa porta fora do CI.

## Variáveis de ambiente

| Variável | Uso | Default |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | URL canônica (metadata, sitemap, robots) | `https://mana-site-alpha.vercel.app` |

Copie `.env.example` para `.env.local` ao mexer no canonical.

## Estrutura

```text
src/
├── app/            # rotas do App Router (uma pasta por rota) + layout, sitemap, robots
├── components/     # reutilizáveis: uma pasta por componente (index.tsx + styles.module.scss)
├── data/           # dados do negócio: empresa, cardápio, planos, galeria (fonte única de verdade)
├── schemas/        # validação de formulários (Zod), um arquivo por formulário
├── styles/         # tokens.scss, fonts.scss, global.scss
└── utils/          # domínio puro: formatação de moeda, slugs, etc.
tests/unit/         # testes Vitest
e2e/                # specs Playwright
scripts/            # geradores de asset (og-image: HTML de origem + script de render)
docs/               # pesquisa de marca, plano do site, decisões
```

- Alias de import: `@/` → `src/`.
- Cada componente/página tem **pasta própria** com `index.tsx` e `styles.module.scss`. Nunca crie classes globais para estilo de componente.
- **Toda informação do negócio vem de `src/data/`.** Preço, sabor, telefone e região não são escritos dentro de componentes. Se um dado comercial mudar, ele muda em `src/data/` — e o teste em `tests/unit/dados.test.ts` trava a consistência.

## Documentação

- [docs/PESQUISA.md](docs/PESQUISA.md) — o que sabemos sobre a Maná, a origem de cada dado e **o que não pode ser inventado**.
- [docs/BRAND.md](docs/BRAND.md) — paleta, tipografia, assets, voz e regras de conteúdo.
- [docs/PLANO-DO-SITE.md](docs/PLANO-DO-SITE.md) — mapa de rotas, estágios do epic e critérios de aceite.
- [CLAUDE.md](CLAUDE.md) — convenções do repositório para quem for mexer.
- [PRODUCT.md](PRODUCT.md) — produto: público, proposta de valor, princípios.
