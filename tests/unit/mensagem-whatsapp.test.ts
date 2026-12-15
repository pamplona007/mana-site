import { describe, expect, it } from 'vitest'
import { formatarDataBR, montarLinkWhatsapp, montarMensagemContato } from '@/utils/whatsapp'

const ABERTURA = 'Olá! Vim pelo site da Maná Pizzas & Eventos e quero um orçamento.'
const NUMERO = '5585992803884'

const PEDIDO = {
  nome: 'Ana Souza',
  tipoEvento: 'Aniversário',
  data: '2026-12-20',
  convidados: '30',
  bairroCidade: 'Messejana, Fortaleza',
  observacoes: 'Duas crianças de 4 e 7 anos.',
}

describe('formatarDataBR', () => {
  it('converte aaaa-mm-dd em dd/mm/aaaa sem mudar o dia', () => {
    expect(formatarDataBR('2026-12-20')).toBe('20/12/2026')
    expect(formatarDataBR('2027-01-01')).toBe('01/01/2027')
  })
})

describe('montarMensagemContato', () => {
  it('abre com a saudação e traz cada campo preenchido, um por linha', () => {
    expect(montarMensagemContato(PEDIDO, ABERTURA)).toBe(
      [
        ABERTURA,
        '',
        'Nome: Ana Souza',
        'Evento: Aniversário',
        'Data: 20/12/2026',
        'Convidados: 30',
        'Bairro ou cidade: Messejana, Fortaleza',
        'Observações: Duas crianças de 4 e 7 anos.',
      ].join('\n'),
    )
  })

  it('omite a linha de observações quando o campo fica vazio', () => {
    const mensagem = montarMensagemContato({ ...PEDIDO, observacoes: '' }, ABERTURA)

    expect(mensagem).not.toContain('Observações')
    expect(mensagem.split('\n').at(-1)).toBe('Bairro ou cidade: Messejana, Fortaleza')
  })
})

describe('montarLinkWhatsapp', () => {
  it('monta o link wa.me com o número e a mensagem codificada', () => {
    expect(montarLinkWhatsapp(NUMERO, 'Olá, 30 convidados & pizza?')).toBe(
      'https://wa.me/5585992803884?text=Ol%C3%A1%2C%2030%20convidados%20%26%20pizza%3F',
    )
  })

  it('preserva as quebras de linha e os dois-pontos ao ler o parâmetro de volta', () => {
    const mensagem = montarMensagemContato(PEDIDO, ABERTURA)
    const link = new URL(montarLinkWhatsapp(NUMERO, mensagem))

    expect(link.origin + link.pathname).toBe(`https://wa.me/${NUMERO}`)
    expect(link.searchParams.get('text')).toBe(mensagem)
  })
})
