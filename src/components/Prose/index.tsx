import type { ReactNode } from 'react'
import styles from './styles.module.scss'

type ProseProps = {
  children: ReactNode
  className?: string
}

export function Prose({ children, className }: ProseProps) {
  const classes = [styles.prose, className].filter(Boolean).join(' ')
  return <div className={classes}>{children}</div>
}
