import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { SiteFooter } from '@/components/SiteFooter'

describe('rodapé', () => {
  it('não escreve o ano do build: a página é estática e o ano ficaria congelado', () => {
    const { container } = render(<SiteFooter />)

    expect(container.textContent).not.toMatch(/©\s*\d{4}/)
    expect(container.textContent).toContain('Todos os direitos reservados.')
  })
})
