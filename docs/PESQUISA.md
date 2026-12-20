# PESQUISA — o que sabemos sobre a Maná

Todo dado do site sai daqui ou de `src/data/`. Este documento é a origem das decisões de conteúdo e a fronteira do que **não pode ser inventado**.

## Origem dos dados

| Dado | Fonte | Como verificar |
|---|---|---|
| Cardápio (35 sabores, 3 categorias) | `mana-orcamentos` → `src/services/cardapio.ts` | `SABORES` (21 salgadas / 6 doces / 8 premium) |
| Preços dos 4 planos | `mana-orcamentos` → `src/services/precos.ts` → `PRECOS_PLANOS` | 117,60 / 66,00 / 58,80 / 78,50 (parcelado) |
| Preços da Ilha (itens, barraca, pacotes) | `mana-orcamentos` → `PRECOS_ILHA` | pizza R$ 35, barraca 50/80/120 = 650/900/1200 |
| Deslocamento por região | `mana-orcamentos` → `PRECOS_ILHA.deslocamento` (valores) e `REGIOES_ATENDIDAS` (nomes) | Fortaleza/Messejana R$ 60, Eusébio/Caucaia R$ 100 (os valores não aparecem no site, ver PAMP-324) |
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
- Bebida livre (Ilha): **R$ 300,00 para 20 convidados**, e **R$ 8,00 por convidado acima de 20**. O mínimo de 20 convidados vale para o **rodízio inteiro**, não só para a bebida livre (Lucas, PAMP-324 e PAMP-313, 2026-12-11).
- Crianças: **0–4 anos não pagam; 5–9 anos pagam metade** (`CRIANCAS` em `src/data/planos.ts`).
- Sinal de reserva: **30%** do total (`SINAL_RESERVA` em `src/data/planos.ts`).
- Preços de tabela dos rodízios são **por pessoa** (fonte: `PRODUCT.md`, seção Confirmado).
- Valor à vista = parcelado − 15%, calculado em centavos com a fração de centavo para **baixo** (`precoAvista` em `src/utils/money.ts`): Pizzas por unidade, 78,50 − 15% = 66,725 → R$ 66,72. Decisão do Lucas em PAMP-324 (2026-12-11).

## Não sabemos (e o site não vai fingir saber)

| Lacuna | Como tratar no site |
|---|---|
| Endereço completo da loja/cozinha | Exibir apenas "Fortaleza, CE" e as regiões atendidas |
| CNPJ / e-mail de contato | Não exibir campo; o contato é WhatsApp |
| Depoimentos de clientes | **Não existe.** Nenhuma seção de depoimento no epic 1 |
| Número de clientes atendidos / anos de mercado / prêmios | **Não existe.** Não usar "referência em Fortaleza", "há X anos" |
| Ranking de sabores mais pedidos | **Não existe.** O cardápio lista sabores, não um ranking |
| Fotos oficiais de evento | Não existem. O material enviado tem 26 fotos de massa, pizza e equipe (PAMP-336), e nenhuma é de evento. A galeria mostra isso, sem fingir ser maior |
| Estrutura de equipe, nomes, rostos | Não exibir. **Em revisão:** a galeria e a faixa da Home mostram rostos da equipe e da atendente, nas fotos do próprio cliente. Ver pergunta 12 |
| depoimentos / cases de cliente no formato de "case" | Não exibir |

Se uma página ficar curta por causa dessas lacunas, **ela fica curta**. Encher com texto genérico ("qualidade que você merece") é pior que uma página enxuta e verdadeira.

## Decisões da página /planos (PAMP-324, Lucas, 2026-12-11)

Itens que estavam pendentes e foram respondidos pelo Lucas. O que vai ao ar sai daqui e de `src/data/`.

| Item | Decisão | Situação no site |
|---|---|---|
| Cento extra de salgado (R$ 75) | Confirmado: R$ 75. "Se formos mudar, fazemos depois em outra task." | Confirmado, mas **não publicado** em `/planos`: publicar não foi pedido na PAMP-324. |
| Hora extra após 22h | A regra existe; o valor é informado no atendimento. | Não publicado: a página não mostra valor nem a regra. |
| Deslocamento incluso até 25 km | `PRODUCT.md` e `src/data/planos.ts`: "incluso até 25 km". Em 2026-12-11 o Lucas respondeu que o valor do acréscimo é informado no atendimento pelo WhatsApp e que o site só avisa que pode haver acréscimo. Não interpretamos como as regras se combinam, nem afirmamos que a área acaba nos 25 km. | `/planos`, `/eventos`, `/contato` e `/sobre` listam as regiões **sem valor**. |
| Preço por unidade (Pizzas por unidade) | **Confirmado: por pizza** (Lucas, PAMP-324, 2026-12-11). | O card mostra "por pizza"; os três rodízios seguem "por pessoa". |

## Pendências da página /eventos

| Item | Situação |
|---|---|
| Lista de convidados enviada pelo WhatsApp | O brief do estágio 5 cita essa etapa no fluxo, mas o processo não está registrado neste documento nem no app de orçamentos. A página descreve só o que está confirmado (orçamento, montagem da barraca e serviço por unidade) e **não** promete envio de lista. Confirmar com o Lucas antes de publicar. |
| Foto oficial de barraca montada / de evento | Não existe. A página usa uma ilustração de linha, rotulada como ilustração, e não usa banco de imagens nem imagem gerada apresentada como foto. |
| Entrada de R$ 350,00 | O valor está em `PRECOS_ILHA.itens.entrada` e a página o mostra como item à parte. O que a entrada inclui não está documentado. |
| Mínimo de 20 convidados | **Confirmado pelo Lucas** (PAMP-324, 2026-12-11): o mínimo vale para o **rodízio inteiro**, não só para a bebida livre. A página não cota abaixo de 20 e diz isso no texto e no simulador ("O mínimo é de 20 convidados."). |
| Cobrança acima do mínimo | **Confirmado pelo Lucas** (PAMP-324 e PAMP-313, 2026-12-11): R$ 300,00 para 20 convidados, e R$ 8,00 por convidado acima de 20 (soma, não piso). Com 38 convidados, R$ 444,00; com 40, R$ 460,00; com 120, R$ 1.100,00. A página implementa essa conta. |
| Deslocamento | **Confirmado pelo Lucas** (PAMP-324, 2026-12-11): o valor do acréscimo é informado no WhatsApp, durante o atendimento. `/eventos` e `/planos` listam as regiões atendidas sem valor e avisam que pode haver acréscimo. Os valores ficam só em `PRECOS_ILHA.deslocamento` (`src/data/planos.ts`). |
| Composição dos pacotes | **Confirmado pelo Lucas** (PAMP-324, 2026-12-11): as descrições de `PACOTES_ILHA` podem ser publicadas como estão. Elas vieram do espelho de `mana-orcamentos`; unificar as duas fontes de dados fica para depois. |
| Descrições da equipe | A página mostra apenas função e preço (pizzaiolo, ajudante, garçom). Nenhuma descrição de responsabilidade foi publicada, porque não há fonte. |

## Perguntas abertas para o Lucas

1. Existe endereço da cozinha para exibir na página de contato?
2. Queremos um e-mail de contato além do WhatsApp (ex.: `contato@manarodizio.com.br`)?
3. As fotos dos 3 pizzas podem ser usadas publicamente? São fotos próprias ou de banco/stock?
4. Existe logo em SVG ou em alta resolução, e um favicon quadrado?
5. ~~Há mais fotos reais (da massa, do forno, de eventos) para a galeria?~~ **Respondida** (PAMP-336, 2026-12-18): vieram 23 fotos de massa, pizza e equipe, aprovadas na curadoria. O material não tem foto de evento.
6. O cardápio do site deve ser o mesmo do app, ou o site mostra uma versão enxuta e o app a completa?
7. O site deve exibir preços, ou só "consulte"? (Recomendação: exibir — transparência de preço converte nesse tipo de negócio local.)
8. O fluxo de um evento com a Ilha inclui o cliente enviar a lista de convidados pelo WhatsApp? A página `/eventos` não publica essa etapa até a confirmação.
9. ~~A bebida livre acima do mínimo é cobrada como piso ou como soma?~~ **Respondida** (Lucas, PAMP-324 e PAMP-313, 2026-12-11): soma. R$ 300,00 para 20 convidados e R$ 8,00 por convidado acima de 20.
10. O mínimo de 20 convidados vale também para o rodízio em casa (Premium e Livre)? Hoje a `/planos` não fala em mínimo, e o formulário de `/contato` aceita a partir de 1 convidado (`src/schemas/contato.ts`).
11. A Ilha de pizzas serve os sabores premium pelo mesmo R$ 35,00 por pizza? Hoje `/eventos` diz "Escolha os sabores no cardápio" e não afirma que os premium estão incluídos. Até a resposta, a página não promete isso.
12. Rostos nas fotos do próprio cliente: a linha "Estrutura de equipe, nomes, rostos" diz "não exibir", mas a galeria mostra a equipe (IMGL2686 e IMGL2694, que você pediu porque "tem o time inteiro") e a faixa da Home mostra a atendente. Pode exibir rostos de equipe e de atendentes? Nomes e estrutura da equipe continuam fora?

## Como usar este documento

- **Antes de escrever uma seção**, confira se o dado está aqui ou em `src/data/`.
- **Se não estiver**, o texto vira uma pergunta para o Lucas — não uma invenção.
- Qualquer novo fato confirmado entra aqui, com a fonte, e depois em `src/data/`.
