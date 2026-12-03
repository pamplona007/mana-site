import { fireEvent, render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import CardapioPage, { metadata } from '@/app/cardapio/page'
import sitemap from '@/app/sitemap'
import {
  CATEGORIAS_SABOR,
  SABORES,
  saboresPorCategoria,
  type CategoriaSabor,
} from '@/data/cardapio'
import { EMPRESA } from '@/data/empresa'

function painelVisivel() {
  return screen.getByRole('tabpanel')
}

describe('página do cardápio', () => {
  it('abre com o título editorial e a contagem total derivada dos dados', () => {
    render(<CardapioPage />)

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      'O cardápio inteiro, sabor por sabor.',
    )
    expect(
      screen.getByText(
        `${SABORES.length} sabores em ${CATEGORIAS_SABOR.length} categorias, todos servidos sobre a mesma massa de longa maturação, fermentada à frio.`,
      ),
    ).toBeInTheDocument()
  })

  it('lista todos os sabores na categoria certa, sem ranking', () => {
    render(<CardapioPage />)

    const painel = painelVisivel()
    const itens = within(painel).getAllByRole('listitem')
    expect(itens).toHaveLength(SABORES.length)

    for (const categoria of CATEGORIAS_SABOR) {
      const titulo = within(painel).getByRole('heading', { level: 2, name: categoria.titulo })
      const bloco = titulo.closest('article')
      expect(bloco).not.toBeNull()
      if (!bloco) continue

      const sabores = saboresPorCategoria(categoria.id)
      expect(within(bloco).getByText(`${sabores.length} sabores`)).toBeInTheDocument()
      for (const sabor of sabores) {
        expect(within(bloco).getByText(sabor.nome)).toBeInTheDocument()
      }
    }
  })

  it('a contagem por categoria é sempre a derivada do catálogo', () => {
    render(<CardapioPage />)

    const soma = CATEGORIAS_SABOR.reduce(
      (total, categoria) => total + saboresPorCategoria(categoria.id).length,
      0,
    )

    expect(soma).toBe(SABORES.length)

    for (const categoria of CATEGORIAS_SABOR) {
      const aba = screen.getByRole('tab', { name: new RegExp(`^${categoria.titulo}`) })
      expect(aba).toHaveTextContent(String(saboresPorCategoria(categoria.id).length))
    }
  })

  it('começa em "Todas" e destaca a categoria Premium como assinatura da marca', () => {
    render(<CardapioPage />)

    const todas = screen.getByRole('tab', { name: /^Todas/ })
    expect(todas).toHaveAttribute('aria-selected', 'true')

    const painel = painelVisivel()
    const premium = within(painel).getByRole('heading', { level: 2, name: 'Premium' })
    expect(premium.closest('article')).toHaveAttribute('data-destaque', 'true')
    expect(within(painel).getByText('Assinatura da marca')).toBeInTheDocument()
    expect(within(painel).getByText(/búfala, burrata, Parma e melaço/)).toBeInTheDocument()
  })

  it('filtra a lista exibida ao trocar de categoria', () => {
    render(<CardapioPage />)

    fireEvent.click(screen.getByRole('tab', { name: /^Doces/ }))

    expect(screen.getByRole('tab', { name: /^Doces/ })).toHaveAttribute('aria-selected', 'true')
    expect(screen.getByRole('tab', { name: /^Todas/ })).toHaveAttribute('aria-selected', 'false')

    const painel = painelVisivel()
    for (const sabor of saboresPorCategoria('doce' as CategoriaSabor)) {
      expect(within(painel).getByText(sabor.nome)).toBeInTheDocument()
    }
    expect(within(painel).getAllByRole('listitem')).toHaveLength(
      saboresPorCategoria('doce' as CategoriaSabor).length,
    )
    expect(within(painel).queryByText('Calabresa')).not.toBeInTheDocument()
  })

  it('é navegável por teclado com setas, Home e End', () => {
    render(<CardapioPage />)

    const todas = screen.getByRole('tab', { name: /^Todas/ })
    todas.focus()

    fireEvent.keyDown(todas, { key: 'ArrowRight' })
    expect(screen.getByRole('tab', { name: /^Salgadas/ })).toHaveAttribute('aria-selected', 'true')

    fireEvent.keyDown(screen.getByRole('tab', { name: /^Salgadas/ }), { key: 'End' })
    expect(screen.getByRole('tab', { name: /^Premium/ })).toHaveAttribute('aria-selected', 'true')

    fireEvent.keyDown(screen.getByRole('tab', { name: /^Premium/ }), { key: 'Home' })
    expect(screen.getByRole('tab', { name: /^Todas/ })).toHaveAttribute('aria-selected', 'true')
  })

  it('não repete nenhum id no DOM dos painéis', () => {
    render(<CardapioPage />)

    const ids = Array.from(document.querySelectorAll('[id]')).map((elemento) => elemento.id)
    expect(new Set(ids).size).toBe(ids.length)
  })

  it('tem metadados próprios com título e descrição', () => {
    expect(metadata.title).toBeTruthy()
    expect(metadata.description).toBeTruthy()
    expect(metadata.description).not.toBe(EMPRESA.descricao)
    expect(metadata.alternates?.canonical).toBe('/cardapio')
  })

  it('entra no sitemap', () => {
    const urls = sitemap().map((rota) => rota.url)
    expect(urls.some((url) => url.endsWith('/cardapio'))).toBe(true)
  })
})
