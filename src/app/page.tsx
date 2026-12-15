import { metadataDaRota } from '@/app/seo'
import { ComoFunciona } from '@/components/ComoFunciona'
import { CtaFinal } from '@/components/CtaFinal'
import { FaixaDeFotos } from '@/components/FaixaDeFotos'
import { HomeHero } from '@/components/HomeHero'
import { PlanosDestaque } from '@/components/PlanosDestaque'
import { ProvaDeValor } from '@/components/ProvaDeValor'
import { EMPRESA } from '@/data/empresa'

export const metadata = metadataDaRota({
  caminho: '/',
  titulo: 'Rodízio de pizza em casa e em eventos',
  descricao: `${EMPRESA.assinatura} com pizzas de longa maturação e fermentação à frio, na sua casa ou no seu evento em ${EMPRESA.cidade} e região.`,
})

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
