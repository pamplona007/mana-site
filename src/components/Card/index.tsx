import type { ReactNode } from 'react'
import styles from './styles.module.scss'

type CardProps = {
  children: ReactNode
  destaque?: boolean
  as?: 'div' | 'article' | 'li'
  className?: string
}

export function Card({ children, destaque = false, as: Tag = 'div', className }: CardProps) {
  const classes = [styles.card, className].filter(Boolean).join(' ')
  return (
    <Tag className={classes} data-destaque={destaque}>
      {children}
    </Tag>
  )
}
