import { describe, expect, it } from 'vitest'
import { formatBRL, formatBRLNaoQuebra, formatPercent, precoAvista } from '@/utils/money'

describe('formatBRL', () => {
  it('formata valores em reais no padrão brasileiro', () => {
    expect(formatBRL(117.6)).toBe('R$ 117,60')
    expect(formatBRL(58.8)).toBe('R$ 58,80')
    expect(formatBRL(1200)).toBe('R$ 1.200,00')
  })

  it('usa espaço comum (não NBSP) entre o símbolo e o número', () => {
    expect(formatBRL(66)).not.toMatch(/ /)
    expect(formatBRL(66)).toBe('R$ 66,00')
  })

  it('sempre mostra duas casas decimais', () => {
    expect(formatBRL(8)).toBe('R$ 8,00')
    expect(formatBRL(11.76)).toBe('R$ 11,76')
  })
})

describe('formatBRLNaoQuebra', () => {
  it('mantém o mesmo texto, com espaço que não quebra a linha entre o símbolo e o número', () => {
    expect(formatBRLNaoQuebra(300)).toBe('R$\u00a0300,00')
    expect(formatBRLNaoQuebra(300).replace(/\u00a0/g, ' ')).toBe(formatBRL(300))
  })
})

describe('formatPercent', () => {
  it('formata uma fração como percentual inteiro em pt-BR', () => {
    expect(formatPercent(0.15)).toBe('15%')
    expect(formatPercent(0.3)).toBe('30%')
  })
})

describe('precoAvista', () => {
  it('aplica o desconto sobre o valor parcelado dos quatro planos', () => {
    expect(precoAvista(117.6, 0.15)).toBe(99.96)
    expect(precoAvista(66, 0.15)).toBe(56.1)
    expect(precoAvista(58.8, 0.15)).toBe(49.98)
  })

  it('arredonda o meio-centavo para baixo (78,50 − 15% = 66,725 → 66,72), decisão do Lucas em PAMP-324', () => {
    expect(precoAvista(78.5, 0.15)).toBe(66.72)
    expect(formatBRL(precoAvista(78.5, 0.15))).toBe('R$ 66,72')
  })

  it('devolve o valor cheio sem desconto', () => {
    expect(precoAvista(117.6, 0)).toBe(117.6)
  })

  it('nunca devolve ponto flutuante sujo', () => {
    for (const parcelado of [117.6, 66, 58.8, 78.5]) {
      const avista = precoAvista(parcelado, 0.15)
      expect(Math.round(avista * 100)).toBeCloseTo(avista * 100, 6)
    }
  })
})
