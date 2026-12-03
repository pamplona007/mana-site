const BRL = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
})

/**
 * Formata um valor em reais no padrão brasileiro: `R$ 117,60`.
 * O `Intl` usa espaço não separável entre símbolo e número; normalizamos
 * para um espaço comum para o texto renderizado ser previsível em testes.
 */
export function formatBRL(valor: number): string {
  return BRL.format(valor).replace(/\u00a0/g, ' ')
}
