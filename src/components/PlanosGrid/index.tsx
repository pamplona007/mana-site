import { IconCheck } from '@tabler/icons-react'
import { Card } from '@/components/Card'
import { Eyebrow } from '@/components/Eyebrow'
import { PriceTag } from '@/components/PriceTag'
import { DESCONTO_AVISTA, PARCELAS, PLANOS, PRECOS_PLANOS } from '@/data/planos'
import { formatBRLNaoQuebra, formatPercent, precoAvista } from '@/utils/money'
import styles from './styles.module.scss'

type PlanosGridProps = {
  /** Versão da página /planos: cards mais altos, "Por que Premium" e a economia à vista. */
  detalhado?: boolean
}

export function PlanosGrid({ detalhado = false }: PlanosGridProps) {
  return (
    <ul className={styles.grid} data-detalhado={detalhado}>
      {PLANOS.map((plano) => {
        const preco = PRECOS_PLANOS[plano.id].parcelado
        const avista = precoAvista(preco, DESCONTO_AVISTA)
        const destaque = Boolean(plano.destaque)
        const porque = detalhado && destaque ? plano.porque : undefined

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

              {porque ? (
                <section className={styles.porque}>
                  <h4 className={styles.porqueTitulo}>Por que Premium</h4>
                  <ul className={styles.porqueLista}>
                    {porque.map((item) => (
                      <li key={item.titulo} className={styles.porqueItem}>
                        <IconCheck size={18} stroke={2} aria-hidden="true" className={styles.check} />
                        <p className={styles.porqueTexto}>
                          <strong className={styles.porqueDestaque}>{item.titulo}</strong>
                          <span>{item.texto}</span>
                        </p>
                      </li>
                    ))}
                  </ul>
                </section>
              ) : (
                <ul className={styles.inclui}>
                  {plano.inclui.map((item) => (
                    <li key={item} className={styles.incluiItem}>
                      <IconCheck size={18} stroke={2} aria-hidden="true" className={styles.check} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}

              <div className={styles.precos}>
                <PriceTag
                  valor={avista}
                  rotulo="à vista no Pix"
                  unidade={plano.unidadePreco}
                  tamanho={destaque ? 'lg' : 'md'}
                  tom={destaque ? 'acento' : 'creme'}
                />
                <PriceTag valor={preco} parcelas={PARCELAS} tamanho="sm" />
                {detalhado && (
                  <p className={styles.economia}>
                    <strong>−{formatPercent(DESCONTO_AVISTA)}</strong> no Pix: economia de{' '}
                    {formatBRLNaoQuebra(preco - avista)}
                  </p>
                )}
              </div>
            </Card>
          </li>
        )
      })}
    </ul>
  )
}
