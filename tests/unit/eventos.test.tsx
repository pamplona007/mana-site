import { fireEvent, render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import EventosPage, { metadata } from '@/app/eventos/page'
import sitemap from '@/app/sitemap'
import { LINK_WHATSAPP_EVENTO, REGIOES_ATENDIDAS } from '@/data/empresa'
import {
  BARRACAS_ILHA,
  BEBIDA_LIVRE,
  CONVIDADOS_ATE_PISO,
  EQUIPE_ILHA,
  PACOTES_ILHA,
  PRECOS_ILHA,
  totalBebidaLivre,
} from '@/data/planos'
import { formatBRL } from '@/utils/money'

function secao(id: string) {
  const elemento = document.getElementById(id)
  expect(elemento).not.toBeNull()
  return elemento as HTMLElement
}

describe('regra da bebida livre da Ilha', () => {
  it('parte dos valores da tabela de preços', () => {
    expect(BEBIDA_LIVRE.porConvidado).toBe(PRECOS_ILHA.itens.bebidaLivrePorConvidado)
    expect(BEBIDA_LIVRE.minimoConvidados).toBe(PRECOS_ILHA.itens.bebidaLivreMinimoConvidados)
    expect(BEBIDA_LIVRE.piso).toBe(PRECOS_ILHA.itens.bebidaLivreMinimo)
  })

  it('não cota valor abaixo do mínimo de convidados', () => {
    expect(totalBebidaLivre(0)).toBeNull()
    expect(totalBebidaLivre(10)).toBeNull()
    expect(totalBebidaLivre(19)).toBeNull()
  })

  it('aplica o piso do mínimo até o limite do piso', () => {
    expect(CONVIDADOS_ATE_PISO).toBe(37)
    expect(totalBebidaLivre(20)).toBe(BEBIDA_LIVRE.piso)
    expect(totalBebidaLivre(CONVIDADOS_ATE_PISO)).toBe(BEBIDA_LIVRE.piso)
  })

  it('cobra por convidado quando a conta supera o piso', () => {
    expect(totalBebidaLivre(CONVIDADOS_ATE_PISO + 1)).toBe(
      (CONVIDADOS_ATE_PISO + 1) * BEBIDA_LIVRE.porConvidado,
    )
    expect(totalBebidaLivre(100)).toBe(800)
  })
})

describe('página de eventos', () => {
  it('abre com a Ilha de pizzas no h1', () => {
    render(<EventosPage />)

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/Ilha de pizzas/i)
  })

  it('não usa foto de evento: a estrutura é uma ilustração rotulada', () => {
    const { container } = render(<EventosPage />)

    expect(container.querySelectorAll('img')).toHaveLength(0)
    expect(screen.getByRole('img', { name: /Ilustração da estrutura/i })).toBeInTheDocument()
    expect(screen.getByText(/não é foto de um evento real/i)).toBeInTheDocument()
  })

  it('lista as três barracas com capacidade e preço de estrutura', () => {
    render(<EventosPage />)

    const cards = within(secao('barracas')).getAllByRole('article')
    expect(cards).toHaveLength(BARRACAS_ILHA.length)

    BARRACAS_ILHA.forEach((barraca, indice) => {
      const card = cards[indice]
      expect(card).toBeDefined()
      if (!card) return
      expect(within(card).getByText(String(barraca.convidados))).toBeInTheDocument()
      expect(within(card).getByText(formatBRL(barraca.preco))).toBeInTheDocument()
    })
  })

  it('mostra a equipe como item opcional, com as três funções', () => {
    render(<EventosPage />)

    const equipe = secao('barracas')
    expect(within(equipe).getByText('Equipe opcional')).toBeInTheDocument()

    for (const funcao of EQUIPE_ILHA) {
      expect(within(equipe).getByText(funcao.funcao)).toBeInTheDocument()
      expect(funcao.preco).toBe(PRECOS_ILHA.itens[funcao.id])
      expect(within(equipe).getAllByText(formatBRL(funcao.preco)).length).toBeGreaterThan(0)
    }
  })

  it('explica o por convidado, o mínimo de convidados e o piso', () => {
    render(<EventosPage />)

    const bebida = secao('bebida')
    expect(within(bebida).getAllByText(formatBRL(BEBIDA_LIVRE.porConvidado)).length).toBeGreaterThan(0)
    expect(within(bebida).getAllByText(String(BEBIDA_LIVRE.minimoConvidados)).length).toBeGreaterThan(0)
    expect(within(bebida).getAllByText(formatBRL(BEBIDA_LIVRE.piso)).length).toBeGreaterThan(0)
  })

  it('a calculadora começa no piso e responde ao número digitado', () => {
    render(<EventosPage />)

    const campo = screen.getByLabelText('Número de convidados')
    const resultado = screen.getByText('Bebida livre no evento').parentElement as HTMLElement

    expect(within(resultado).getByText(formatBRL(BEBIDA_LIVRE.piso))).toBeInTheDocument()

    fireEvent.change(campo, { target: { value: '40' } })
    expect(within(resultado).getByText('R$ 320,00')).toBeInTheDocument()

    fireEvent.change(campo, { target: { value: '120' } })
    expect(within(resultado).getByText('R$ 960,00')).toBeInTheDocument()
  })

  it('permite apagar o campo sem virar 1 e não cota abaixo do mínimo', () => {
    render(<EventosPage />)

    const campo = screen.getByLabelText('Número de convidados') as HTMLInputElement
    const resultado = screen.getByText('Bebida livre no evento').parentElement as HTMLElement

    fireEvent.change(campo, { target: { value: '' } })
    expect(campo.value).toBe('')
    expect(within(resultado).getByText('—')).toBeInTheDocument()
    expect(within(resultado).getByText(/mínimo é de 20 convidados/i)).toBeInTheDocument()
    expect(within(resultado).queryByText(formatBRL(BEBIDA_LIVRE.piso))).not.toBeInTheDocument()

    // Regressão do F1: depois de limpar, digitar 5 tem de virar 5 — não 15.
    fireEvent.change(campo, { target: { value: '5' } })
    expect(campo.value).toBe('5')
    expect(within(resultado).getByText('—')).toBeInTheDocument()

    fireEvent.blur(campo)
    expect(campo.value).toBe(String(BEBIDA_LIVRE.minimoConvidados))
    expect(within(resultado).getByText(formatBRL(BEBIDA_LIVRE.piso))).toBeInTheDocument()
  })

  it('mostra os pacotes com o valor de src/data', () => {
    render(<EventosPage />)

    const secaoPacotes = secao('pacotes')
    for (const pacote of PACOTES_ILHA) {
      expect(within(secaoPacotes).getByRole('heading', { level: 3, name: pacote.nome })).toBeInTheDocument()
      expect(within(secaoPacotes).getByText(formatBRL(pacote.preco))).toBeInTheDocument()
      expect(pacote.preco).toBe(PRECOS_ILHA.pacotes[pacote.id])
    }
  })

  it('lista as regiões atendidas com o deslocamento por evento', () => {
    render(<EventosPage />)

    const deslocamento = secao('deslocamento')
    for (const regiao of REGIOES_ATENDIDAS) {
      expect(within(deslocamento).getByText(regiao.nome)).toBeInTheDocument()
      expect(within(deslocamento).getByText(formatBRL(regiao.deslocamento))).toBeInTheDocument()
    }
    expect(within(deslocamento).getAllByText('por evento')).toHaveLength(REGIOES_ATENDIDAS.length)
  })

  it('as ações primárias levam ao WhatsApp com contexto de evento', () => {
    render(<EventosPage />)

    const ctas = screen.getAllByRole('link', { name: 'Orçar meu evento' })
    expect(ctas).toHaveLength(2)
    for (const cta of ctas) {
      expect(cta).toHaveAttribute('href', LINK_WHATSAPP_EVENTO)
      expect(cta).toHaveAttribute('target', '_blank')
    }
    expect(LINK_WHATSAPP_EVENTO).toContain('evento')
  })

  it('publica metadados próprios e a rota no sitemap', () => {
    expect(metadata.title).toBeTruthy()
    expect(metadata.description).toBeTruthy()
    expect(metadata.alternates?.canonical).toBe('/eventos')

    const rotas = sitemap().map((rota) => rota.url)
    expect(rotas.some((url) => url.endsWith('/eventos'))).toBe(true)
  })
})
