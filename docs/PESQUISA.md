# PESQUISA — o que sabemos sobre a Maná

Todo dado do site sai daqui ou de `src/data/`. Este documento é a origem das decisões de conteúdo e a fronteira do que **não pode ser inventado**.

## Origem dos dados

| Dado | Fonte | Como verificar |
|---|---|---|
| Cardápio (35 sabores, 3 categorias) | `mana-orcamentos` → `src/services/cardapio.ts` | `SABORES` (21 salgadas / 6 doces / 8 premium) |
| Preços dos 4 planos | `mana-orcamentos` → `src/services/precos.ts` → `PRECOS_PLANOS` | 117,60 / 66,00 / 58,80 / 78,50 (parcelado) |
| Preços da Ilha (itens, barraca, pacotes) | `mana-orcamentos` → `PRECOS_ILHA` | pizza R$ 35, barraca 50/80/120 = 650/900/1200 |
| Deslocamento por região | `mana-orcamentos` → `PRECOS_ILHA.deslocamento` + `REGIOES_ATENDIDAS` | Fortaleza/Messejana R$ 60, Eusébio/Caucaia R$ 100 |
| Desconto à vista, parcelas, validade, sinal | `mana-orcamentos` → `precos.ts` + `PRODUCT.md` + `docs/REGRAS-DE-NEGOCIO.md` | 15%, 10x, 48h, 30% |
| Multiplicador de crianças | `mana-orcamentos` → `PRODUCT.md` (PAMP-274) | 0-4 anos grátis, 5-9 anos metade |
| Telefone, WhatsApp, Instagram, cidade | `mana-orcamentos` → `CONFIG_DEFAULT.empresa` | (85) 99280-3884, @manarodizio, Fortaleza/CE |
| Domínio público em uso | Decisão do Lucas registrada em PAMP-324 | `https://mana-site-alpha.vercel.app` (o `manarodizio.com.br` segue como plano) |
| Paleta, tipografia, logo | `mana-orcamentos` → `src/styles/tokens.scss`, `public/` | ver `docs/BRAND.md` |
| Tagline | `mana-orcamentos` → `PRODUCT.md` (Brand Commitments) | "Pizzas de longa maturação - fermentação a frio" |
| Regras comerciais | `mana-orcamentos` → `docs/REGRAS-DE-NEGOCIO.md` | — |

O site **espelha** o app de orçamentos. Se um preço mudar lá, muda aqui — e o epic seguinte trata a sincronização.

## Fatos confirmados

- Nome: **Maná Pizzas & Eventos**. Assinatura nos materiais: "Rodízio em casa".
- Serviço: rodízio de pizza de massa de **longa maturação, fermentada a frio**, entregue em casa ou em eventos.
- Base: **Fortaleza, CE**.
- WhatsApp/telefone: **(85) 99280-3884**. Instagram: **@manarodizio**.
- 4 planos de rodízio + o serviço "Ilha de pizzas" (pizzas por unidade com estrutura de barraca para eventos).
- Deslocamento incluso até **25 km**.
- Rodízio válido com **sinal de 30%** do total.
- Orçamento válido por **48h**.
- Bebida livre (Ilha): **R$ 8,00 por convidado**, mínimo de 20 convidados, piso de R$ 300,00.

## Não sabemos (e o site não vai fingir saber)

| Lacuna | Como tratar no site |
|---|---|
| Endereço completo da loja/cozinha | Exibir apenas "Fortaleza, CE" e as regiões atendidas |
| CNPJ / e-mail de contato | Não exibir campo; o contato é WhatsApp |
| Depoimentos de clientes | **Não existe.** Nenhuma seção de depoimento no epic 1 |
| Número de clientes atendidos / anos de mercado / prêmios | **Não existe.** Não usar "referência em Fortaleza", "há X anos" |
| Ranking de sabores mais pedidos | **Não existe.** O cardápio lista sabores, não um ranking |
| Fotos oficiais de evento | Só existem 3 fotos de pizza. A galeria mostra isso, sem fingir ser maior |
| Estrutura de equipe, nomes, rostos | Não exibir |
| depoimentos / cases de cliente no formato de "case" | Não exibir |

Se uma página ficar curta por causa dessas lacunas, **ela fica curta**. Encher com texto genérico ("qualidade que você merece") é pior que uma página enxuta e verdadeira.

## Perguntas abertas para o Lucas

1. Existe endereço da cozinha para exibir na página de contato?
2. Queremos um e-mail de contato além do WhatsApp (ex.: `contato@manarodizio.com.br`)?
3. As fotos dos 3 pizzas podem ser usadas publicamente? São fotos próprias ou de banco/stock?
4. Existe logo em SVG ou em alta resolução, e um favicon quadrado?
5. Há mais fotos reais (da massa, do forno, de eventos) para a galeria?
6. O cardápio do site deve ser o mesmo do app, ou o site mostra uma versão enxuta e o app a completa?
7. O site deve exibir preços, or only "consulte"? (Recomendação: exibir — transparência de preço converte nesse tipo de negócio local.)

## Como usar este documento

- **Antes de escrever uma seção**, confira se o dado está aqui ou em `src/data/`.
- **Se não estiver**, o texto vira uma pergunta para o Lucas — não uma invenção.
- Qualquer novo fato confirmado entra aqui, com a fonte, e depois em `src/data/`.
