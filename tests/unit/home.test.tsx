import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import HomePage, { metadata } from '@/app/page'
import { FOTOS_GALERIA, fotoPorArquivo } from '@/data/galeria'
import { EMPRESA } from '@/data/empresa'
import { DESCONTO_AVISTA, PARCELAS, PLANOS, PRECOS_PLANOS } from '@/data/planos'
import { formatBRL } from '@/utils/money'
import { FOTOS_APROVADAS } from './fotos-curadas-lista'

describe('home', () => {
  it('abre com o hero editorial da marca', () => {
    render(<HomePage />)

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(EMPRESA.tagline)
    expect(screen.getByText(EMPRESA.assinatura)).toBeInTheDocument()
  })

  it('tem a ação primária para o WhatsApp e a secundária para o cardápio', () => {
    render(<HomePage />)

    const primarias = screen.getAllByRole('link', { name: 'Orçar pelo WhatsApp' })
    expect(primarias.length).toBeGreaterThan(0)
    for (const link of primarias) {
      expect(link).toHaveAttribute('href', expect.stringContaining('https://wa.me/5585992803884'))
    }

    expect(screen.getByRole('link', { name: 'Ver cardápio' })).toHaveAttribute('href', '/cardapio')
  })

  it('renderiza as seis seções da home', () => {
    render(<HomePage />)

    expect(screen.getByText('A massa leva o tempo que precisa')).toBeInTheDocument()
    expect(screen.getByText('Quatro jeitos de servir. Um mesmo capricho na massa.')).toBeInTheDocument()
    expect(screen.getByText('Do jeito que chega até você')).toBeInTheDocument()
    expect(screen.getByText('Três passos entre a sua fome e a primeira fatia')).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2, name: 'Sua próxima roda de pizza começa no WhatsApp' })).toBeInTheDocument()
  })

  it('mostra os quatro planos com nome e descrição vindos dos dados', () => {
    render(<HomePage />)

    for (const plano of PLANOS) {
      expect(screen.getByRole('heading', { level: 3, name: plano.nome })).toBeInTheDocument()
      expect(screen.getByText(plano.descricao)).toBeInTheDocument()
    }
  })

  it('exibe o preço do Premium à vista e parcelado a partir da camada de dados', () => {
    render(<HomePage />)

    const precoPremium = PRECOS_PLANOS.premium.parcelado
    const avistaPremium = precoPremium * (1 - DESCONTO_AVISTA)

    expect(screen.getByText(formatBRL(avistaPremium))).toBeInTheDocument()
    expect(screen.getAllByText(formatBRL(precoPremium)).length).toBeGreaterThan(0)
    expect(screen.getAllByText(`ou ${PARCELAS}× de ${formatBRL(precoPremium / PARCELAS)}`).length).toBeGreaterThan(
      0,
    )
  })

  it('marca o Premium com o selo Recomendado', () => {
    render(<HomePage />)

    const premium = screen.getByRole('heading', { level: 3, name: 'Rodízio Premium' }).closest('article')
    expect(premium).not.toBeNull()
    if (premium) {
      expect(within(premium).getByText('Recomendado')).toBeInTheDocument()
    }
  })

  it('a faixa de fotos usa só fotos aprovadas na curadoria, com o alt de src/data/galeria', () => {
    const { container } = render(<HomePage />)

    const imagens = container.querySelectorAll('#fotos img')
    expect(imagens).toHaveLength(3)

    for (const imagem of imagens) {
      const origem = decodeURIComponent(imagem.getAttribute('src') ?? '')
      const aprovada = FOTOS_APROVADAS.find((arquivo) => origem.includes(`/images/${arquivo}`))
      const foto = FOTOS_GALERIA.find((item) => origem.includes(item.src))

      expect(aprovada, origem).toBeDefined()
      expect(imagem, origem).toHaveAttribute('alt', foto?.alt)
    }
  })

  it('o hero usa a foto e o alt de src/data/galeria, sem declarar o arquivo de novo', () => {
    const { container } = render(<HomePage />)

    const destaque = fotoPorArquivo('/images/pizza-premium.jpg')
    const imagensHero = Array.from(container.querySelectorAll('img')).filter((img) =>
      img.getAttribute('src')?.includes('pizza-premium.jpg'),
    )
    expect(imagensHero).toHaveLength(1)
    expect(imagensHero[0]).toHaveAttribute('alt', destaque.alt)
  })

  it('tem metadados próprios com título e descrição', () => {
    expect(metadata.title).toBeTruthy()
    expect(metadata.description).toBeTruthy()
    expect(metadata.description).not.toBe(EMPRESA.descricao)
  })
})
