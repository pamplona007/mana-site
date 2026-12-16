import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { SiteHeader } from '@/components/SiteHeader'

vi.mock('next/navigation', () => ({ usePathname: () => '/' }))

describe('menu mobile do header', () => {
  it('deixa inerte o header do site, e não outro <header> que venha antes dele no documento', () => {
    render(
      <>
        <header data-testid="cartao">Cartão de um plano</header>
        <SiteHeader />
      </>,
    )

    fireEvent.click(screen.getByRole('button', { name: 'Abrir menu' }))

    const botaoDoHeader = document.querySelector('button[aria-controls="menu-mobile"]')
    const siteHeader = botaoDoHeader?.closest('header')
    expect(siteHeader).not.toBeNull()
    expect(siteHeader).toHaveProperty('inert', true)
    expect(screen.getByTestId('cartao')).not.toHaveProperty('inert', true)
  })
})
