import type { Metadata } from 'next'
import { EMPRESA } from '@/data/empresa'

/**
 * URL pública do site, sem barra final. O fallback é o domínio público em uso
 * (decisão do Lucas em PAMP-324); `NEXT_PUBLIC_SITE_URL` sobrescreve.
 */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://mana-site-alpha.vercel.app').replace(/\/$/, '')

/** Imagem de compartilhamento (Open Graph e Twitter). Arquivo gerado por `scripts/gerar-og-image.mjs`. */
export const IMAGEM_OG = {
  url: '/og-image.png',
  width: 1200,
  height: 630,
  alt: `${EMPRESA.nome}: rodízio de pizza de longa maturação`,
} as const

/** URL absoluta de um caminho do site, na mesma forma que o sitemap publica. */
export function urlAbsoluta(caminho: string): string {
  return caminho === '/' ? SITE_URL : `${SITE_URL}${caminho}`
}

type OpcoesMetadata = {
  caminho: string
  titulo: string
  descricao: string
}

/**
 * Metadados completos de uma rota. O título vai absoluto (com a marca no fim), para que a
 * home e as demais rotas tenham o mesmo formato em `<title>`, `og:title` e `twitter:title`.
 */
export function metadataDaRota({ caminho, titulo, descricao }: OpcoesMetadata): Metadata {
  const tituloCompleto = `${titulo} · ${EMPRESA.nome}`

  return {
    title: { absolute: tituloCompleto },
    description: descricao,
    alternates: { canonical: caminho },
    openGraph: {
      type: 'website',
      locale: 'pt_BR',
      siteName: EMPRESA.nome,
      url: urlAbsoluta(caminho),
      title: tituloCompleto,
      description: descricao,
      images: [IMAGEM_OG],
    },
    twitter: {
      card: 'summary_large_image',
      title: tituloCompleto,
      description: descricao,
      images: [IMAGEM_OG],
    },
  }
}
