import { existsSync } from 'node:fs'
import { join } from 'node:path'
import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import GaleriaPage, { metadata } from '@/app/galeria/page'
import sitemap from '@/app/sitemap'
import { FOTOS_GALERIA } from '@/data/galeria'
import { dimensoesJpeg } from './jpeg'

describe('dados da galeria', () => {
  it('tem exatamente as 3 fotos reais que existem em public/images', () => {
    expect(FOTOS_GALERIA).toHaveLength(3)

    for (const foto of FOTOS_GALERIA) {
      expect(existsSync(join(process.cwd(), 'public', foto.src)), foto.src).toBe(true)
    }
  })

  it('a proporção de cada quadro é a do arquivo: largura e altura conferem com o JPEG', () => {
    for (const foto of FOTOS_GALERIA) {
      const medidas = dimensoesJpeg(join(process.cwd(), 'public', foto.src))

      expect(foto.largura, foto.src).toBe(medidas.largura)
      expect(foto.altura, foto.src).toBe(medidas.altura)
    }
  })

  it('cada foto tem alt descritivo, com seis palavras ou mais', () => {
    for (const foto of FOTOS_GALERIA) {
      expect(foto.alt.split(' ').length, foto.alt).toBeGreaterThanOrEqual(6)
    }
  })
})

describe('página galeria', () => {
  it('mostra uma figura por foto e nenhuma imagem além dessas', () => {
    const { container } = render(<GaleriaPage />)

    expect(container.querySelectorAll('img')).toHaveLength(FOTOS_GALERIA.length)
    expect(screen.getAllByRole('figure')).toHaveLength(FOTOS_GALERIA.length)
  })

  it('carrega as três fotos sem lazy: em 768 e 1440 px as três ficam acima da dobra', () => {
    const { container } = render(<GaleriaPage />)

    for (const img of Array.from(container.querySelectorAll('img'))) {
      expect(img).not.toHaveAttribute('loading', 'lazy')
    }
  })

  it('usa o alt descritivo e a legenda de cada foto', () => {
    render(<GaleriaPage />)

    for (const foto of FOTOS_GALERIA) {
      expect(screen.getByRole('img', { name: foto.alt })).toBeInTheDocument()
      expect(screen.getByText(foto.legenda)).toBeInTheDocument()
    }
  })

  it('diz que ainda não há fotos de eventos, sem simular uma parede de fotos', () => {
    const { container } = render(<GaleriaPage />)

    expect(container.textContent).toMatch(/Fotos de eventos ainda não temos/)
  })

  it('publica metadados próprios com canonical e entra no sitemap', () => {
    expect(metadata.title).toBeTruthy()
    expect(metadata.description).toBeTruthy()
    expect(metadata.alternates?.canonical).toBe('/galeria')

    const rotas = sitemap().map((rota) => rota.url)
    expect(rotas.some((url) => url.endsWith('/galeria'))).toBe(true)
  })
})
