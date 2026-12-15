import Image from 'next/image'
import Link from 'next/link'
import { Eyebrow } from '@/components/Eyebrow'
import { EMPRESA, LINK_WHATSAPP, REGIOES_ATENDIDAS } from '@/data/empresa'
import styles from './styles.module.scss'

const LINKS = [
  { href: '/cardapio', label: 'Cardápio' },
  { href: '/planos', label: 'Planos' },
  { href: '/eventos', label: 'Eventos' },
  { href: '/sobre', label: 'Sobre' },
  { href: '/galeria', label: 'Galeria' },
  { href: '/contato', label: 'Contato' },
] as const

export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.brandColumn}>
          <Image src="/logo-mana.png" alt={EMPRESA.nome} width={737} height={488} sizes="160px" className={styles.logo} />
          <p className={styles.tagline}>{EMPRESA.tagline}</p>
          <p className={styles.address}>{EMPRESA.endereco}</p>
        </div>

        <nav className={styles.column} aria-label="Navegação do rodapé">
          <Eyebrow as="h2" className={styles.columnTitle}>Navegue</Eyebrow>
          <ul className={styles.list}>
            {LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className={styles.link}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.column}>
          <Eyebrow as="h2" className={styles.columnTitle}>Atendimento</Eyebrow>
          <ul className={styles.list}>
            <li>
              <a href={LINK_WHATSAPP} className={styles.link} target="_blank" rel="noopener noreferrer">
                WhatsApp {EMPRESA.whatsapp}
              </a>
            </li>
            <li>
              <a href={EMPRESA.instagramUrl} className={styles.link} target="_blank" rel="noopener noreferrer">
                Instagram {EMPRESA.instagram}
              </a>
            </li>
            <li className={styles.link}>Atendimento {EMPRESA.cidade} e região</li>
          </ul>
        </div>

        <div className={styles.column}>
          <Eyebrow as="h2" className={styles.columnTitle}>Regiões</Eyebrow>
          <ul className={styles.list}>
            {REGIOES_ATENDIDAS.map((regiao) => (
              <li key={regiao.nome} className={styles.link}>
                {regiao.nome}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className={styles.bottom}>
        <p>
          © {new Date().getFullYear()} {EMPRESA.nome}. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  )
}
