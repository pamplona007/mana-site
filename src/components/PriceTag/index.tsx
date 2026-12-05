import { formatBRL } from '@/utils/money'
import styles from './styles.module.scss'

type PriceTagProps = {
  valor: number
  rotulo?: string
  parcelas?: number
  /** Unidade do preço, como "por pessoa". Só aparece quando a fonte a confirma. */
  unidade?: string
  tom?: 'creme' | 'acento' | 'wine'
  tamanho?: 'sm' | 'md' | 'lg'
}

export function PriceTag({
  valor,
  rotulo,
  parcelas,
  unidade,
  tom = 'creme',
  tamanho = 'md',
}: PriceTagProps) {
  const valorParcela = parcelas && parcelas > 0 ? valor / parcelas : null

  return (
    <div className={styles.price} data-tom={tom} data-tamanho={tamanho}>
      {rotulo && <span className={styles.rotulo}>{rotulo}</span>}
      <span className={styles.linha}>
        <span className={styles.valor}>{formatBRL(valor)}</span>
        {unidade && <span className={styles.unidade}>{unidade}</span>}
      </span>
      {valorParcela !== null && (
        <span className={styles.parcela}>
          ou {parcelas}× de {formatBRL(valorParcela)}
        </span>
      )}
    </div>
  )
}
