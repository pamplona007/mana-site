import Image from 'next/image'
import { Section } from '@/components/Section'
import { FOTOS_GALERIA } from '@/data/galeria'
import styles from './styles.module.scss'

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
        {FOTOS_GALERIA.map((foto, indice) => (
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
