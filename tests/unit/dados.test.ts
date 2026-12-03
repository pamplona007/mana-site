import { describe, expect, it } from 'vitest'
import { EMPRESA, LINK_WHATSAPP, REGIOES_ATENDIDAS } from '@/data/empresa'
import { CATEGORIAS_SABOR, SABORES, saboresPorCategoria } from '@/data/cardapio'
import { DESCONTO_AVISTA, PARCELAS, PLANOS, PRECOS_ILHA, PRECOS_PLANOS } from '@/data/planos'

describe('dados da empresa', () => {
  it('mantém o nome comercial registrado', () => {
    expect(EMPRESA.nome).toBe('Maná Pizzas & Eventos')
  })

  it('não inventa e-mail nem CNPJ', () => {
    expect(EMPRESA.email).toBe('')
    expect(EMPRESA.cnpj).toBe('')
  })

  it('monta o link de WhatsApp com o número da empresa', () => {
    expect(LINK_WHATSAPP).toContain('5585992803884')
    expect(LINK_WHATSAPP.startsWith('https://wa.me/')).toBe(true)
  })

  it('lista regiões atendidas com deslocamento', () => {
    expect(REGIOES_ATENDIDAS.length).toBeGreaterThan(0)
    for (const regiao of REGIOES_ATENDIDAS) {
      expect(regiao.deslocamento).toBeGreaterThan(0)
    }
  })
})

describe('cardápio', () => {
  it('tem sabores em todas as categorias', () => {
    for (const categoria of CATEGORIAS_SABOR) {
      expect(saboresPorCategoria(categoria.id).length).toBeGreaterThan(0)
    }
  })

  it('não repete sabor', () => {
    const nomes = SABORES.map((sabor) => sabor.nome)
    expect(new Set(nomes).size).toBe(nomes.length)
  })
})

describe('planos', () => {
  it('mantém os quatro planos comerciais com preço de tabela', () => {
    expect(Object.keys(PRECOS_PLANOS)).toHaveLength(4)
    for (const plano of PLANOS) {
      expect(PRECOS_PLANOS[plano.id].parcelado).toBeGreaterThan(0)
    }
  })

  it('destaque é único e pertence ao Premium', () => {
    const destacados = PLANOS.filter((plano) => plano.destaque)
    expect(destacados).toHaveLength(1)
    expect(destacados[0]?.id).toBe('premium')
  })

  it('mantém as condições comerciais globais', () => {
    expect(DESCONTO_AVISTA).toBe(0.15)
    expect(PARCELAS).toBe(10)
  })

  it('mantém o deslocamento por região', () => {
    expect(PRECOS_ILHA.deslocamento.fortaleza).toBe(60)
    expect(PRECOS_ILHA.deslocamento.eusebio).toBe(100)
  })
})
