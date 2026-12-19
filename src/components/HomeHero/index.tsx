import Image from 'next/image'
import { Button } from '@/components/Button'
import { Container } from '@/components/Container'
import { Eyebrow } from '@/components/Eyebrow'
import { fotoPorArquivo } from '@/data/galeria'
import { EMPRESA, LINK_WHATSAPP } from '@/data/empresa'
import styles from './styles.module.scss'

const FOTO_DESTAQUE = fotoPorArquivo('/images/pizza-premium.jpg')

export function HomeHero() {
  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.atmosphere} aria-hidden="true" />
      <Container size="wide" className={styles.inner}>
        <div className={styles.copy}>
          <Eyebrow tom="acento">{EMPRESA.assinatura}</Eyebrow>
          <h1 id="hero-title" className={styles.title}>
            {EMPRESA.tagline}
          </h1>
          <p className={styles.lead}>{EMPRESA.descricao}</p>
          <div className={styles.actions}>
            <Button href={LINK_WHATSAPP} variant="primary" size="lg">
              Orçar pelo WhatsApp
            </Button>
            <Button href="/cardapio" variant="secondary" size="lg">
              Ver cardápio
            </Button>
          </div>
          <p className={styles.note}>
            Atendimento em {EMPRESA.cidade} e região. Orçamento montado por um atendente, direto no seu WhatsApp.
          </p>
        </div>

        <figure className={styles.media}>
          <div className={styles.frame}>
            <Image
              src={FOTO_DESTAQUE.src}
              alt={FOTO_DESTAQUE.alt}
              fill
              preload
              sizes="(max-width: 900px) 100vw, 46vw"
              className={styles.image}
            />
          </div>
          <figcaption className={styles.caption}>
            Massa de longa maturação, fermentada à frio.
          </figcaption>
        </figure>
      </Container>
    </section>
  )
}
