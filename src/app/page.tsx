import type { Metadata } from 'next'
import {
  ComoFunciona,
  CtaFinal,
  FaixaDeFotos,
  HomeHero,
  PlanosDestaque,
  ProvaDeValor,
} from '@/components'
import { EMPRESA } from '@/data/empresa'

export const metadata: Metadata = {
  title: 'Rodízio de pizza em casa e em eventos',
  description: `${EMPRESA.assinatura} com pizzas de longa maturação e fermentação à frio, na sua casa ou no seu evento em ${EMPRESA.cidade} e região.`,
  alternates: { canonical: '/' },
}

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <ProvaDeValor />
      <PlanosDestaque />
      <FaixaDeFotos />
      <ComoFunciona />
      <CtaFinal />
    </>
  )
}
