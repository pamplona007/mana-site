import type { ReactNode } from 'react'
import styles from './styles.module.scss'

type EyebrowProps = {
  children: ReactNode
  as?: 'p' | 'span' | 'h2' | 'h3'
  tom?: 'creme' | 'acento'
  className?: string
}

export function Eyebrow({ children, as: Tag = 'p', tom = 'creme', className }: EyebrowProps) {
  const classes = [styles.eyebrow, className].filter(Boolean).join(' ')
  return (
    <Tag className={classes} data-tom={tom}>
      {children}
    </Tag>
  )
}
