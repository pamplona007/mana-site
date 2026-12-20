import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { FotoComLegenda } from '@/components/FotoComLegenda'
import { fotoPorArquivo } from '@/data/galeria'

describe('componente FotoComLegenda', () => {
  it('mostra a foto com o alt da galeria e a legenda embaixo, numa figura', () => {
    const foto = fotoPorArquivo('/images/pizza-artesao.jpg')
    render(<FotoComLegenda foto={foto} />)

    const figura = screen.getByRole('figure')
    expect(within(figura).getByRole('img', { name: foto.alt })).toBeInTheDocument()
    expect(within(figura).getByText(foto.legenda)).toBeInTheDocument()
  })

  it('carrega a foto sob demanda, porque ela fica abaixo da dobra', () => {
    render(<FotoComLegenda foto={fotoPorArquivo('/images/preparo-maos-molho-carne.jpg')} />)

    expect(screen.getByRole('img')).toHaveAttribute('loading', 'lazy')
  })
})
