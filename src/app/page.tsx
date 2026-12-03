import Link from 'next/link'
import { EMPRESA, LINK_WHATSAPP } from '@/data/empresa'
import styles from './styles.module.scss'

export default function HomePage() {
  return (
    <>
      <section className={styles.hero}>
        <p className={styles.eyebrow}>{EMPRESA.assinatura}</p>
        <h1 className={styles.title}>{EMPRESA.tagline}</h1>
        <p className={styles.lead}>{EMPRESA.descricao}</p>
        <div className={styles.actions}>
          <a href={LINK_WHATSAPP} className={styles.primaryCta} target="_blank" rel="noopener noreferrer">
            Orçar pelo WhatsApp
          </a>
          <Link href="/cardapio" className={styles.secondaryCta}>
            Ver cardápio
          </Link>
        </div>
      </section>
    </>
  )
}
