import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Button } from '@/components/Button'

describe('Button', () => {
  it('renderiza um link quando recebe href interno', () => {
    render(<Button href="/cardapio">Ver cardápio</Button>)

    const link = screen.getByRole('link', { name: 'Ver cardápio' })
    expect(link).toHaveAttribute('href', '/cardapio')
    expect(link.tagName).toBe('A')
  })

  it('renderiza um link externo com target seguro', () => {
    render(<Button href="https://wa.me/5585992803884">WhatsApp</Button>)

    const link = screen.getByRole('link', { name: 'WhatsApp' })
    expect(link).toHaveAttribute('href', 'https://wa.me/5585992803884')
    expect(link).toHaveAttribute('target', '_blank')
    expect(link).toHaveAttribute('rel', 'noopener noreferrer')
  })

  it('renderiza um botão quando não recebe href', () => {
    render(<Button>Enviar</Button>)

    const botao = screen.getByRole('button', { name: 'Enviar' })
    expect(botao.tagName).toBe('BUTTON')
  })
})
