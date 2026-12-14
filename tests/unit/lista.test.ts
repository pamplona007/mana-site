import { describe, expect, it } from 'vitest'
import { juntarLista } from '@/utils/lista'

describe('juntarLista', () => {
  it('devolve texto vazio para uma lista vazia', () => {
    expect(juntarLista([])).toBe('')
  })

  it('devolve o próprio item quando há só um', () => {
    expect(juntarLista(['Fortaleza'])).toBe('Fortaleza')
  })

  it('une dois itens com "e"', () => {
    expect(juntarLista(['Fortaleza', 'Eusébio'])).toBe('Fortaleza e Eusébio')
  })

  it('separa três ou mais itens com vírgula e usa "e" antes do último', () => {
    expect(juntarLista(['pizzaiolo', 'ajudante', 'garçom'])).toBe('pizzaiolo, ajudante e garçom')
  })
})
