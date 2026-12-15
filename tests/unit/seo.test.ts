import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import type { Metadata } from 'next'
import { describe, expect, it } from 'vitest'
import { IMAGEM_OG, SITE_URL, urlAbsoluta } from '@/app/seo'
import { metadata as metadataHome } from '@/app/page'
import { metadata as metadataCardapio } from '@/app/cardapio/page'
import { metadata as metadataPlanos } from '@/app/planos/page'
import { metadata as metadataEventos } from '@/app/eventos/page'
import { metadata as metadataSobre } from '@/app/sobre/page'
import { metadata as metadataGaleria } from '@/app/galeria/page'
import { metadata as metadataContato } from '@/app/contato/page'
import robots from '@/app/robots'
import sitemap from '@/app/sitemap'
import { EMPRESA } from '@/data/empresa'

const ROTAS = [
  { caminho: '/', metadata: metadataHome },
  { caminho: '/cardapio', metadata: metadataCardapio },
  { caminho: '/planos', metadata: metadataPlanos },
  { caminho: '/eventos', metadata: metadataEventos },
  { caminho: '/sobre', metadata: metadataSobre },
  { caminho: '/galeria', metadata: metadataGaleria },
  { caminho: '/contato', metadata: metadataContato },
] as const

function tituloAbsoluto(metadata: Metadata): string {
  const titulo = metadata.title
  if (titulo && typeof titulo === 'object' && 'absolute' in titulo) return titulo.absolute ?? ''
  return typeof titulo === 'string' ? titulo : ''
}

function caminhosComPagina(): string[] {
  const pasta = join(process.cwd(), 'src/app')
  const pastas = readdirSync(pasta, { withFileTypes: true })
    .filter((entrada) => entrada.isDirectory() && existsSync(join(pasta, entrada.name, 'page.tsx')))
    .map((entrada) => `/${entrada.name}`)
  return ['/', ...pastas]
}

describe('sitemap e robots', () => {
  it('lista exatamente as rotas que existem em src/app, sem URL que responda 404', () => {
    const urls = sitemap().map((rota) => rota.url).sort()

    expect(urls).toEqual(caminhosComPagina().map(urlAbsoluta).sort())
  })

  it('não publica data de modificação: o sitemap não afirma mudanças que não aconteceram', () => {
    for (const rota of sitemap()) {
      expect(rota.lastModified, rota.url).toBeUndefined()
    }
  })

  it('cobre as sete rotas do epic nos metadados testados', () => {
    expect(ROTAS.map((rota) => rota.caminho).sort()).toEqual(caminhosComPagina().sort())
  })

  it('robots.txt libera a indexação e aponta para o sitemap público', () => {
    const regras = robots()

    expect(regras.rules).toEqual({ userAgent: '*', allow: '/' })
    expect(regras.sitemap).toBe(`${SITE_URL}/sitemap.xml`)
  })
})

describe('metadados de cada rota', () => {
  it.each(ROTAS)('$caminho: título com a marca e descrição de 50 a 160 caracteres', ({ metadata }) => {
    expect(tituloAbsoluto(metadata)).toContain(EMPRESA.nome)
    expect(String(metadata.description).length).toBeGreaterThanOrEqual(50)
    expect(String(metadata.description).length).toBeLessThanOrEqual(160)
  })

  it.each(ROTAS)('$caminho: canonical aponta para a mesma URL do sitemap', ({ caminho, metadata }) => {
    expect(new URL(String(metadata.alternates?.canonical), SITE_URL).href).toBe(new URL(urlAbsoluta(caminho)).href)
  })

  it.each(ROTAS)('$caminho: Open Graph próprio, pt_BR e imagem 1200×630', ({ caminho, metadata }) => {
    expect(metadata.openGraph).toMatchObject({
      title: `${tituloAbsoluto(metadata)}`,
      description: metadata.description,
      url: urlAbsoluta(caminho),
      siteName: EMPRESA.nome,
      locale: 'pt_BR',
      type: 'website',
      images: [expect.objectContaining({ url: IMAGEM_OG.url, width: 1200, height: 630 })],
    })
  })

  it.each(ROTAS)('$caminho: Twitter card com a mesma imagem', ({ metadata }) => {
    expect(metadata.twitter).toMatchObject({
      card: 'summary_large_image',
      title: tituloAbsoluto(metadata),
      description: metadata.description,
      images: [expect.objectContaining({ url: IMAGEM_OG.url })],
    })
  })

  it('não repete título nem descrição entre rotas', () => {
    const titulos = new Set(ROTAS.map(({ metadata }) => tituloAbsoluto(metadata)))
    const descricoes = new Set(ROTAS.map(({ metadata }) => String(metadata.description)))

    expect(titulos.size).toBe(ROTAS.length)
    expect(descricoes.size).toBe(ROTAS.length)
  })
})

describe('imagem de compartilhamento', () => {
  it('existe em public/ como PNG de 1200×630', () => {
    const arquivo = readFileSync(join(process.cwd(), 'public', IMAGEM_OG.url))

    expect(arquivo.subarray(1, 4).toString('ascii')).toBe('PNG')
    expect(arquivo.readUInt32BE(16)).toBe(IMAGEM_OG.width)
    expect(arquivo.readUInt32BE(20)).toBe(IMAGEM_OG.height)
  })

  it('o HTML que gera a imagem traz o nome e a cidade de src/data, então a marca não diverge da arte', () => {
    const html = readFileSync(join(process.cwd(), 'scripts/og/og-image.html'), 'utf8')

    expect(html).toContain(EMPRESA.nome.replace('&', '&amp;'))
    expect(html).toContain(EMPRESA.cidade)
  })
})
