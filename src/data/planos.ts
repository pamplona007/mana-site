/**
 * Planos comerciais e condições de venda.
 * Espelha `PRECOS_PLANOS` / `PRECOS_ILHA` de `mana-orcamentos`
 * (`src/services/precos.ts`) e as regras de negócio de `docs/REGRAS-DE-NEGOCIO.md`.
 *
 * Regras aplicadas:
 * - preço de tabela é o valor parcelado; o valor à vista aplica 15% de desconto;
 * - o deslocamento é incluso até 25 km e cobrado uma vez por evento;
 * - crianças de 0–4 anos não pagam; de 5–9 anos pagam metade;
 * - a validade do orçamento é de 48h;
 * - o sinal de reserva é de 30% do total.
 */

import { SABORES, saboresPorCategoria } from './cardapio'

export const DESCONTO_AVISTA = 0.15
export const PARCELAS = 10
export const LIMITE_KM_DESLOCAMENTO = 25
export const VALIDADE_HORAS = 48

/** Sinal de reserva, em fração do total. Fonte: `docs/PESQUISA.md` (Fatos confirmados). */
export const SINAL_RESERVA = 0.3

/**
 * Regra de crianças no rodízio. Fonte: `docs/PESQUISA.md` (multiplicador de crianças).
 * 0 a `gratisAteAnos`: não pagam; de `gratisAteAnos + 1` a `metadeAteAnos`: pagam metade.
 */
export const CRIANCAS = {
  gratisAteAnos: 4,
  metadeAteAnos: 9,
} as const

/** Unidade do preço de tabela dos rodízios. Fonte: `PRODUCT.md` (preços de tabela, por pessoa). */
const POR_PESSOA = 'por pessoa'

const TOTAL_PREMIUM = saboresPorCategoria('premium').length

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

export type PorqueItem = {
  titulo: string
  texto: string
}

export type Plano = {
  id: PlanoId
  nome: string
  eyebrow: string
  descricao: string
  inclui: readonly string[]
  /** Unidade do preço de tabela; ausente quando a fonte não a confirma. */
  unidadePreco?: string
  destaque?: boolean
  selo?: string
  /** Razões para escolher o plano de destaque, usadas na versão detalhada. */
  porque?: readonly PorqueItem[]
}

export const PLANOS: readonly Plano[] = [
  {
    id: 'premium',
    nome: 'Rodízio Premium',
    eyebrow: 'O protagonista',
    descricao:
      'Massa premium, recheios que pedem búfala, burrata e Parma — com bebida liberada à vontade.',
    inclui: [
      'Todos os sabores do cardápio, inclusive os premium',
      'Bebida liberada à vontade',
      'Sobremesa (banoffe, dueto, chocolate com avelã)',
    ],
    unidadePreco: POR_PESSOA,
    destaque: true,
    selo: 'Recomendado',
    porque: [
      {
        titulo: `${TOTAL_PREMIUM} sabores premium`,
        texto: 'Búfala, burrata, Parma e Brie, sobre a mesma massa de longa maturação.',
      },
      {
        titulo: `O cardápio inteiro: ${SABORES.length} sabores`,
        texto: 'Salgadas, doces e premium, todos no mesmo plano.',
      },
      {
        titulo: 'Bebida liberada à vontade',
        texto: 'Faz parte do plano: sem cobrança por consumo.',
      },
      {
        titulo: 'Sobremesa para fechar',
        texto: 'Banoffe, dueto e chocolate com avelã.',
      },
    ],
  },
  {
    id: 'livreBebida',
    nome: 'Rodízio Livre com bebida',
    eyebrow: 'Clássico',
    descricao: 'Rodízio de pizza com bebida liberada à vontade.',
    inclui: ['Todos os sabores salgados', 'Bebida liberada à vontade'],
    unidadePreco: POR_PESSOA,
  },
  {
    id: 'livreSemBebida',
    nome: 'Rodízio Livre sem bebida',
    eyebrow: 'Clássico',
    descricao: 'Rodízio de pizza com refrigerante e suco à parte, cobrados por consumo.',
    inclui: ['Todos os sabores salgados'],
    unidadePreco: POR_PESSOA,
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

/** Barracas da Ilha: capacidade de convidados e valor da estrutura montada no local. */
export const BARRACAS_ILHA = [
  { convidados: 50, preco: PRECOS_ILHA.itens.barraca50 },
  { convidados: 80, preco: PRECOS_ILHA.itens.barraca80 },
  { convidados: 120, preco: PRECOS_ILHA.itens.barraca120 },
] as const

export type FuncaoEquipe = {
  id: 'pizzaiolo' | 'ajudante' | 'garcom'
  funcao: string
  preco: number
}

/** Equipe opcional da Ilha, cobrada por função. */
export const EQUIPE_ILHA: readonly FuncaoEquipe[] = [
  {
    id: 'pizzaiolo',
    funcao: 'Pizzaiolo',
    preco: PRECOS_ILHA.itens.pizzaiolo,
  },
  {
    id: 'ajudante',
    funcao: 'Ajudante',
    preco: PRECOS_ILHA.itens.ajudante,
  },
  {
    id: 'garcom',
    funcao: 'Garçom',
    preco: PRECOS_ILHA.itens.garcom,
  },
] as const

/** Regra da bebida livre na Ilha. Fonte: `docs/PESQUISA.md` (Fatos confirmados). */
export const BEBIDA_LIVRE = {
  porConvidado: PRECOS_ILHA.itens.bebidaLivrePorConvidado,
  minimoConvidados: PRECOS_ILHA.itens.bebidaLivreMinimoConvidados,
  piso: PRECOS_ILHA.itens.bebidaLivreMinimo,
} as const

/**
 * Maior número de convidados em que o piso ainda é o valor cobrado.
 * Derivado da tabela: 37 convidados × R$ 8,00 = R$ 296,00, abaixo do piso.
 */
export const CONVIDADOS_ATE_PISO = Math.ceil(BEBIDA_LIVRE.piso / BEBIDA_LIVRE.porConvidado) - 1

/**
 * Total da bebida livre de um evento.
 *
 * `BEBIDA_LIVRE.minimoConvidados` é o mínimo para contratar: abaixo dele a
 * página não cota valor nenhum e devolve `null`. A partir do mínimo, o total é
 * o maior valor entre a conta por convidado e o piso por evento — por isso o
 * piso domina até `CONVIDADOS_ATE_PISO` convidados.
 *
 * A leitura do mínimo está registrada em `docs/PESQUISA.md` e em PAMP-324.
 */
export function totalBebidaLivre(convidados: number): number | null {
  if (!Number.isFinite(convidados) || convidados < BEBIDA_LIVRE.minimoConvidados) {
    return null
  }
  const quantidade = Math.floor(convidados)
  return Math.max(quantidade * BEBIDA_LIVRE.porConvidado, BEBIDA_LIVRE.piso)
}

/** Plano pelo id; um id ausente é erro de dados, não de tela. */
export function planoPorId(id: PlanoId): Plano {
  const plano = PLANOS.find((item) => item.id === id)
  if (!plano) throw new Error(`Plano desconhecido: ${id}`)
  return plano
}
