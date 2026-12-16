import { fireEvent, render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import EventosPage, { metadata } from '@/app/eventos/page'
import sitemap from '@/app/sitemap'
import { LINK_WHATSAPP_EVENTO, REGIOES_ATENDIDAS } from '@/data/empresa'
import {
  BARRACAS_ILHA,
  BEBIDA_LIVRE,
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
    expect(BEBIDA_LIVRE.valorAteMinimo).toBe(PRECOS_ILHA.itens.bebidaLivreMinimo)
  })

  it('não cota valor abaixo do mínimo de convidados', () => {
    expect(totalBebidaLivre(0)).toBeNull()
    expect(totalBebidaLivre(10)).toBeNull()
    expect(totalBebidaLivre(19)).toBeNull()
  })

  it('cobra R$ 300,00 para 20 convidados', () => {
    expect(totalBebidaLivre(20)).toBe(300)
  })

  it('soma R$ 8,00 por convidado acima de 20', () => {
    expect(totalBebidaLivre(21)).toBe(308)
    expect(totalBebidaLivre(38)).toBe(444)
    expect(totalBebidaLivre(40)).toBe(460)
    expect(totalBebidaLivre(120)).toBe(1100)
  })

  it('arredonda a quantidade para baixo, sem contar fração de convidado', () => {
    expect(totalBebidaLivre(40.7)).toBe(460)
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
    expect(screen.getByText('Ilustração da barraca.')).toBeInTheDocument()
  })

  it('não diz "piso" em nenhum ponto da página', () => {
    const { container } = render(<EventosPage />)

    expect(container.textContent).not.toMatch(/piso/i)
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

  it('o pilar da equipe diz que ela entra no orçamento, com a lista de funções no meio da frase', () => {
    render(<EventosPage />)

    expect(
      within(secao('ilha')).getByText(
        'Se quiser, a equipe entra no orçamento: pizzaiolo, ajudante e garçom, cada um com seu preço.',
      ),
    ).toBeInTheDocument()
  })

  it('a FAQ da equipe usa as funções em minúscula no meio da frase', () => {
    render(<EventosPage />)

    expect(
      within(secao('faq')).getByText(
        'Não. A equipe é opcional, com preço por função: pizzaiolo R$ 150,00, ajudante R$ 100,00 e garçom R$ 150,00.',
      ),
    ).toBeInTheDocument()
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

  it('a bebida livre mostra o valor para 20 convidados e o que cada convidado a mais custa', () => {
    render(<EventosPage />)

    const regras = secao('bebida').querySelector('dl') as HTMLElement
    expect(regras).not.toBeNull()
    expect(within(regras).getByText('20 convidados')).toBeInTheDocument()
    expect(within(regras).queryByText(/até/i)).not.toBeInTheDocument()
    expect(within(regras).getByText(formatBRL(BEBIDA_LIVRE.valorAteMinimo))).toBeInTheDocument()
    expect(within(regras).getByText('Cada convidado a mais')).toBeInTheDocument()
    expect(within(regras).getByText(formatBRL(BEBIDA_LIVRE.porConvidado))).toBeInTheDocument()
  })

  it('diz que o evento precisa de no mínimo 20 convidados', () => {
    render(<EventosPage />)

    expect(
      within(secao('bebida')).getByText('Para contratar, o evento precisa de no mínimo 20 convidados.'),
    ).toBeInTheDocument()
  })

  it('a FAQ da bebida livre traz a regra por extenso', () => {
    render(<EventosPage />)

    expect(
      within(secao('faq')).getByText(
        'R$ 300,00 para 20 convidados e R$ 8,00 por convidado a mais. O mínimo é de 20 convidados.',
      ),
    ).toBeInTheDocument()
  })

  it('a calculadora começa em 20 convidados, com o valor para 20 convidados', () => {
    render(<EventosPage />)

    const resultado = screen.getByText('Bebida livre no evento').parentElement as HTMLElement

    expect(within(resultado).getByText(formatBRL(BEBIDA_LIVRE.valorAteMinimo))).toBeInTheDocument()
    expect(within(resultado).getByText('Valor para 20 convidados.')).toBeInTheDocument()
  })

  it('o pilar de estrutura diz só os tamanhos, sem repetir que a barraca é montada', () => {
    render(<EventosPage />)

    expect(
      within(secao('ilha')).getByText('Tamanhos para 50, 80 e 120 convidados.'),
    ).toBeInTheDocument()
  })

  it('a descrição acessível da ilustração descreve o desenho, sem negar que é foto', () => {
    const { container } = render(<EventosPage />)

    expect(container.querySelector('desc')?.textContent ?? '').not.toMatch(/foto/i)
  })

  it('a calculadora mostra a soma: R$ 300,00 mais R$ 8,00 por convidado acima de 20', () => {
    render(<EventosPage />)

    const campo = screen.getByLabelText('Número de convidados')
    const resultado = screen.getByText('Bebida livre no evento').parentElement as HTMLElement

    fireEvent.change(campo, { target: { value: '40' } })
    expect(within(resultado).getByText('R$ 460,00')).toBeInTheDocument()
    expect(within(resultado).getByText('R$ 300,00 + 20 × R$ 8,00')).toBeInTheDocument()

    fireEvent.change(campo, { target: { value: '120' } })
    expect(within(resultado).getByText('R$ 1.100,00')).toBeInTheDocument()
    expect(within(resultado).getByText('R$ 300,00 + 100 × R$ 8,00')).toBeInTheDocument()
  })

  it('permite apagar o campo sem virar 1 e não cota abaixo do mínimo', () => {
    render(<EventosPage />)

    const campo = screen.getByLabelText('Número de convidados') as HTMLInputElement
    const resultado = screen.getByText('Bebida livre no evento').parentElement as HTMLElement

    fireEvent.change(campo, { target: { value: '' } })
    expect(campo.value).toBe('')
    expect(within(resultado).getByText('—')).toBeInTheDocument()
    expect(within(resultado).getByText(/mínimo é de 20 convidados/i)).toBeInTheDocument()
    expect(within(resultado).queryByText(formatBRL(BEBIDA_LIVRE.valorAteMinimo))).not.toBeInTheDocument()

    // Regressão do F1: depois de limpar, digitar 5 tem de virar 5 — não 15.
    fireEvent.change(campo, { target: { value: '5' } })
    expect(campo.value).toBe('5')
    expect(within(resultado).getByText('—')).toBeInTheDocument()

    fireEvent.blur(campo)
    expect(campo.value).toBe(String(BEBIDA_LIVRE.minimoConvidados))
    expect(within(resultado).getByText(formatBRL(BEBIDA_LIVRE.valorAteMinimo))).toBeInTheDocument()
  })

  it('anuncia valor e motivo juntos na região viva da calculadora', () => {
    render(<EventosPage />)

    const campo = screen.getByLabelText('Número de convidados')
    const resultado = screen.getByText('Bebida livre no evento').parentElement as HTMLElement

    expect(resultado).toHaveAttribute('aria-live', 'polite')
    expect(resultado).toHaveAttribute('aria-atomic', 'true')

    fireEvent.change(campo, { target: { value: '5' } })
    expect(resultado).toHaveTextContent('—')
    expect(resultado).toHaveTextContent('O mínimo é de 20 convidados.')

    // Só o container é região viva: o valor não anuncia sozinho e em duplicidade.
    expect(within(resultado).getByText('—')).not.toHaveAttribute('aria-live')
  })

  it('mostra os pacotes com o valor de src/data', () => {
    render(<EventosPage />)

    const secaoPacotes = secao('pacotes')
    for (const pacote of PACOTES_ILHA) {
      expect(within(secaoPacotes).getByRole('heading', { level: 3, name: pacote.nome })).toBeInTheDocument()
      expect(within(secaoPacotes).getByText(formatBRL(pacote.preco))).toBeInTheDocument()
    }
  })

  it('a pizza por unidade não promete sabores premium: a afirmação não tem fonte em docs/PESQUISA.md', () => {
    render(<EventosPage />)

    expect(secao('ilha')).not.toHaveTextContent('incluindo os premium')
    expect(secao('ilha')).toHaveTextContent(`Cada pizza custa ${formatBRL(PRECOS_ILHA.itens.pizza)}.`)
  })

  it('a FAQ de sabores não promete o cardápio completo: os premium não têm fonte em docs/PESQUISA.md', () => {
    render(<EventosPage />)

    const faq = secao('faq')
    expect(faq).not.toHaveTextContent('cardápio completo')
    expect(faq).not.toHaveTextContent('incluindo os premium')
    expect(within(faq).getByRole('link', { name: 'cardápio' })).toHaveAttribute('href', '/cardapio')
    expect(faq).toHaveTextContent(`Cada pizza custa ${formatBRL(PRECOS_ILHA.itens.pizza)}.`)
  })

  it('lista as regiões atendidas sem valor, com aviso de acréscimo', () => {
    render(<EventosPage />)

    const deslocamento = secao('deslocamento')
    for (const regiao of REGIOES_ATENDIDAS) {
      expect(within(deslocamento).getByText(regiao.nome)).toBeInTheDocument()
    }
    expect(deslocamento).not.toHaveTextContent('R$')
    expect(
      within(deslocamento).getByText('Pode haver acréscimo de deslocamento, combinado no WhatsApp.'),
    ).toBeInTheDocument()
  })

  it('a FAQ do deslocamento diz que o valor é informado no atendimento, sem repetir as regiões', () => {
    render(<EventosPage />)

    const faq = secao('faq')
    expect(
      within(faq).getByText(
        'Depende do local. Quando há acréscimo, o valor é informado no atendimento pelo WhatsApp.',
      ),
    ).toBeInTheDocument()
    expect(within(faq).queryByText(/Fortaleza/)).not.toBeInTheDocument()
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
