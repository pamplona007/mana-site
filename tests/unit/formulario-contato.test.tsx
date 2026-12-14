import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { FormularioContato } from '@/components/FormularioContato'
import { WHATSAPP_NUMERO } from '@/data/empresa'
import { BEBIDA_LIVRE } from '@/data/planos'

function isoComDeslocamento(dias: number): string {
  const data = new Date()
  data.setDate(data.getDate() + dias)
  const mes = String(data.getMonth() + 1).padStart(2, '0')
  const dia = String(data.getDate()).padStart(2, '0')
  return `${data.getFullYear()}-${mes}-${dia}`
}

function preencherValido() {
  fireEvent.change(screen.getByLabelText('Nome'), { target: { value: 'Ana Souza' } })
  fireEvent.change(screen.getByLabelText('Tipo de evento'), { target: { value: 'Aniversário' } })
  fireEvent.change(screen.getByLabelText('Data do evento'), {
    target: { value: isoComDeslocamento(30) },
  })
  fireEvent.change(screen.getByLabelText('Número de convidados'), { target: { value: '30' } })
  fireEvent.change(screen.getByLabelText('Bairro ou cidade'), {
    target: { value: 'Messejana, Fortaleza' },
  })
  fireEvent.change(screen.getByLabelText(/Observações/), {
    target: { value: 'Duas crianças de 4 e 7 anos.' },
  })
}

function enviar() {
  fireEvent.click(screen.getByRole('button', { name: 'Confirmar e abrir no WhatsApp' }))
}

afterEach(() => {
  vi.restoreAllMocks()
})

describe('formulário de contato', () => {
  it('rotula cada campo e não pede e-mail nem telefone', () => {
    render(<FormularioContato />)

    expect(screen.getByLabelText('Nome')).toBeInTheDocument()
    expect(screen.getByLabelText('Tipo de evento')).toBeInTheDocument()
    expect(screen.getByLabelText('Data do evento')).toBeInTheDocument()
    expect(screen.getByLabelText('Número de convidados')).toBeInTheDocument()
    expect(screen.getByLabelText('Bairro ou cidade')).toBeInTheDocument()
    expect(screen.getByLabelText(/Observações/)).toBeInTheDocument()
    expect(screen.queryByLabelText(/e-mail|telefone/i)).not.toBeInTheDocument()
  })

  it('avisa que a mensagem só abre no WhatsApp e que nada vai para o site', () => {
    render(<FormularioContato />)

    expect(
      screen.getByText('Você vai confirmar e enviar pelo WhatsApp. Nenhum dado é enviado para o site.'),
    ).toBeInTheDocument()
  })

  it('a data mínima é hoje, para não montar pedido com data já passada', () => {
    render(<FormularioContato />)

    expect(screen.getByLabelText('Data do evento')).toHaveAttribute('min', isoComDeslocamento(0))
  })

  it('dá o mínimo da Ilha de pizzas como dica no campo de convidados', () => {
    render(<FormularioContato />)

    expect(screen.getByLabelText('Número de convidados')).toHaveAccessibleDescription(
      `Para a Ilha de pizzas, o mínimo é de ${BEBIDA_LIVRE.minimoConvidados} convidados.`,
    )
  })

  it('mantém a região de status no DOM desde o início, vazia até o envio', () => {
    render(<FormularioContato />)

    expect(screen.getByRole('status')).toBeEmptyDOMElement()
  })

  it('mostra os erros em português ao enviar em branco, sem abrir o WhatsApp', async () => {
    const abrir = vi.spyOn(window, 'open').mockImplementation(() => null)
    render(<FormularioContato />)

    enviar()

    expect(await screen.findByText('Informe seu nome.')).toBeInTheDocument()
    expect(screen.getByLabelText('Nome')).toHaveAttribute('aria-invalid', 'true')
    expect(screen.getByLabelText('Nome')).toHaveAccessibleDescription('Informe seu nome.')
    expect(abrir).not.toHaveBeenCalled()
  })

  it('com os dados válidos, abre o wa.me com a mensagem preenchida', async () => {
    const abrir = vi.spyOn(window, 'open').mockImplementation(() => null)
    render(<FormularioContato />)

    preencherValido()
    enviar()

    await waitFor(() => expect(abrir).toHaveBeenCalledTimes(1))

    const [url, alvo, janela] = abrir.mock.calls[0] ?? []
    expect(String(url).startsWith(`https://wa.me/${WHATSAPP_NUMERO}?text=`)).toBe(true)
    expect(alvo).toBe('_blank')
    expect(janela).toBe('noopener,noreferrer')

    const texto = new URL(String(url)).searchParams.get('text') ?? ''
    expect(texto).toContain('Nome: Ana Souza')
    expect(texto).toContain('Evento: Aniversário')
    expect(texto).toContain(`Data: ${formatarDataDoTeste(isoComDeslocamento(30))}`)
    expect(texto).toContain('Convidados: 30')
    expect(texto).toContain('Bairro ou cidade: Messejana, Fortaleza')
    expect(texto).toContain('Observações: Duas crianças de 4 e 7 anos.')
  })

  it('depois do envio, oferece o link direto caso a aba do WhatsApp não tenha aberto', async () => {
    vi.spyOn(window, 'open').mockImplementation(() => null)
    render(<FormularioContato />)

    preencherValido()
    enviar()

    const link = await screen.findByRole('link', { name: 'Abrir o WhatsApp de novo' })
    expect(link).toHaveAttribute('href', expect.stringMatching(/^https:\/\/wa\.me\/5585992803884\?text=/))
  })

  it('apaga o link de reserva quando algum campo muda, para não reenviar a mensagem antiga', async () => {
    vi.spyOn(window, 'open').mockImplementation(() => null)
    render(<FormularioContato />)

    preencherValido()
    enviar()
    await screen.findByRole('link', { name: 'Abrir o WhatsApp de novo' })

    fireEvent.change(screen.getByLabelText('Número de convidados'), { target: { value: '40' } })

    expect(screen.queryByRole('link', { name: 'Abrir o WhatsApp de novo' })).not.toBeInTheDocument()
    expect(screen.getByRole('status')).toBeEmptyDOMElement()
  })
})

function formatarDataDoTeste(iso: string): string {
  const [ano, mes, dia] = iso.split('-')
  return `${dia}/${mes}/${ano}`
}
