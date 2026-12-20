import Image from 'next/image'
import type { FOTOS_GALERIA } from '@/data/galeria'
import styles from './styles.module.scss'

type FotoComLegendaProps = {
  foto: (typeof FOTOS_GALERIA)[number]
}

export function FotoComLegenda({ foto }: FotoComLegendaProps) {
  return (
    <figure className={styles.figura}>
      <div className={styles.quadro}>
        <Image
          src={foto.src}
          alt={foto.alt}
          fill
          sizes="(max-width: 720px) 100vw, 50vw"
          className={styles.imagem}
        />
      </div>
      <figcaption className={styles.legenda}>{foto.legenda}</figcaption>
    </figure>
  )
}
