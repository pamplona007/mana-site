import { IconCheck } from '@tabler/icons-react'
import { Button } from '@/components/Button'
import { Card } from '@/components/Card'
import { Eyebrow } from '@/components/Eyebrow'
import { PriceTag } from '@/components/PriceTag'
import { Section } from '@/components/Section'
import { DESCONTO_AVISTA, PARCELAS, PLANOS, PRECOS_PLANOS } from '@/data/planos'
import styles from './styles.module.scss'

const DESCONTO_PERCENTUAL = Math.round(DESCONTO_AVISTA * 100)

export function PlanosDestaque() {
  return (
    <Section
      id="planos"
      eyebrow="Planos"
      titulo="Quatro jeitos de servir. Um mesmo capricho na massa."
      descricao={`À vista no Pix com ${DESCONTO_PERCENTUAL}% de desconto, ou em até ${PARCELAS}×.`}
      acoes={
        <Button href="/planos" variant="secondary" size="lg">
          Ver os planos em detalhe
        </Button>
      }
    >
      <ul className={styles.grid}>
        {PLANOS.map((plano) => {
          const preco = PRECOS_PLANOS[plano.id].parcelado
          const avista = preco * (1 - DESCONTO_AVISTA)
          const destaque = Boolean(plano.destaque)

          return (
            <li key={plano.id} className={styles.slot}>
              <Card
                as="article"
                destaque={destaque}
                className={[styles.card, destaque ? styles.cardDestaque : styles.cardSecundario]
                  .filter(Boolean)
                  .join(' ')}
              >
                {destaque && plano.selo && <span className={styles.selo}>{plano.selo}</span>}
                <header className={styles.cabecalho}>
                  <Eyebrow tom={destaque ? 'acento' : 'creme'}>{plano.eyebrow}</Eyebrow>
                  <h3 className={styles.nome}>{plano.nome}</h3>
                  <p className={styles.descricao}>{plano.descricao}</p>
                </header>

                <ul className={styles.inclui}>
                  {plano.inclui.map((item) => (
                    <li key={item} className={styles.incluiItem}>
                      <IconCheck size={18} stroke={2} aria-hidden="true" className={styles.check} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className={styles.precos}>
                  <PriceTag
                    valor={avista}
                    rotulo="à vista no Pix"
                    tamanho={destaque ? 'lg' : 'md'}
                    tom={destaque ? 'acento' : 'creme'}
                  />
                  <PriceTag valor={preco} parcelas={PARCELAS} tamanho="sm" />
                </div>
              </Card>
            </li>
          )
        })}
      </ul>
    </Section>
  )
}
