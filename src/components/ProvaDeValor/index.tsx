import { IconHome, IconSnowflake, IconWheat } from '@tabler/icons-react'
import { Section } from '@/components/Section'
import { EMPRESA } from '@/data/empresa'
import styles from './styles.module.scss'

const ITENS = [
  {
    icone: IconWheat,
    titulo: 'Massa de longa maturação',
    texto:
      'A massa descansa por mais tempo antes de virar pizza. É esse tempo que traz estrutura à borda e sabor ao miolo — sem pressa.',
  },
  {
    icone: IconSnowflake,
    titulo: 'Fermentação à frio',
    texto:
      'A fermentação acontece devagar, sob refrigeração. A massa ganha leveza e um sabor mais profundo do que a fermentação apressada.',
  },
  {
    icone: IconHome,
    titulo: 'Na sua casa ou no evento',
    texto:
      `Rodízio servido na mesa de casa ou na estrutura montada para o seu evento, em ${EMPRESA.cidade} e região.`,
  },
] as const

export function ProvaDeValor() {
  return (
    <Section
      id="prova-de-valor"
      tom="profundo"
      eyebrow="Por que a Maná"
      titulo="A massa leva o tempo que precisa"
      descricao="Longa maturação e fermentação à frio não são detalhe de cardápio — são o que muda a massa e o seu jeito de comer pizza."
    >
      <ul className={styles.grid}>
        {ITENS.map((item) => {
          const Icone = item.icone
          return (
            <li key={item.titulo} className={styles.item}>
              <span className={styles.icone} aria-hidden="true">
                <Icone size={26} stroke={1.6} />
              </span>
              <h3 className={styles.titulo}>{item.titulo}</h3>
              <p className={styles.texto}>{item.texto}</p>
            </li>
          )
        })}
      </ul>
    </Section>
  )
}
