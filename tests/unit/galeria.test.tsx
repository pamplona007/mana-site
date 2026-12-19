import { existsSync } from 'node:fs'
import { join } from 'node:path'
import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import GaleriaPage, { metadata } from '@/app/galeria/page'
import sitemap from '@/app/sitemap'
import { FOTOS_GALERIA } from '@/data/galeria'
import { dimensoesJpeg } from './jpeg'
import { FOTOS_APROVADAS, FOTOS_EXISTENTES } from './fotos-curadas-lista'

describe('dados da galeria', () => {
  it('tem as 3 fotos que já existiam e as 23 aprovadas na curadoria, sem repetir nenhuma', () => {
    const arquivos = FOTOS_GALERIA.map((foto) => foto.src.replace('/images/', ''))

    expect(new Set(arquivos).size, 'foto repetida').toBe(arquivos.length)
    expect([...arquivos].sort()).toEqual([...FOTOS_EXISTENTES, ...FOTOS_APROVADAS].sort())
  })

  it('cada foto existe em public/images', () => {
    for (const foto of FOTOS_GALERIA) {
      expect(existsSync(join(process.cwd(), 'public', foto.src)), foto.src).toBe(true)
    }
  })

  it('alt e legenda de cada foto são únicos, para que cada uma seja encontrada pelo texto', () => {
    expect(new Set(FOTOS_GALERIA.map((foto) => foto.alt)).size).toBe(FOTOS_GALERIA.length)
    expect(new Set(FOTOS_GALERIA.map((foto) => foto.legenda)).size).toBe(FOTOS_GALERIA.length)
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

  it('carrega as três primeiras fotos já, porque ficam acima da dobra, e deixa as outras com lazy', () => {
    const { container } = render(<GaleriaPage />)
    const imagens = Array.from(container.querySelectorAll('img'))

    for (const img of imagens.slice(0, 3)) {
      expect(img).not.toHaveAttribute('loading', 'lazy')
    }
    for (const img of imagens.slice(3)) {
      expect(img).toHaveAttribute('loading', 'lazy')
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
