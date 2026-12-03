import type { ReactNode } from 'react'
import { Container } from '@/components/Container'
import { Eyebrow } from '@/components/Eyebrow'
import styles from './styles.module.scss'

type SectionProps = {
  children?: ReactNode
  eyebrow?: ReactNode
  titulo?: ReactNode
  descricao?: ReactNode
  acoes?: ReactNode
  id?: string
  nivelTitulo?: 1 | 2 | 3
  variante?: 'padrao' | 'hero'
  tom?: 'padrao' | 'profundo'
  container?: 'max' | 'wide'
  className?: string
}

const TITULOS = {
  1: 'h1',
  2: 'h2',
  3: 'h3',
} as const

export function Section({
  children,
  eyebrow,
  titulo,
  descricao,
  acoes,
  id,
  nivelTitulo = 2,
  variante = 'padrao',
  tom = 'padrao',
  container = 'max',
  className,
}: SectionProps) {
  const Titulo = TITULOS[nivelTitulo]
  const temCabecalho = Boolean(eyebrow || titulo || descricao)
  const classes = [styles.section, className].filter(Boolean).join(' ')

  return (
    <section id={id} className={classes} data-variante={variante} data-tom={tom}>
      <Container size={container} className={styles.inner}>
        {temCabecalho && (
          <header className={styles.cabecalho}>
            {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
            {titulo && <Titulo className={styles.titulo}>{titulo}</Titulo>}
            {descricao && <p className={styles.descricao}>{descricao}</p>}
          </header>
        )}
        {children}
        {acoes && <div className={styles.acoes}>{acoes}</div>}
      </Container>
    </section>
  )
}
