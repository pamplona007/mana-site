import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { PriceTag } from '@/components/PriceTag'

describe('PriceTag', () => {
  it('formata o valor em pt-BR', () => {
    render(<PriceTag valor={117.6} />)

    expect(screen.getByText('R$ 117,60')).toBeInTheDocument()
  })

  it('mostra o rótulo e o valor parcelado quando recebe parcelas', () => {
    render(<PriceTag valor={117.6} rotulo="à vista no Pix" parcelas={10} />)

    expect(screen.getByText('à vista no Pix')).toBeInTheDocument()
    expect(screen.getByText('R$ 117,60')).toBeInTheDocument()
    expect(screen.getByText('ou 10× de R$ 11,76')).toBeInTheDocument()
  })
})
