import { existsSync } from 'node:fs'
import { join } from 'node:path'
import { render, screen } from '@testing-library/react'
import { renderToStaticMarkup } from 'react-dom/server'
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

  it('as fotos marcadas como prioritárias carregam sem lazy, e as demais ficam com lazy', () => {
    const { container } = render(<GaleriaPage />)

    for (const foto of FOTOS_GALERIA) {
      // Procura a <img> pelo arquivo, e não pela posição: a ordem do HTML pode mudar com o dado.
      const img = Array.from(container.querySelectorAll('img')).find((item) =>
        decodeURIComponent(item.getAttribute('src') ?? '').includes(foto.src),
      )
      expect(img, foto.src).toBeDefined()
      if (foto.prioridade) {
        expect(img, foto.src).not.toHaveAttribute('loading', 'lazy')
      } else {
        expect(img, foto.src).toHaveAttribute('loading', 'lazy')
      }
    }
  })

  it('no servidor, cada foto prioritária gera um link de preload, e nenhuma outra', () => {
    // O preload sai no HTML do servidor. Com loading="eager", o React 19 também gera o link,
    // por isso o contrato é "prioritária tem preload", e não "só a primeira".
    const html = renderToStaticMarkup(<GaleriaPage />)
    const links = Array.from(html.matchAll(/<link[^>]*rel="preload"[^>]*>/g), (match) => decodeURIComponent(match[0]))
    const prioritarias = FOTOS_GALERIA.filter((foto) => foto.prioridade)

    expect(links).toHaveLength(prioritarias.length)
    for (const foto of prioritarias) {
      expect(links.some((link) => link.includes(foto.src)), foto.src).toBe(true)
    }
  })

  it('as três fotos originais formam a primeira linha, com a mesma proporção 16:9', () => {
    const destaque = FOTOS_GALERIA.filter((foto) => foto.destaque)

    expect(destaque.map((foto) => foto.src).sort()).toEqual([
      '/images/pizza-artesao.jpg',
      '/images/pizza-premium.jpg',
      '/images/pizza-queijo.jpg',
    ])
    for (const foto of destaque) {
      expect(foto.largura / foto.altura, foto.src).toBeCloseTo(16 / 9, 2)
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
