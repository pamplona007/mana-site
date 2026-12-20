# PLANO DO SITE — mapa de rotas e estágios do epic

Epic 1 do projeto **Maná Site**: site institucional da Maná Pizzas & Eventos, **frontend apenas**. Sem backend, sem CMS, sem formulário que persista dados. O contato acontece por WhatsApp.

## Mapa de rotas

| Rota | Página | Conteúdo | Fonte dos dados |
|---|---|---|---|
| `/` | Home | Hero, promessa de valor, planos em destaque, chamada para o cardápio, CTA WhatsApp | `empresa.ts`, `planos.ts` |
| `/cardapio` | Cardápio | 35 sabores em 3 categorias (21 salgadas, 6 doces, 8 premium) | `cardapio.ts` |
| `/planos` | Planos | Os 4 planos de rodízio com preço à vista e parcelado, condições | `planos.ts` |
| `/eventos` | Eventos | A Ilha de pizzas, barraca, estrutura de equipe, deslocamento, área atendida | `planos.ts` (`PRECOS_ILHA`), `empresa.ts` |
| `/sobre` | Sobre | A marca, a fermentação a frio, o que a Maná é, fotos reais do preparo | `empresa.ts` + `docs/PESQUISA.md`; fotos de `galeria.ts` |
| `/galeria` | Galeria | As fotos reais disponíveis | `public/images/` |
| `/contato` | Contato | WhatsApp, Instagram, regiões atendidas, FAQ, formulário que monta a mensagem do WhatsApp | `empresa.ts` |

Cada rota entra em `src/app/sitemap.ts` **no mesmo PR que a cria**.

## Fluxo de conversão

Toda página termina em um caminho de contato. O funil é:

```
Google / Instagram / link no WhatsApp
        ↓
   Home (promessa + plano em destaque)
        ↓
  Cardápio  /  Planos  /  Eventos
        ↓
  Contato (formulário → mensagem pronta)
        ↓
  WhatsApp com nome, evento, data e convidados preenchidos
```

O formulário de `/contato` **não envia nada**: ele monta a mensagem e abre o WhatsApp com `wa.me`. Isso mantém o epic sem backend e preserva o canal real da Maná.

## Estágios do epic

| Estágio | Issue | Entrega |
|---|---|---|
| 1 | Fundação: design system, componentes base, deploy na Vercel, CI verde | Tokens já existem no bootstrap; este estágio fecha o **design system** (componentes `Button`, `Container`, `Section`, `Eyebrow`, `PriceTag`, `Card`), o header/footer responsivos com menu mobile, o `favicon` derivado da logo, o projeto Vercel conectado e o primeiro deploy de produção. |
| 2 | Home | Hero editorial, prova de valor (fermentação a frio, massa, serviço), os 4 planos em destaque, faixa de fotos, CTA WhatsApp. |
| 3 | Cardápio | Página `/cardapio` com as 3 categorias, contagem de sabores, sem imagens ficticias. |
| 4 | Planos e preços | Página `/planos` com os 4 planos, preço à vista (15% off) e parcelado (10x), condições, crianças, deslocamento, validade, sinal. |
| 5 | Eventos e Ilha | Página `/eventos`: barraca, pizzas por unidade, equipe, bebida livre, área atendida. |
| 6 | Sobre, galeria e contato | `/sobre`, `/galeria` e `/contato` (formulário → WhatsApp, FAQ, regiões). |
| 7 | SEO, performance e acessibilidade | Metadados por rota, OG image, `sitemap.xml` completo, `robots.txt`, Core Web Vitals, acessibilidade nas 7 rotas. |
| 8 | Portão final | Revisão do epic contra os critérios de aceite, validação no `main` e conferência do deploy (PAMP-323). |

**Regra de estágio:** um estágio só começa quando o anterior está fechado de verdade (mergeado, com deploy verde). O agente pai (Mika) promove.

## Critérios de aceite do epic

- [ ] As 7 rotas respondem 200 e estão no `sitemap.xml`
- [ ] Nenhum dado fora de `src/data/` / `docs/PESQUISA.md` (nenhum depoimento, número ou prêmio inventado)
- [ ] Uma ação primária por página, apontando para o WhatsApp
- [ ] `npm run lint`, `npm run typecheck`, `npm test`, `npm run test:e2e` e `npm run build` verdes no `main`
- [ ] Deploy de produção na Vercel com o domínio configurado
- [ ] Lighthouse: Performance >= 90, Accessibility >= 95, Best Practices >= 90, SEO >= 95
- [ ] Mobile-first verificado em 390px, 768px e 1440px
- [ ] Nenhum hex solto fora de `src/styles/tokens.scss`

## Fora do escopo do epic 1

- Backend, CMS, blog, área do cliente, login
- Formulário que grava dados (o de `/contato` só monta a mensagem do WhatsApp)
- Analytics, pixel de Meta, Google Tag Manager (podem entrar em epic 2)
- Domínio próprio `manarodizio.com.br` (plano); hoje o site público usa `https://mana-site-alpha.vercel.app`
