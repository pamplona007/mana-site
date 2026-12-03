/**
 * Planos comerciais e condições de venda.
 * Espelha `PRECOS_PLANOS` / `PRECOS_ILHA` de `mana-orcamentos`
 * (`src/services/precos.ts`) e as regras de negócio de `docs/REGRAS-DE-NEGOCIO.md`.
 *
 * Regras aplicadas:
 * - preço de tabela é o valor parcelado; o valor à vista aplica 15% de desconto;
 * - o deslocamento é incluso até 25 km e cobrado uma vez por evento;
 * - infants de 0–4 anos não pagam; de 5–9 anos pagam metade;
 * - a validade do orçamento é de 48h.
 */

export const DESCONTO_AVISTA = 0.15
export const PARCELAS = 10
export const LIMITE_KM_DESLOCAMENTO = 25
export const VALIDADE_HORAS = 48

export type PrecoPlano = {
  parcelado: number
}

export const PRECOS_PLANOS = {
  premium: { parcelado: 117.6 },
  livreBebida: { parcelado: 66 },
  livreSemBebida: { parcelado: 58.8 },
  unidade: { parcelado: 78.5 },
} as const satisfies Record<string, PrecoPlano>

export type PlanoId = keyof typeof PRECOS_PLANOS

export type Plano = {
  id: PlanoId
  nome: string
  eyebrow: string
  descricao: string
  inclui: readonly string[]
  destaque?: boolean
  selo?: string
}

export const PLANOS: readonly Plano[] = [
  {
    id: 'premium',
    nome: 'Rodízio Premium',
    eyebrow: 'O protagonist',
    descricao:
      'Massa premium, recheios que pedem búfala, burrata e Parma — com bebida liberada à vontade.',
    inclui: [
      'Todos os sabores do cardápio, inclusive os premium',
      'Bebida liberada à vontade',
      'Sobremesa (banoffe, dueto, chocolate com avelã)',
    ],
    destaque: true,
    selo: 'Recomendado',
  },
  {
    id: 'livreBebida',
    nome: 'Rodízio Livre com bebida',
    eyebrow: 'Clássico',
    descricao: 'Rodízio de pizza com bebida liberada à vontade.',
    inclui: ['Todos os sabores salgados', 'Bebida liberada à vontade'],
  },
  {
    id: 'livreSemBebida',
    nome: 'Rodízio Livre sem bebida',
    eyebrow: 'Clássico',
    descricao: 'Rodízio de pizza com refrigerante e suco à parte, cobrados por consumo.',
    inclui: ['Todos os sabores salgados'],
  },
  {
    id: 'unidade',
    nome: 'Pizzas por unidade',
    eyebrow: 'Por pedido',
    descricao: 'Você escolhe as pizzas pelo sabor e paga apenas o que leva.',
    inclui: ['Escolha livre dos sabores', 'Cobrança por unidade'],
  },
] as const

export type PacoteIlha = {
  id: 'lanchinhos' | 'acaiEssencial' | 'acaiPremium'
  nome: string
  descricao: string
  preco: number
}

export const PACOTES_ILHA: readonly PacoteIlha[] = [
  {
    id: 'lanchinhos',
    nome: 'Lanchinhos Maná',
    descricao: 'Bandeja de salgados e lanches para abrir a festa com o pessoal no salão.',
    preco: 900,
  },
  {
    id: 'acaiEssencial',
    nome: 'Açaí Essencial',
    descricao: 'Açaí em copos ou potes para a mesa de doces.',
    preco: 600,
  },
  {
    id: 'acaiPremium',
    nome: 'Açaí Premium',
    descricao: 'Açaí com cobertura premium para a mesa de doces.',
    preco: 800,
  },
] as const

export const PRECOS_ILHA = {
  itens: {
    pizza: 35,
    bebidaLivrePorConvidado: 8,
    bebidaLivreMinimo: 300,
    bebidaLivreMinimoConvidados: 20,
    entrada: 350,
    barraca50: 650,
    barraca80: 900,
    barraca120: 1200,
    refrigerante: 17,
    suco: 20,
    pizzaiolo: 150,
    ajudante: 100,
    garcom: 150,
  },
  deslocamento: {
    fortaleza: 60,
    eusebio: 100,
  },
  pacotes: {
    lanchinhos: 900,
    acaiEssencial: 600,
    acaiPremium: 800,
  },
} as const
