import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import SobrePage, { metadata } from '@/app/sobre/page'
import sitemap from '@/app/sitemap'
import { SABORES } from '@/data/cardapio'
import { EMPRESA, LINK_WHATSAPP, REGIOES_ATENDIDAS } from '@/data/empresa'
import { fotoPorArquivo } from '@/data/galeria'

function secao(id: string) {
  const elemento = document.getElementById(id)
  expect(elemento).not.toBeNull()
  return elemento as HTMLElement
}

describe('página sobre', () => {
  it('abre com o título da marca e a tagline oficial', () => {
    render(<SobrePage />)

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      'Rodízio em casa, com massa de longa maturação.',
    )
    expect(screen.getByText(EMPRESA.tagline)).toBeInTheDocument()
  })

  it('explica a massa com os termos da marca: longa maturação e fermentação a frio', () => {
    const { container } = render(<SobrePage />)

    expect(container.textContent).toMatch(/longa maturação/)
    expect(container.textContent).toMatch(/fermentação a frio/)
  })

  it('a seção sobre a massa fala só da massa, sem links de navegação', () => {
    render(<SobrePage />)

    const massa = document.getElementById('massa')
    expect(massa).not.toBeNull()
    if (!massa) return
    expect(within(massa).queryAllByRole('link')).toHaveLength(0)
    expect(massa.textContent).not.toMatch(/cardápio|planos/i)
  })

  it('cita a contagem de sabores vinda dos dados, não um número escrito à mão', () => {
    const { container } = render(<SobrePage />)

    expect(container.textContent).toContain(`${SABORES.length} sabores`)
  })

  it('cita as regiões atendidas sem valores de deslocamento', () => {
    const { container } = render(<SobrePage />)

    expect(container.textContent).toContain(REGIOES_ATENDIDAS.map((regiao) => regiao.nome).join(', '))
    expect(container.textContent).not.toMatch(/R\$/)
  })

  it('não afirma o que não está nos dados: sem fundação, prêmios, depoimentos ou clientes', () => {
    const { container } = render(<SobrePage />)

    expect(container.textContent).not.toMatch(
      /fundad|anos de (tradi|mercado|hist|experi)|prêmio|pizzaiolos|depoimento|clientes atendidos|melhores da cidade|experiência única|sabor incomparável|48 ?horas|22h|cento extra/i,
    )
  })

  it('mostra duas fotos reais do preparo, com o alt e a legenda da galeria', () => {
    render(<SobrePage />)

    const preparo = secao('preparo')
    const fotos = [
      fotoPorArquivo('/images/pizza-artesao.jpg'),
      fotoPorArquivo('/images/preparo-maos-molho-carne.jpg'),
    ]

    expect(within(preparo).getAllByRole('img')).toHaveLength(fotos.length)
    for (const foto of fotos) {
      expect(within(preparo).getByRole('img', { name: foto.alt })).toBeInTheDocument()
      expect(within(preparo).getByText(foto.legenda)).toBeInTheDocument()
    }
  })

  it('as únicas imagens da página são do preparo, sem foto de equipe ou atendente até a pergunta 12 de PESQUISA.md', () => {
    const { container } = render(<SobrePage />)

    const fontes = Array.from(container.querySelectorAll('img')).map((imagem) =>
      decodeURIComponent(imagem.getAttribute('src') ?? ''),
    )
    expect(fontes).toHaveLength(2)
    for (const fonte of fontes) {
      expect(fonte).not.toMatch(/equipe|atendente/)
    }
  })

  it('a seção do preparo só mostra as fotos, sem link nem botão', () => {
    render(<SobrePage />)

    const preparo = secao('preparo')
    expect(within(preparo).queryAllByRole('link')).toHaveLength(0)
    expect(within(preparo).queryAllByRole('button')).toHaveLength(0)
  })

  it('termina com um único CTA primário para o WhatsApp', () => {
    render(<SobrePage />)

    const ctas = screen.getAllByRole('link', { name: 'Orçar pelo WhatsApp' })
    expect(ctas).toHaveLength(1)
    expect(ctas[0]).toHaveAttribute('href', LINK_WHATSAPP)
  })

  it('publica metadados próprios com canonical e entra no sitemap', () => {
    expect(metadata.title).toBeTruthy()
    expect(metadata.description).toBeTruthy()
    expect(metadata.alternates?.canonical).toBe('/sobre')

    const rotas = sitemap().map((rota) => rota.url)
    expect(rotas.some((url) => url.endsWith('/sobre'))).toBe(true)
  })
})
