import Image from 'next/image'
import { Section } from '@/components/Section'
import styles from './styles.module.scss'

const FOTOS = [
  {
    src: '/images/pizza-artesao.jpg',
    alt: 'Massa artesanal sendo aberta à mão, com o forno ao fundo',
  },
  {
    src: '/images/pizza-premium.jpg',
    alt: 'Pizza com tomate, folhas verdes e presunto',
  },
  {
    src: '/images/pizza-queijo.jpg',
    alt: 'Fatia de pizza com queijo derretido ao ser levantada',
  },
] as const

export function FaixaDeFotos() {
  return (
    <Section
      id="fotos"
      tom="profundo"
      eyebrow="Na mesa"
      titulo="Do jeito que chega até você"
      descricao="As pizzas da Maná, como chegam à sua mesa."
    >
      <ul className={styles.strip}>
        {FOTOS.map((foto, indice) => (
          <li key={foto.src} className={styles.item} data-indice={indice}>
            <div className={styles.frame}>
              <Image
                src={foto.src}
                alt={foto.alt}
                fill
                sizes="(max-width: 900px) 100vw, 33vw"
                className={styles.image}
              />
            </div>
          </li>
        ))}
      </ul>
    </Section>
  )
}
