import type { Metadata } from 'next'
import { Button } from '@/components/Button'
import { CardapioCategorias } from '@/components/CardapioCategorias'
import { CtaFinal } from '@/components/CtaFinal'
import { Section } from '@/components/Section'
import { CATEGORIAS_SABOR, SABORES, saboresPorCategoria } from '@/data/cardapio'
import { LINK_WHATSAPP } from '@/data/empresa'
import styles from './styles.module.scss'

const TOTAL_SABORES = SABORES.length
const TOTAL_CATEGORIAS = CATEGORIAS_SABOR.length

export const metadata: Metadata = {
  title: 'Cardápio: sabores salgados, doces e premium',
  description: `${TOTAL_SABORES} sabores em ${TOTAL_CATEGORIAS} categorias, todos sobre a mesma massa de longa maturação e fermentação à frio. Salgadas, doces e os premium da casa.`,
  alternates: { canonical: '/cardapio' },
}

export default function CardapioPage() {
  return (
    <>
      <Section
        variante="hero"
        nivelTitulo={1}
        eyebrow="Cardápio"
        titulo="O cardápio inteiro, sabor por sabor."
        descricao={`${TOTAL_SABORES} sabores em ${TOTAL_CATEGORIAS} categorias, todos servidos sobre a mesma massa de longa maturação, fermentada à frio.`}
        acoes={
          <Button href={LINK_WHATSAPP} variant="primary" size="lg">
            Orçar pelo WhatsApp
          </Button>
        }
      >
        <dl className={styles.stats}>
          {CATEGORIAS_SABOR.map((categoria) => (
            <div key={categoria.id} className={styles.stat}>
              <dt className={styles.statRotulo}>{categoria.titulo}</dt>
              <dd className={styles.statValor}>{saboresPorCategoria(categoria.id).length}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section id="sabores">
        <CardapioCategorias />
      </Section>

      <CtaFinal />
    </>
  )
}
