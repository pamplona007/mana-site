# BRAND — Maná Pizzas & Eventos

Direção visual e de conteúdo do site. Derivada do app de Orçamentos (`mana-orcamentos`), que já é a linguagem visual oficial da marca.

## Conceito

**"Trattoria editorial"** — pasta italiana moderna encontra revista de gastronomia. Escuro, quente, gera fome.

A escolha não é estética genérica: o produto acontece **à noite** (evento, roda de pizza em casa depois do expediente). Por isso a base escura. Não é "dark porque premium codifica assim" — é escuro porque a comida chega às 21h.

## Palette

Tokens em `src/styles/tokens.scss`. **Nunca escreva hex solto na UI** — use `var(--...)`.

| Token | Hex | Papel |
|---|---|---|
| `--ink` | `#0E0B08` | Background base |
| `--espresso` | `#1A130D` | Superfície elevada (header, rodapé) |
| `--coal` | `#221913` | Superfície de card |
| `--coal-2` | `#2B2018` | Hover, fundo de input |
| `--coal-3` | `#382A1F` | Divisores |
| `--cream` | `#F5E9D7` | Texto principal (quente, **não** branco puro) |
| `--cream-dim` | `#C9B89A` | Texto secundário |
| `--cream-faint` | `#9A8B74` | Rótulos pequenos (tracked) — ≥ 5,1:1 sobre `--coal` (AA) |
| `--rust` | `#B5471B` | **CTA primário** — a cor da ação |
| `--rust-glow` | `#D85A22` | Hover do CTA |
| `--wine` | `#6B1F2A` | Marca, selo, destaque de plano |
| `--wine-glow` | `#8B2A37` | Hover wine |
| `--wine-light` | `#C98B93` | Texto wine sobre `--coal` (≥ 6:1, AA) |
| `--ochre` | `#D4A24A` | Acentos secundários, ícones, foco, logo |
| `--truffle` | `#3D2A1E` | Gradientes, sombras |
| `--flame` | `#FF6B35` | Energia alta — uso parcimonioso |
| `--success` | `#6B8E4E` | Confirmação |

**`--cream-faint` e contraste AA.** O valor foi ajustado para `#9A8B74` na revisão da home (achado F1 do PR #2). Sobre a superfície `--coal` (`#221913`) usada nos cards da home, o contraste é de **5,19:1** (antes, 4,19:1), passando WCAG AA para os rótulos de 11px (`--text-label`) do `PriceTag` e do `Eyebrow`. O valor mais claro é o que passa — não reverter.

### Regras de papel

- **Duas cores saturadas com função, não uma.** Rust = agir. Wine = marca/destaque. Não espalhe as duas: cada elemento tem um papel.
- **Wine** carrega o plano Premium, selos e estados ativos. Aparece em 30–40% da página em momentos-chave.
- **Rust** é só de CTA ("Orçar pelo WhatsApp", "Pedir orçamento").
- **Ochre** é o acento fino: ícones, foco de teclado, filete, detalhe da logo.
- **Sem gradiente decorativo.** Se um gradiente aparece, ele tem função (glow de estado, hero).
- **Sem sombra genérica.** Use `--shadow-sm/md/lg` e `--shadow-wine-glow`.

### O que não fazer

- ❌ Fundo creme/terracota com serif — é o reflexo de "app de food service brasileiro", o oposto da marca.
- ❌ Preto quase puro com **um** acento neon — tell de template. Aqui são três papéis (wine, rust, cream).
- ❌ Rótulos em monoespaçada — Inter é sans; mono diria "painel de controle".
- ❌ Inter como fonte de display. **Fraunces é sempre o display.**

## Tipografia

| Papel | Família | Pesos |
|---|---|---|
| Display (títulos, números, citações) | **Fraunces** | 400, 400 itálico, 700 |
| Corpo e chrome | **Inter** | 400, 600, 700 |

Os `.woff2` estão em `public/fonts/` (herdados do app de Orçamentos) e são carregados com `next/font/local` em `src/app/layout.tsx`, com fallback de métricas ajustadas em `src/styles/global.scss`. Só entram os pesos que o site renderiza. Um peso fora da lista cai para o mais próximo, sem negrito sintético (Inter 500 vira 400). Fraunces 700 itálico não é carregado: se for usado, o navegador sintetiza o negrito a partir do itálico 400.

**Limite conhecido (Android):** o fallback de métricas só casa com Times New Roman, Arial e Liberation, que existem em iOS, macOS, Windows e Linux, mas não no Android. Lá, a pilha cai na fonte de sistema (Noto Serif, Roboto) sem ajuste de métricas, e a troca pode deslocar o texto como antes da correção. Antes de dizer que o CLS de campo no Android melhorou, medir em aparelho real.

Escala fluida em `src/styles/tokens.scss` (`--text-display-xl` … `--text-label`).

Regras:
- Título de seção: Fraunces, `--text-h2`, tracking negativo.
- Rótulo/kicker: **Inter** `--text-label` (11px), `UPPERCASE`, `letter-spacing: 0.08em`, cor `--cream-faint`. É assim que o editorial numera seções — não é mono.
- Preço: Inter com algarismos tabulares (`font-variant-numeric: tabular-nums`).
- Frase de marca / citação: **Fraunces itálico**.

## Logo e assets

| Asset | Caminho | Observação |
|---|---|---|
| Logo "Maná — Rodízio em casa" | `public/logo-mana.png` | 737×488 PNG RGBA, fundo transparente. Amarelo/ocre + marrom, com a chama no "M". **Assinatura visual da marca — não recolorir, não distorcer, não aplicar filtro.** Alt: `Maná Pizzas & Eventos` (no rodapé) e `""` quando decorativo ao lado do nome (no header). |
| Fotos reais de massa, pizza e equipe | `public/images/` (26 arquivos, listados em `src/data/galeria.ts`) | 3 que já existiam e 23 aprovadas na curadoria do cliente (PAMP-336). Usar com `next/image` e o `alt` de `src/data/galeria.ts`. Nenhuma é foto de evento. |
| Fontes | `public/fonts/*.woff2` | Fraunces e Inter, subsets latin. |

**Faltam** (e não podem ser inventados): logo em SVG, favicon dedicado, fotos oficiais de evento, fotos dos itens dos pacotes, depoimentos. O favicon pode ser derivado da logo — cortar o monograma em PNG quadrado (não é invenção de conteúdo, é recorte do asset real).

## Movimento

Três famílias, e só três:

1. **Entrada:** fade + `translateY(8px)`, 240ms ease-out, por elemento (não por seção — fade-up em tudo é tell de IA).
2. **Estado de destaque:** borda wine engrossando 1px → 2px, `scale(1.00 → 1.02)`, glow, badge pulsando a cada 3s, 240ms.
3. **Preço:** count-up de old → new em 300ms com `requestAnimationFrame` (previsto, ainda não implementado: o hook `useTweenedValue` não existe no repo, e hoje o preço aparece direto).

Sem parallax, sem scroll-scrub, sem "reveal on scroll". O site é uma vitrine de decisão, não uma narrativa.

`prefers-reduced-motion: reduce` desliga tudo — já está no `global.scss`.

## Voz e conteúdo

- **pt-BR**, sempre. Sem exceção.
- **Fome, não farmácia.** Descreva sabor, fermentação, textura, o momento. "Massa de longa maturação, fermentada à frio" vale mais que "qualidade premium".
- **Direto.** Sem "venha experimentar nossas delícias". Fale do que a pessoa recebe.
- **Sem superlativo vazio.** Nada de "experiência única", "sabor incomparável", "os melhores da cidade".
- **Preço à vista e parcelado** sempre que houver preço. Desconto de 15% à vista no Pix.
- **CTA é sempre o WhatsApp.** Uma ação primária por página.

### Bloco de segurança (usar em "Sobre" e em rodapé de página, se necessário)

> A Maná não inventa números. Onde ainda não há dado — depoimentos, prêmios, endereço completo — a página mostra apenas o que existe.

## Checklist de página nova

- [ ] Usa tokens (`var(--...)`), não hex solto
- [ ] Display em Fraunces, corpo em Inter
- [ ] Uma ação primária em rust, apontando para o WhatsApp
- [ ] Nenhum dado fora de `src/data/` ou `docs/PESQUISA.md`
- [ ] `alt` em toda imagem; logo decorativo com `alt=""`
- [ ] Navegável por teclado, foco visível (`:focus-visible` global já existe)
- [ ] Rodapé e header presentes (vêm do layout)
- [ ] Rota adicionada em `src/app/sitemap.ts` **no mesmo PR**
- [ ] Metadados (`metadata`) com `title` e `description` próprios da rota
