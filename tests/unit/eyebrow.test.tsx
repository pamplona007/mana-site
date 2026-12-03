import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Eyebrow } from '@/components/Eyebrow'

describe('Eyebrow', () => {
  it('aplica o rótulo editorial', () => {
    render(<Eyebrow>Rodízio em casa</Eyebrow>)

    const rotulo = screen.getByText('Rodízio em casa')
    expect(rotulo).toBeInTheDocument()
    expect(rotulo.tagName).toBe('P')
  })

  it('pode assumir o papel de título de coluna', () => {
    render(<Eyebrow as="h2">Navegue</Eyebrow>)

    expect(screen.getByRole('heading', { level: 2, name: 'Navegue' })).toBeInTheDocument()
  })
})
