import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import ContatoPage, { metadata } from '@/app/contato/page'
import sitemap from '@/app/sitemap'
import { EMPRESA, LINK_WHATSAPP, REGIOES_ATENDIDAS } from '@/data/empresa'
import { CRIANCAS, LIMITE_KM_DESLOCAMENTO, SINAL_RESERVA, VALIDADE_HORAS } from '@/data/planos'
import { formatPercent } from '@/utils/money'

function secao(id: string): HTMLElement {
  const elemento = document.getElementById(id)
  expect(elemento).not.toBeNull()
  return elemento as HTMLElement
}

describe('página contato', () => {
  it('abre com o WhatsApp como canal principal e o formulário como caminho alternativo', () => {
    render(<ContatoPage />)

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      'Fale com a Maná pelo WhatsApp.',
    )
    expect(screen.getByRole('link', { name: 'Chamar no WhatsApp' })).toHaveAttribute(
      'href',
      LINK_WHATSAPP,
    )
    expect(screen.getByRole('link', { name: 'Preencher o formulário' })).toHaveAttribute(
      'href',
      '#formulario',
    )
  })

  it('tem o formulário com nome acessível', () => {
    render(<ContatoPage />)

    expect(screen.getByRole('form', { name: 'Montar mensagem para o WhatsApp' })).toBeInTheDocument()
  })

  it('mostra os canais reais: WhatsApp, Instagram, cidade e regiões', () => {
    render(<ContatoPage />)

    const canais = secao('canais')
    expect(within(canais).getByRole('link', { name: EMPRESA.whatsapp })).toHaveAttribute(
      'href',
      'https://wa.me/5585992803884',
    )
    expect(within(canais).getByRole('link', { name: EMPRESA.instagram })).toHaveAttribute(
      'href',
      EMPRESA.instagramUrl,
    )
    expect(within(canais).getByText(EMPRESA.endereco)).toBeInTheDocument()
    for (const regiao of REGIOES_ATENDIDAS) {
      expect(within(canais).getByText(regiao.nome)).toBeInTheDocument()
    }
  })

  it('não mostra endereço completo, CNPJ nem e-mail, porque nada disso é público hoje', () => {
    const { container } = render(<ContatoPage />)

    expect(container.textContent).not.toMatch(/CNPJ|e-mail|@[\w.-]+\.(com|br)|\bRua\b|\bAv\.|\bAvenida\b/i)
  })

  it('a FAQ traz validade, sinal, crianças e deslocamento com os números dos dados', () => {
    render(<ContatoPage />)

    const faq = secao('faq')
    expect(within(faq).getByText(`O orçamento vale por ${VALIDADE_HORAS} horas.`)).toBeInTheDocument()
    expect(
      within(faq).getByText(`Para reservar, o sinal é de ${formatPercent(SINAL_RESERVA)} do total.`),
    ).toBeInTheDocument()
    expect(
      within(faq).getByText(
        `Crianças de 0 a ${CRIANCAS.gratisAteAnos} anos não pagam. De ${CRIANCAS.gratisAteAnos + 1} a ${CRIANCAS.metadeAteAnos} anos, pagam metade.`,
      ),
    ).toBeInTheDocument()
    expect(
      within(faq).getByText(
        `O deslocamento está incluso até ${LIMITE_KM_DESLOCAMENTO} km. Quando há acréscimo, o valor é informado no atendimento pelo WhatsApp.`,
      ),
    ).toBeInTheDocument()
  })

  it('não publica a regra das 22h nem o cento extra, que ainda não têm fonte confirmada', () => {
    const { container } = render(<ContatoPage />)

    expect(container.textContent).not.toMatch(/22h|22 horas|hora extra|cento extra|R\$ ?75/i)
  })

  it('publica metadados próprios com canonical e entra no sitemap', () => {
    expect(metadata.title).toBeTruthy()
    expect(metadata.description).toBeTruthy()
    expect(metadata.alternates?.canonical).toBe('/contato')

    const rotas = sitemap().map((rota) => rota.url)
    expect(rotas.some((url) => url.endsWith('/contato'))).toBe(true)
  })
})
