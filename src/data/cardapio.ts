/**
 * Cardápio da Maná Pizzas & Eventos.
 * Cópia do catálogo mantido em `mana-orcamentos` (`src/services/cardapio.ts`),
 * que é a origem operacional dos sabores exibidos no PDF de orçamento.
 * Ao mudar aqui, alinhar com aquele repositório.
 */

export type CategoriaSabor = 'salgada' | 'doce' | 'premium'

export type Sabor = {
  nome: string
  categoria: CategoriaSabor
}

export const SABORES: readonly Sabor[] = [
  { nome: 'Calabresa', categoria: 'salgada' },
  { nome: 'Marguerita', categoria: 'salgada' },
  { nome: 'Mussarela', categoria: 'salgada' },
  { nome: 'Dois queijos', categoria: 'salgada' },
  { nome: 'Três queijos', categoria: 'salgada' },
  { nome: 'Portuguesa', categoria: 'salgada' },
  { nome: 'Carne de sol', categoria: 'salgada' },
  { nome: 'Frango', categoria: 'salgada' },
  { nome: 'Frango c/ catupiry', categoria: 'salgada' },
  { nome: 'Frango c/ bacon', categoria: 'salgada' },
  { nome: 'Bacon c/ alho frito', categoria: 'salgada' },
  { nome: 'Bacon c/ alho poró', categoria: 'salgada' },
  { nome: 'Bacon c/ catupiry', categoria: 'salgada' },
  { nome: 'Lombinho canadense', categoria: 'salgada' },
  { nome: 'Lombo c/ catupiry', categoria: 'salgada' },
  { nome: 'Lombo c/ geleia de pimenta', categoria: 'salgada' },
  { nome: 'Carne seca c/ catupiry', categoria: 'salgada' },
  { nome: 'Pepperoni c/ catupiry', categoria: 'salgada' },
  { nome: 'Pepperoni', categoria: 'salgada' },
  { nome: 'Hot pepperoni', categoria: 'salgada' },
  { nome: 'Napolitana', categoria: 'salgada' },
  { nome: 'Chocolate c/ avelã', categoria: 'doce' },
  { nome: 'Chocolate c/ M&Ms', categoria: 'doce' },
  { nome: 'Banana c/ canela', categoria: 'doce' },
  { nome: 'Banana caramelizada', categoria: 'doce' },
  { nome: 'Banoffe', categoria: 'doce' },
  { nome: 'Dueto', categoria: 'doce' },
  { nome: 'Marguerita premium (búfala)', categoria: 'premium' },
  { nome: 'Pepperoni premium (búfala)', categoria: 'premium' },
  { nome: '4 queijos c/ melaço', categoria: 'premium' },
  { nome: 'Brie c/ geleia de pimenta', categoria: 'premium' },
  { nome: 'Mortadela italiana c/ burrata', categoria: 'premium' },
  { nome: 'Rúcula c/ Parma', categoria: 'premium' },
  { nome: 'Caprese c/ azeitonas pretas', categoria: 'premium' },
  { nome: 'Copa lombo c/ Brie', categoria: 'premium' },
] as const

export const CATEGORIAS_SABOR: readonly { id: CategoriaSabor; titulo: string; descricao: string }[] = [
  {
    id: 'salgada',
    titulo: 'Salgadas',
    descricao: 'A base do rodízio — massas de longa maturação, fermentadas à frio.',
  },
  {
    id: 'doce',
    titulo: 'Doces',
    descricao: 'Para fechar a noite com doçura de verdade.',
  },
  {
    id: 'premium',
    titulo: 'Premium',
    descricao: 'Ingredientes de origem especial, como búfala, burrata e Parma.',
  },
] as const

export function saboresPorCategoria(categoria: CategoriaSabor): readonly Sabor[] {
  return SABORES.filter((sabor) => sabor.categoria === categoria)
}
