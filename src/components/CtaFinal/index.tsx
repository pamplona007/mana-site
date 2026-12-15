import { Button } from '@/components/Button'
import { Container } from '@/components/Container'
import { Eyebrow } from '@/components/Eyebrow'
import { EMPRESA, LINK_WHATSAPP } from '@/data/empresa'
import styles from './styles.module.scss'

export function CtaFinal() {
  return (
    <section className={styles.cta} aria-labelledby="cta-final-title">
      <div className={styles.glow} aria-hidden="true" />
      <Container size="max" className={styles.inner}>
        <Eyebrow tom="acento">Vamos combinar</Eyebrow>
        <h2 id="cta-final-title" className={styles.titulo}>
          Sua próxima roda de pizza começa no WhatsApp
        </h2>
        <p className={styles.texto}>
          Conte quantas pessoas, a data e o bairro. A gente monta o orçamento e manda o PDF por lá.
        </p>
        <div className={styles.acoes}>
          <Button href={LINK_WHATSAPP} variant="primary" size="lg">
            Orçar pelo WhatsApp
          </Button>
          <Button href="/contato#formulario" variant="ghost" size="lg">
            Preencher os dados antes
          </Button>
        </div>
        <p className={styles.numero}>
          WhatsApp <span className={styles.numeroValor}>{EMPRESA.whatsapp}</span>
        </p>
      </Container>
    </section>
  )
}
