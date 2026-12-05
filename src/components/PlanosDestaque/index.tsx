import { Button } from '@/components/Button'
import { PlanosGrid } from '@/components/PlanosGrid'
import { Section } from '@/components/Section'
import { DESCONTO_AVISTA, PARCELAS } from '@/data/planos'
import { formatPercent } from '@/utils/money'

export function PlanosDestaque() {
  return (
    <Section
      id="planos"
      eyebrow="Planos"
      titulo="Quatro jeitos de servir. Um mesmo capricho na massa."
      descricao={`À vista no Pix com ${formatPercent(DESCONTO_AVISTA)} de desconto, ou em até ${PARCELAS}×.`}
      acoes={
        <Button href="/planos" variant="secondary" size="lg">
          Ver os planos em detalhe
        </Button>
      }
    >
      <PlanosGrid />
    </Section>
  )
}
