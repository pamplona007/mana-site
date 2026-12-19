import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import EventosPage from '@/app/eventos/page'
import PlanosPage, { metadata } from '@/app/planos/page'
import sitemap from '@/app/sitemap'
import { saboresPorCategoria, SABORES } from '@/data/cardapio'
import { EMPRESA, LINK_WHATSAPP, REGIOES_ATENDIDAS } from '@/data/empresa'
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
import { formatBRL, formatPercent, precoAvista } from '@/utils/money'

function cardDoPlano(nome: string) {
  const card = screen.getByRole('heading', { level: 3, name: nome }).closest('article')
  expect(card).not.toBeNull()
  return card as HTMLElement
}

function secao(id: string) {
  const elemento = document.getElementById(id)
  expect(elemento).not.toBeNull()
  return elemento as HTMLElement
}

/** Redação da bebida livre na Ilha: soma, não piso (PAMP-324, 2026-12-11). */
const FRASE_BEBIDA_LIVRE = 'R$ 300,00 para 20 convidados e R$ 8,00 por convidado a mais'

describe('página de planos', () => {
  it('abre com um h1 que responde "quanto custa"', () => {
    render(<PlanosPage />)

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/quanto custa/i)
  })

  it('mostra os quatro planos, na ordem dos dados', () => {
    render(<PlanosPage />)

    const cards = within(secao('planos-lista')).getAllByRole('article')
    expect(cards).toHaveLength(4)
    expect(cards.map((card) => within(card).getByRole('heading', { level: 3 }).textContent)).toEqual(
      PLANOS.map((plano) => plano.nome),
    )
  })

  it.each([
    ['Rodízio Premium', 'premium', '117,60', '99,96'],
    ['Rodízio Livre com bebida', 'livreBebida', '66,00', '56,10'],
    ['Rodízio Livre sem bebida', 'livreSemBebida', '58,80', '49,98'],
    ['Pizzas por unidade', 'unidade', '78,50', '66,72'],
  ] as const)('%s: preço parcelado e à vista (−15%%) corretos', (nome, id, parcelado, avista) => {
    render(<PlanosPage />)
    const card = cardDoPlano(nome)

    expect(formatBRL(PRECOS_PLANOS[id].parcelado)).toBe(`R$ ${parcelado}`)
    expect(within(card).getByText(`R$ ${avista}`)).toBeInTheDocument()
    expect(within(card).getByText('à vista no Pix')).toBeInTheDocument()
    expect(within(card).getByText(`R$ ${parcelado}`)).toBeInTheDocument()
    expect(
      within(card).getByText(`ou ${PARCELAS}× de ${formatBRL(PRECOS_PLANOS[id].parcelado / PARCELAS)}`),
    ).toBeInTheDocument()
    expect(precoAvista(PRECOS_PLANOS[id].parcelado, DESCONTO_AVISTA)).toBe(Number(avista.replace(',', '.')))
  })

  it('indica a unidade do preço: "por pessoa" nos rodízios e "por pizza" no plano por unidade', () => {
    render(<PlanosPage />)

    for (const plano of PLANOS) {
      const card = cardDoPlano(plano.nome)
      const porPessoa = plano.id === 'unidade' ? 0 : 1
      const porPizza = plano.id === 'unidade' ? 1 : 0
      expect(within(card).queryAllByText('por pessoa')).toHaveLength(porPessoa)
      expect(within(card).queryAllByText('por pizza')).toHaveLength(porPizza)
    }
  })

  it('o Premium é o protagonista: selo, destaque e a lista "Por que Premium"', () => {
    render(<PlanosPage />)
    const premium = cardDoPlano('Rodízio Premium')

    expect(premium).toHaveAttribute('data-destaque', 'true')
    expect(within(premium).getByText('Recomendado')).toBeInTheDocument()
    expect(within(premium).getByRole('heading', { level: 4, name: 'Por que Premium' })).toBeInTheDocument()

    const premiumDados = PLANOS.find((plano) => plano.id === 'premium')
    for (const item of premiumDados?.porque ?? []) {
      expect(within(premium).getByText(item.titulo)).toBeInTheDocument()
    }
  })

  it('"Por que Premium" deriva as contagens do cardápio, sem número escrito à mão', () => {
    render(<PlanosPage />)
    const premium = cardDoPlano('Rodízio Premium')

    expect(premium).toHaveTextContent(`${saboresPorCategoria('premium').length} sabores premium`)
    expect(premium).toHaveTextContent(`${SABORES.length} sabores`)
  })

  it('"Por que Premium" cita os ingredientes pelo nome, sem adjetivo sem fonte', () => {
    render(<PlanosPage />)
    const premium = cardDoPlano('Rodízio Premium')

    expect(premium).toHaveTextContent('Búfala, burrata, Parma e Brie')
    expect(premium).not.toHaveTextContent(/origem especial/i)
  })

  it('os outros três cards não têm "Por que Premium" nem selo', () => {
    render(<PlanosPage />)

    for (const plano of PLANOS.filter((item) => item.id !== 'premium')) {
      const card = cardDoPlano(plano.nome)
      expect(card).toHaveAttribute('data-destaque', 'false')
      expect(within(card).queryByText('Por que Premium')).not.toBeInTheDocument()
      expect(within(card).queryByText('Recomendado')).not.toBeInTheDocument()
    }
  })

  it('só um card é destaque', () => {
    render(<PlanosPage />)

    const cards = within(secao('planos-lista')).getAllByRole('article')
    expect(cards.filter((card) => card.getAttribute('data-destaque') === 'true')).toHaveLength(1)
  })
})

describe('condições comerciais', () => {
  it('o deslocamento é só um aviso: incluso até 25 km e pode haver acréscimo, combinado no WhatsApp', () => {
    render(<PlanosPage />)
    const condicoes = secao('condicoes')

    expect(condicoes).toHaveTextContent(`${LIMITE_KM_DESLOCAMENTO} km`)
    expect(condicoes).toHaveTextContent(/deslocamento incluso/i)
    expect(condicoes).toHaveTextContent('Pode haver acréscimo de deslocamento, combinado no WhatsApp.')
  })

  it('lista as regiões atendidas pelo nome, sem valor de deslocamento', () => {
    render(<PlanosPage />)
    const condicoes = secao('condicoes')

    for (const regiao of REGIOES_ATENDIDAS) {
      expect(within(condicoes).getByText(regiao.nome)).toBeInTheDocument()
    }
    expect(condicoes).not.toHaveTextContent(formatBRL(PRECOS_ILHA.deslocamento.fortaleza))
    expect(condicoes).not.toHaveTextContent(formatBRL(PRECOS_ILHA.deslocamento.eusebio))
  })

  it('não publica nenhum valor de deslocamento na página, nem na FAQ', () => {
    render(<PlanosPage />)

    const pagina = document.body.textContent ?? ''
    expect(pagina).not.toContain(formatBRL(PRECOS_ILHA.deslocamento.fortaleza))
    expect(pagina).not.toContain(formatBRL(PRECOS_ILHA.deslocamento.eusebio))
    expect(pagina).not.toMatch(/cobrança à parte/i)
  })

  it('traz a regra de crianças: 0–4 anos não pagam, 5–9 pagam metade', () => {
    render(<PlanosPage />)
    const condicoes = secao('condicoes')

    expect(condicoes).toHaveTextContent(`0 a ${CRIANCAS.gratisAteAnos} anos`)
    expect(condicoes).toHaveTextContent(/não pagam/)
    expect(condicoes).toHaveTextContent(`${CRIANCAS.gratisAteAnos + 1} a ${CRIANCAS.metadeAteAnos} anos`)
    expect(condicoes).toHaveTextContent(/pagam metade/)
  })

  it('traz a validade de 48h e o sinal de 30%', () => {
    render(<PlanosPage />)
    const condicoes = secao('condicoes')

    expect(condicoes).toHaveTextContent(`${VALIDADE_HORAS} h`)
    expect(condicoes).toHaveTextContent(formatPercent(SINAL_RESERVA))
    expect(condicoes).toHaveTextContent(/sinal de reserva/i)
  })

  it('traz o desconto à vista e as parcelas', () => {
    render(<PlanosPage />)
    const condicoes = secao('condicoes')

    expect(condicoes).toHaveTextContent(formatPercent(DESCONTO_AVISTA))
    expect(condicoes).toHaveTextContent(`${PARCELAS}×`)
  })

  it('traz a bebida livre da Ilha como soma: R$ 300,00 para 20 convidados e R$ 8,00 a mais, sem "piso"', () => {
    render(<PlanosPage />)
    const condicoes = secao('condicoes')

    expect(condicoes).toHaveTextContent(formatBRL(PRECOS_ILHA.itens.bebidaLivrePorConvidado))
    expect(condicoes).toHaveTextContent(`${PRECOS_ILHA.itens.bebidaLivreMinimoConvidados} convidados`)
    expect(condicoes).toHaveTextContent(FRASE_BEBIDA_LIVRE)
    expect(condicoes).toHaveTextContent(/Ilha de pizzas/)
    expect(condicoes).not.toHaveTextContent(/piso/i)
  })

  it('a bebida livre tem a mesma redação em /planos e em /eventos', () => {
    const { unmount } = render(<PlanosPage />)
    expect(secao('condicoes')).toHaveTextContent(FRASE_BEBIDA_LIVRE)
    expect(secao('faq')).toHaveTextContent(FRASE_BEBIDA_LIVRE)
    unmount()

    render(<EventosPage />)
    expect(secao('faq')).toHaveTextContent(FRASE_BEBIDA_LIVRE)
  })

  it('cita o adicional de entrada como item à parte, sem prometer que está incluído', () => {
    render(<PlanosPage />)
    const condicoes = secao('condicoes')

    expect(condicoes).toHaveTextContent(`Adicional de entrada`)
    expect(condicoes).toHaveTextContent(formatBRL(PRECOS_ILHA.itens.entrada))
    expect(condicoes).toHaveTextContent(/à parte/)
    expect(condicoes).not.toHaveTextContent(/incluso no plano|incluído no plano|já incluso/i)
  })

  it('não publica valores sem fonte: cento de salgado e hora extra após 22h', () => {
    render(<PlanosPage />)

    const pagina = document.body.textContent ?? ''
    expect(pagina).not.toMatch(/cento/i)
    expect(pagina).not.toMatch(/22\s?h/i)
    expect(pagina).not.toMatch(/hora extra/i)
    expect(pagina).not.toContain(formatBRL(75))
  })
})

describe('FAQ', () => {
  it('tem de 5 a 6 perguntas, cada uma com resposta', () => {
    render(<PlanosPage />)
    const faq = secao('faq')

    const itens = faq.querySelectorAll('details')
    expect(itens.length).toBeGreaterThanOrEqual(5)
    expect(itens.length).toBeLessThanOrEqual(6)
    for (const item of itens) {
      expect(item.querySelector('summary')?.textContent?.trim().endsWith('?')).toBe(true)
      expect(item.textContent?.trim().length).toBeGreaterThan(40)
    }
  })

  it('responde o deslocamento com a redação de /contato e /eventos: incluso até 25 km, acréscimo no atendimento', () => {
    render(<PlanosPage />)
    const faq = secao('faq')

    expect(faq).toHaveTextContent(`incluso até ${LIMITE_KM_DESLOCAMENTO} km`)
    expect(faq).toHaveTextContent('Quando há acréscimo, o valor é informado no atendimento pelo WhatsApp.')
    expect(faq).not.toHaveTextContent(/cobrança à parte/i)
    expect(faq).not.toHaveTextContent(/atendemos até/i)
  })

  it('responde com os números da casa, derivados dos dados', () => {
    render(<PlanosPage />)
    const faq = secao('faq')

    expect(faq).toHaveTextContent(`${LIMITE_KM_DESLOCAMENTO} km`)
    expect(faq).toHaveTextContent(`${VALIDADE_HORAS} horas`)
    expect(faq).toHaveTextContent(formatPercent(SINAL_RESERVA))
    expect(faq).toHaveTextContent(formatPercent(DESCONTO_AVISTA))
    expect(faq).toHaveTextContent(formatBRL(PRECOS_ILHA.itens.bebidaLivrePorConvidado))
    expect(faq).toHaveTextContent(FRASE_BEBIDA_LIVRE)
    expect(faq).not.toHaveTextContent(/piso/i)
  })

  it('todos os itens começam fechados e abrem pelo summary (teclado nativo)', () => {
    render(<PlanosPage />)
    const faq = secao('faq')

    for (const item of faq.querySelectorAll('details')) {
      expect(item).not.toHaveAttribute('open')
      expect(item.querySelector('summary')).not.toBeNull()
    }
  })
})

describe('estrutura e conversão', () => {
  it('a ação primária é o WhatsApp, no topo e no fim', () => {
    render(<PlanosPage />)

    const primarias = screen.getAllByRole('link', { name: 'Orçar pelo WhatsApp' })
    expect(primarias.length).toBeGreaterThanOrEqual(2)
    for (const link of primarias) {
      expect(link).toHaveAttribute('href', LINK_WHATSAPP)
    }
  })

  it('a hierarquia de títulos não pula nível', () => {
    render(<PlanosPage />)

    const niveis = screen.getAllByRole('heading').map((titulo) => Number(titulo.tagName.slice(1)))
    expect(niveis[0]).toBe(1)
    niveis.reduce((anterior, atual) => {
      expect(atual - anterior).toBeLessThanOrEqual(1)
      return atual
    })
    expect(niveis.filter((nivel) => nivel === 1)).toHaveLength(1)
  })

  it('não repete id no DOM', () => {
    render(<PlanosPage />)

    const ids = Array.from(document.querySelectorAll('[id]')).map((elemento) => elemento.id)
    expect(new Set(ids).size).toBe(ids.length)
  })

  it('não inventa garantia, prazo de entrega nem número de clientes', () => {
    render(<PlanosPage />)

    const pagina = document.body.textContent ?? ''
    expect(pagina).not.toMatch(/garantia/i)
    expect(pagina).not.toMatch(/prazo de entrega/i)
    expect(pagina).not.toMatch(/clientes atendidos|anos de mercado/i)
  })

  it('tem metadados próprios, com canonical e preço vindo dos dados', () => {
    expect(metadata.title).toBeTruthy()
    expect(metadata.description).toBeTruthy()
    expect(metadata.description).not.toBe(EMPRESA.descricao)
    expect(metadata.alternates?.canonical).toBe('/planos')
    const menorPreco = Math.min(...Object.values(PRECOS_PLANOS).map((preco) => preco.parcelado))
    expect(String(metadata.description)).toContain(formatBRL(menorPreco))
  })

  it('entra no sitemap', () => {
    const urls = sitemap().map((rota) => rota.url)
    expect(urls.some((url) => url.endsWith('/planos'))).toBe(true)
  })
})
