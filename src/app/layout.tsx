import type { Metadata } from 'next'
import { IMAGEM_OG, SITE_URL } from '@/app/seo'
import { EMPRESA } from '@/data/empresa'
import { SiteFooter } from '@/components/SiteFooter'
import { SiteHeader } from '@/components/SiteHeader'
import '@/styles/global.scss'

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
    <html lang="pt-BR" data-scroll-behavior="smooth">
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
