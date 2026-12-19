'use client'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { IconMenu2, IconX } from '@tabler/icons-react'
import { useEffect, useRef, useState } from 'react'
import { Button } from '@/components/Button'
import { Container } from '@/components/Container'
import { EMPRESA, LINK_WHATSAPP } from '@/data/empresa'
import styles from './styles.module.scss'

const LINKS = [
  { href: '/cardapio', label: 'Cardápio' },
  { href: '/planos', label: 'Planos' },
  { href: '/eventos', label: 'Eventos' },
  { href: '/sobre', label: 'Sobre' },
  { href: '/galeria', label: 'Galeria' },
  { href: '/contato', label: 'Contato' },
] as const

const FOCAVEIS = 'a[href], button:not([disabled])'

export function SiteHeader() {
  const pathname = usePathname()
  const [aberto, setAberto] = useState(false)
  const drawerRef = useRef<HTMLDivElement>(null)
  const cabecalhoRef = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!aberto) return

    const anterior = document.activeElement as HTMLElement | null
    const drawer = drawerRef.current
    const header = cabecalhoRef.current
    const main = document.querySelector('main')
    const footer = document.querySelector('footer')
    const focaveis = drawer?.querySelectorAll<HTMLElement>(FOCAVEIS)
    focaveis?.[0]?.focus()
    document.body.style.overflow = 'hidden'
    // aria-modal: tudo fora do diálogo fica inerte, inclusive o header e o botão de abrir.
    if (header) header.inert = true
    if (main) main.inert = true
    if (footer) footer.inert = true

    function aoTeclar(evento: KeyboardEvent) {
      if (evento.key === 'Escape') {
        evento.preventDefault()
        setAberto(false)
        return
      }

      if (evento.key !== 'Tab' || !drawer) return

      const nodes = Array.from(drawer.querySelectorAll<HTMLElement>(FOCAVEIS))
      const primeiro = nodes[0]
      const ultimo = nodes[nodes.length - 1]
      if (!primeiro || !ultimo) return

      if (evento.shiftKey && document.activeElement === primeiro) {
        evento.preventDefault()
        ultimo.focus()
      } else if (!evento.shiftKey && document.activeElement === ultimo) {
        evento.preventDefault()
        primeiro.focus()
      }
    }

    document.addEventListener('keydown', aoTeclar)

    return () => {
      document.removeEventListener('keydown', aoTeclar)
      document.body.style.overflow = ''
      if (header) header.inert = false
      if (main) main.inert = false
      if (footer) footer.inert = false
      anterior?.focus()
    }
  }, [aberto])

  return (
    <>
      <header ref={cabecalhoRef} className={styles.header}>
        <Container size="wide" className={styles.inner}>
          <Link
            href="/"
            className={styles.brand}
            aria-label={`${EMPRESA.nome} — página inicial`}
            onClick={() => setAberto(false)}
          >
            <Image src="/logo-mana.png" alt="" width={737} height={488} sizes="40px" className={styles.logo} />
            <span className={styles.brandName}>{EMPRESA.nome}</span>
          </Link>

          <nav className={styles.desktopNav} aria-label="Navegação principal">
            <ul className={styles.navList}>
              {LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={styles.navLink}
                    aria-current={pathname === link.href ? 'page' : undefined}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className={styles.actions}>
            <Button href={LINK_WHATSAPP} variant="primary" size="sm">
              Orçar pelo WhatsApp
            </Button>
            <button
              type="button"
              className={styles.menuButton}
              aria-label={aberto ? 'Fechar menu' : 'Abrir menu'}
              aria-expanded={aberto}
              aria-controls="menu-mobile"
              onClick={() => setAberto((valor) => !valor)}
            >
              {aberto ? <IconX size={22} stroke={1.8} aria-hidden /> : <IconMenu2 size={22} stroke={1.8} aria-hidden />}
            </button>
          </div>
        </Container>
      </header>

      <div className={styles.backdrop} data-open={aberto} onClick={() => setAberto(false)} aria-hidden="true" />

      <div
        id="menu-mobile"
        ref={drawerRef}
        className={styles.drawer}
        data-open={aberto}
        role="dialog"
        aria-modal="true"
        aria-label="Menu de navegação"
        inert={!aberto}
      >
        <div className={styles.drawerTopo}>
          <button type="button" className={styles.fechar} aria-label="Fechar menu" onClick={() => setAberto(false)}>
            <IconX size={22} stroke={1.8} aria-hidden />
          </button>
        </div>
        <nav aria-label="Navegação móvel">
          <ul className={styles.drawerList}>
            {LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={styles.drawerLink}
                  aria-current={pathname === link.href ? 'page' : undefined}
                  onClick={() => setAberto(false)}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <Button href={LINK_WHATSAPP} variant="primary" size="lg" fullWidth>
          Orçar pelo WhatsApp
        </Button>
      </div>
    </>
  )
}
