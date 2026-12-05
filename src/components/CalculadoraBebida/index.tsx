'use client'

import { IconMinus, IconPlus } from '@tabler/icons-react'
import { useId, useState } from 'react'
import { Card } from '@/components/Card'
import { BEBIDA_LIVRE, totalBebidaLivre } from '@/data/planos'
import { formatBRL, formatBRLNaoQuebra } from '@/utils/money'
import styles from './styles.module.scss'

const MAXIMO = 500

/**
 * Simulador da bebida livre da Ilha. Abaixo do mínimo de convidados a página
 * não cota valor nenhum; a partir dele, vale o maior valor entre a conta por
 * convidado e o piso por evento.
 */
export function CalculadoraBebida() {
  const id = useId()
  // Guarda o texto bruto para que apagar o campo não vire "1" no meio da edição.
  const [texto, setTexto] = useState(String(BEBIDA_LIVRE.minimoConvidados))

  const convidados = texto === '' ? null : Number.parseInt(texto, 10)
  const convidadosValidos =
    convidados !== null && convidados >= BEBIDA_LIVRE.minimoConvidados ? convidados : null
  const total = convidadosValidos === null ? null : totalBebidaLivre(convidadosValidos)
  const noPiso = total !== null && total === BEBIDA_LIVRE.piso

  function ajustar(delta: number) {
    const base = convidadosValidos ?? BEBIDA_LIVRE.minimoConvidados
    const proximo = Math.min(MAXIMO, Math.max(BEBIDA_LIVRE.minimoConvidados, base + delta))
    setTexto(String(proximo))
  }

  function aoDigitar(valor: string) {
    // Só dígitos; o clamp para o mínimo acontece no blur, não a cada tecla.
    setTexto(valor.replace(/\D/g, '').replace(/^0+(?=\d)/, ''))
  }

  function aoSair() {
    if (texto === '') {
      setTexto(String(BEBIDA_LIVRE.minimoConvidados))
      return
    }
    const numero = Number.parseInt(texto, 10)
    if (!Number.isFinite(numero) || numero < BEBIDA_LIVRE.minimoConvidados) {
      setTexto(String(BEBIDA_LIVRE.minimoConvidados))
    } else if (numero > MAXIMO) {
      setTexto(String(MAXIMO))
    }
  }

  return (
    <Card className={styles.caixa}>
      <div className={styles.campo}>
        <label htmlFor={`${id}-convidados`} className={styles.rotulo}>
          Número de convidados
        </label>
        <div className={styles.controle}>
          <button
            type="button"
            className={styles.passo}
            onClick={() => ajustar(-1)}
            aria-label="Diminuir convidados"
          >
            <IconMinus size={16} stroke={2} aria-hidden="true" />
          </button>
          <input
            id={`${id}-convidados`}
            className={styles.input}
            type="number"
            inputMode="numeric"
            min={BEBIDA_LIVRE.minimoConvidados}
            max={MAXIMO}
            value={texto}
            onChange={(evento) => aoDigitar(evento.target.value)}
            onBlur={aoSair}
            aria-describedby={`${id}-regra`}
          />
          <button
            type="button"
            className={styles.passo}
            onClick={() => ajustar(1)}
            aria-label="Aumentar convidados"
          >
            <IconPlus size={16} stroke={2} aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className={styles.resultado}>
        <span className={styles.resultadoRotulo}>Bebida livre no evento</span>
        <strong
          className={styles.resultadoValor}
          data-vazio={total === null}
          aria-live="polite"
        >
          {total === null ? '—' : formatBRL(total)}
        </strong>
        <span id={`${id}-regra`} className={styles.resultadoDetalhe}>
          {total === null
            ? `O mínimo é de ${BEBIDA_LIVRE.minimoConvidados} convidados.`
            : noPiso
              ? `Piso de ${formatBRLNaoQuebra(BEBIDA_LIVRE.piso)} por evento.`
              : `${formatBRLNaoQuebra(BEBIDA_LIVRE.porConvidado)} × ${convidadosValidos} convidados.`}
        </span>
      </div>

      <p className={styles.nota}>
        Vale o maior valor entre a conta por convidado e o piso de{' '}
        {formatBRLNaoQuebra(BEBIDA_LIVRE.piso)}.
      </p>
    </Card>
  )
}
