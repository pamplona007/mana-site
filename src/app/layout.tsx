import type { Metadata } from 'next'
import localFont from 'next/font/local'
import { IMAGEM_OG, SITE_URL } from '@/app/seo'
import { EMPRESA } from '@/data/empresa'
import { SiteFooter } from '@/components/SiteFooter'
import { SiteHeader } from '@/components/SiteHeader'
import '@/styles/global.scss'

/*
 * Fontes servidas pelo Next: preload no HTML e variáveis CSS. O fallback com
 * métricas ajustadas fica em global.scss, porque o `adjustFontFallback` do Next
 * só resolve "Times New Roman" e "Arial" por nome local, e no Chromium do Linux
 * (onde o Lighthouse roda) nenhum dos dois existe.
 */
const fraunces = localFont({
  src: [
    { path: '../../public/fonts/fraunces-latin-400-normal.woff2', weight: '400', style: 'normal' },
    { path: '../../public/fonts/fraunces-latin-400-italic.woff2', weight: '400', style: 'italic' },
    { path: '../../public/fonts/fraunces-latin-700-normal.woff2', weight: '700', style: 'normal' },
  ],
  variable: '--font-fraunces',
  display: 'swap',
  adjustFontFallback: false,
})

const inter = localFont({
  src: [
    { path: '../../public/fonts/inter-latin-400-normal.woff2', weight: '400', style: 'normal' },
    { path: '../../public/fonts/inter-latin-600-normal.woff2', weight: '600', style: 'normal' },
    { path: '../../public/fonts/inter-latin-700-normal.woff2', weight: '700', style: 'normal' },
  ],
  variable: '--font-inter',
  display: 'swap',
  adjustFontFallback: false,
})

/** Padrão para o que não define metadados próprios. Cada rota sobrescreve com `metadataDaRota`. */
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${EMPRESA.nome} — Rodízio de pizza em casa`,
    template: `%s · ${EMPRESA.nome}`,
  },
  description: EMPRESA.descricao,
  applicationName: EMPRESA.nome,
  keywords: ['rodízio de pizza', 'pizza em casa', 'pizza Fortaleza', 'pizza para eventos', 'Maná Pizzas'],
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    siteName: EMPRESA.nome,
    title: `${EMPRESA.nome} — Rodízio de pizza em casa`,
    description: EMPRESA.descricao,
    images: [IMAGEM_OG],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${EMPRESA.nome} — Rodízio de pizza em casa`,
    description: EMPRESA.descricao,
    images: [IMAGEM_OG],
  },
  alternates: { canonical: '/' },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" data-scroll-behavior="smooth" className={`${fraunces.variable} ${inter.variable}`}>
      <body>
        <a className="skip-link" href="#conteudo">
          Pular para o conteúdo
        </a>
        <SiteHeader />
        <main id="conteudo">{children}</main>
        <SiteFooter />
      </body>
    </html>
  )
}
