import Image from 'next/image'
import Link from 'next/link'
import { EMPRESA, LINK_WHATSAPP } from '@/data/empresa'
import styles from './styles.module.scss'

const LINKS = [
  { href: '/cardapio', label: 'Cardápio' },
  { href: '/planos', label: 'Planos' },
  { href: '/eventos', label: 'Eventos' },
  { href: '/sobre', label: 'Sobre' },
  { href: '/galeria', label: 'Galeria' },
] as const

export function SiteHeader() {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link href="/" className={styles.brand} aria-label={`${EMPRESA.nome} — página inicial`}>
          <Image src="/logo-mana.png" alt="" width={737} height={488} className={styles.logo} priority />
          <span className={styles.brandName}>{EMPRESA.nome}</span>
        </Link>
        <nav className={styles.nav} aria-label="Navegação principal">
          <ul className={styles.navList}>
            {LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className={styles.navLink}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <a
          href={LINK_WHATSAPP}
          className={styles.cta}
          target="_blank"
          rel="noopener noreferrer"
        >
          Orçar pelo WhatsApp
        </a>
      </div>
    </header>
  )
}
