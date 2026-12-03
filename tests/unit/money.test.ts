import { describe, expect, it } from 'vitest'
import { formatBRL } from '@/utils/money'

describe('formatBRL', () => {
  it('formata valores em reais no padrão brasileiro', () => {
    expect(formatBRL(117.6)).toBe('R$ 117,60')
    expect(formatBRL(58.8)).toBe('R$ 58,80')
    expect(formatBRL(1200)).toBe('R$ 1.200,00')
  })
})
