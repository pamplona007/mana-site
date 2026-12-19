const BRL = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
})

const PERCENTUAL = new Intl.NumberFormat('pt-BR', {
  style: 'percent',
  maximumFractionDigits: 0,
})

/**
 * Formata um valor em reais no padrão brasileiro: `R$ 117,60`.
 * O `Intl` usa espaço não separável entre símbolo e número; normalizamos
 * para um espaço comum para o texto renderizado ser previsível em testes.
 */
export function formatBRL(valor: number): string {
  return BRL.format(valor).replace(/\u00a0/g, ' ')
}

/**
 * Mesmo valor de `formatBRL`, com espaço que não separa: dentro de um parágrafo
 * o texto nunca quebra entre `R$` e o número. Para texto corrido; em números
 * de destaque e em testes use `formatBRL`.
 */
export function formatBRLNaoQuebra(valor: number): string {
  return formatBRL(valor).replace(' ', '\u00a0')
}

/** Formata uma fração como percentual inteiro: `0.15` → `15%`. */
export function formatPercent(fracao: number): string {
  return PERCENTUAL.format(fracao).replace(/\u00a0/g, ' ')
}

/**
 * Valor à vista a partir do preço parcelado (de tabela) e do desconto.
 * A conta é feita em centavos inteiros para não herdar ponto flutuante,
 * e a fração de centavo arredonda para baixo, como decidido pelo Lucas em
 * PAMP-324 (2026-12-11): 78,50 − 15% = 66,725 → R$ 66,72.
 */
export function precoAvista(parcelado: number, desconto: number): number {
  const centavos = Math.round(parcelado * 100)
  const percentual = Math.round(desconto * 100)
  return Math.floor((centavos * (100 - percentual)) / 100) / 100
}
