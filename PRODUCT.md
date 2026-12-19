# Product

## Platform

web (site institucional, frontend apenas no epic atual)

## Stack

Next.js 16 (App Router) + React 19 + TypeScript strict, SCSS Modules (sem Tailwind), `@tabler/icons-react`. Deploy Vercel, repositório GitHub. Vitest + Testing Library para unidade/componente, Playwright para E2E. Sem backend, sem CMS — o conteúdo é versionado no repositório, em `src/data/`.

## Users

**Primary:** pessoas que procuram rodízio de pizza em casa ou serviço de pizza para evento, na região de Fortaleza/CE. Chegam pelo Google, pelo Instagram (`@manarodizio`) ou por link compartilhado no WhatsApp.

**Secondary:** clientes que já conhecem a marca e voltam para consultar cardápio e preços antes de chamar no WhatsApp.

Não são designers nem programadores. Chegam pelo celular, à noite, decidindo rápido se chamam ou não.

## Product Purpose

Ser a vitrine pública da Maná: mostrar cardápio, planos e condições com clareza suficiente para a pessoa decidir, e entregar o lead no WhatsApp com o contexto já preenchido — nome, evento, data, quantidade de convidados.

Sucesso = a pessoa entende em menos de um minuto o que a Maná oferece, quanto custa e como pedir; o pedido chega no WhatsApp com os dados do evento já preenchidos.

## Operating Context

- Um orçamento = um cliente, um evento, uma data, uma quantidade de convidados
- O canal de fechamento é o **WhatsApp** — o site não vende sozinho, ele prepara a conversa
- O orçamento é gerado no app interno (`mana-orcamentos`) e enviado como PDF; o site **não** reproduz o PDF
- Deslocamento incluso até 25 km; regiões com cobrança à parte: Fortaleza/Messejana e Eusébio/Caucaia
- Validade do orçamento: 48h; sinal de reserva de 30% do total
- Bebida livre na Ilha: R$ 300,00 para 20 convidados e R$ 8,00 por convidado acima de 20; o mínimo de 20 convidados vale para o evento inteiro

## Capabilities and Constraints

**Confirmado:**
- 4 planos de rodízio: Premium com bebida, Livre com bebida, Livre sem bebida, Pizzas por unidade
- Preços de tabela: 117,60 / 66,00 / 58,80 por pessoa e 78,50 por pizza (parcelado em 10x); à vista, 15% menos (fração de centavo para baixo)
- Cardápio com 35 sabores: 21 salgados, 6 doces, 8 premium
- "Ilha de pizzas" — serviço de pizzas por unidade com estrutura de barraca para eventos (R$ 35/pizza)
- Adicional de entrada R$ 350; cento extra de salgado R$ 75
- Deslocamento: R$ 60 (Fortaleza/Messejana), R$ 100 (Eusébio/Caucaia)
- Crianças de 0–4 anos não pagam; de 5–9 anos pagam metade
- WhatsApp `(85) 99280-3884`, Instagram `@manarodizio`
- Domínio público em uso: `https://mana-site-alpha.vercel.app` (decisão do Lucas em PAMP-324); `manarodizio.com.br` segue como plano
- Cidade: Fortaleza, CE

**Deliberately undecided:**
- Endereço completo, CNPJ e e-mail de contato — não informados até hoje
- Galeria de fotos: hoje há 26 fotos reais de massa, pizza e equipe (curadoria PAMP-336); a marca não forneceu fotos oficiais dos eventos

## Brand Commitments

- Nome: **Maná Pizzas & Eventos** (preservado); assinatura nos materiais: "Rodízio em casa"
- Tagline: "Pizzas de longa maturação — fermentação à frio" (preservar)
- WhatsApp é o canal de conversão final
- Vibe: "trattoria editorial" — pasta italiana moderna encontra revista de gastronomia; escuro, quente, gera fome
- Conforme o Lucas: "premium, com pizzas gerando fome, cores quentes, escuras, com cores vivas para destaque"

## Evidence on Hand

- App de orçamentos `mana-orcamentos` (Vercel, GitHub `pamplona007/mana-orcamentos`): é a origem operacional de cardápio, preços, regras e da identidade visual (paleta, Fraunces + Inter, logo)
- Logo `logo-mana.png` e 26 fotos reais em `public/images/` (3 originais e 23 aprovadas na curadoria)
- Nenhuma foto oficial de evento, nenhum depoimento, nenhum número de clientes atendidos

**Futuro trabalho NÃO pode fabricar:** depoimentos, número de clientes atendidos, ranking de sabores, tempo de mercado, prêmios, endereço, CNPJ. Tratar como ausência e não inventar — usar o campo "em breve" ou omitir.

## Product Principles

1. **O site converte para o WhatsApp.** Cada página termina em um caminho de contato claro.
2. **Nada de dado inventado.** Se não está em `src/data/` nem em `docs/PESQUISA.md`, não aparece.
3. **Escuro porque o produto acontece à noite.** A paleta escura é justificada pelo uso (evento à noite), não por moda.
4. **Mobile-first.** A maior parte do tráfego chega do celular e do Instagram.
5. **Editorial, não template.** A referência não é "landing page de restaurante", é revista de gastronomia.

## Accessibility & Inclusion

- WCAG AA mínimo (contraste, foco visível, alvos de toque adequados, navegação por teclado)
- pt-BR único idioma
- `prefers-reduced-motion` respeitado globalmente
- Imagens com `alt` meaningful; logo decorativo com `alt=""`
