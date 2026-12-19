import Image from 'next/image'
import { metadataDaRota } from '@/app/seo'
import { CtaFinal } from '@/components/CtaFinal'
import { Section } from '@/components/Section'
import { FOTOS_GALERIA } from '@/data/galeria'
import styles from './styles.module.scss'

export const metadata = metadataDaRota({
  caminho: '/galeria',
  titulo: 'Galeria: a massa, as pizzas e a equipe da Maná',
  descricao:
    'Fotos da massa, das pizzas e da equipe da Maná Pizzas & Eventos. Por enquanto, a galeria não tem fotos de eventos.',
})

export default function GaleriaPage() {
  return (
    <>
      <Section
        variante="hero"
        nivelTitulo={1}
        eyebrow="Galeria"
        titulo="A massa e a mesa, em fotos."
        descricao="A galeria mostra a massa, as pizzas e a equipe da casa. Fotos de eventos ainda não temos, então elas não aparecem aqui."
      />

      <Section id="fotos">
        <ul className={styles.grade}>
          {FOTOS_GALERIA.map((foto, indice) => (
            <li key={foto.src} className={styles.item}>
              <figure className={styles.figura}>
                <div className={styles.quadro} style={{ aspectRatio: `${foto.largura} / ${foto.altura}` }}>
                  <Image
                    src={foto.src}
                    alt={foto.alt}
                    fill
                    preload={indice < 3}
                    sizes="(max-width: 720px) 100vw, (max-width: 1100px) 50vw, 33vw"
                    className={styles.imagem}
                  />
                </div>
                <figcaption className={styles.legenda}>{foto.legenda}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </Section>

      <CtaFinal />
    </>
  )
}
