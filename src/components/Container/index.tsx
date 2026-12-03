import type { ReactNode } from 'react'
import styles from './styles.module.scss'

type ContainerProps = {
  children: ReactNode
  size?: 'max' | 'wide'
  as?: 'div' | 'section' | 'header' | 'footer' | 'main'
  className?: string
}

const TAMANHOS = {
  max: styles.max,
  wide: styles.wide,
} as const

export function Container({ children, size = 'max', as: Tag = 'div', className }: ContainerProps) {
  const classes = [styles.container, TAMANHOS[size], className].filter(Boolean).join(' ')
  return <Tag className={classes}>{children}</Tag>
}
