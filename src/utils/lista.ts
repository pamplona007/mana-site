const CONJUNCAO = new Intl.ListFormat('pt-BR', { style: 'long', type: 'conjunction' })

/**
 * Junta itens em português: `a`, `a e b`, `a, b e c`.
 * O `join(' e ')` simples quebra com três ou mais itens.
 */
export function juntarLista(itens: readonly string[]): string {
  return CONJUNCAO.format(itens)
}
