import { IconChevronDown } from '@tabler/icons-react'
import type { ReactNode } from 'react'
import styles from './styles.module.scss'

export type FaqItem = {
  pergunta: string
  resposta: ReactNode
}

type FaqProps = {
  itens: readonly FaqItem[]
}

/**
 * Perguntas e respostas com `<details>`: abre por clique, Enter e Espaço sem
 * JavaScript, e a resposta fica no HTML para quem lê sem expandir.
 */
export function Faq({ itens }: FaqProps) {
  return (
    <div className={styles.lista}>
      {itens.map((item) => (
        <details key={item.pergunta} className={styles.item}>
          <summary className={styles.pergunta}>
            <span>{item.pergunta}</span>
            <IconChevronDown size={20} stroke={2} aria-hidden="true" className={styles.icone} />
          </summary>
          <div className={styles.resposta}>
            <p>{item.resposta}</p>
          </div>
        </details>
      ))}
    </div>
  )
}
