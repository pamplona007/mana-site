import { describe, expect, it } from 'vitest'
import { EMPRESA, LINK_WHATSAPP, REGIOES_ATENDIDAS } from '@/data/empresa'
import { CATEGORIAS_SABOR, SABORES, saboresPorCategoria } from '@/data/cardapio'
import {
  CRIANCAS,
  DESCONTO_AVISTA,
  LIMITE_KM_DESLOCAMENTO,
  PARCELAS,
  PLANOS,
  PRECOS_ILHA,
  PRECOS_PLANOS,
  SINAL_RESERVA,
  VALIDADE_HORAS,
} from '@/data/planos'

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

  it('as regiões atendidas repetem o deslocamento da tabela de preços', () => {
    const [fortaleza, eusebio] = REGIOES_ATENDIDAS
    expect(fortaleza?.deslocamento).toBe(PRECOS_ILHA.deslocamento.fortaleza)
    expect(eusebio?.deslocamento).toBe(PRECOS_ILHA.deslocamento.eusebio)
  })

  it('mantém as condições de reserva confirmadas em docs/PESQUISA.md', () => {
    expect(LIMITE_KM_DESLOCAMENTO).toBe(25)
    expect(VALIDADE_HORAS).toBe(48)
    expect(SINAL_RESERVA).toBe(0.3)
  })

  it('mantém a regra de crianças: 0–4 anos não pagam, 5–9 anos pagam metade', () => {
    expect(CRIANCAS.gratisAteAnos).toBe(4)
    expect(CRIANCAS.metadeAteAnos).toBe(9)
  })

  it('mantém a bebida livre da Ilha: por convidado, mínimo de convidados e piso', () => {
    expect(PRECOS_ILHA.itens.bebidaLivrePorConvidado).toBe(8)
    expect(PRECOS_ILHA.itens.bebidaLivreMinimoConvidados).toBe(20)
    expect(PRECOS_ILHA.itens.bebidaLivreMinimo).toBe(300)
  })

  it('o Premium traz a lista "Por que Premium" e os demais planos não', () => {
    const premium = PLANOS.find((plano) => plano.id === 'premium')
    expect(premium?.porque?.length).toBeGreaterThanOrEqual(3)
    for (const plano of PLANOS.filter((item) => item.id !== 'premium')) {
      expect(plano.porque).toBeUndefined()
    }
  })

  it('os rótulos dos planos estão escritos por extenso', () => {
    for (const plano of PLANOS) {
      expect(plano.eyebrow).not.toMatch(/protagonist$/)
    }
  })

  it('só os rodízios têm preço "por pessoa"; pizzas por unidade não declaram unidade', () => {
    for (const plano of PLANOS) {
      if (plano.id === 'unidade') {
        expect(plano.unidadePreco).toBeUndefined()
      } else {
        expect(plano.unidadePreco).toBe('por pessoa')
      }
    }
  })
})
