/**
 * Monta a mensagem e o link do formulário de `/contato`.
 * Puro: número e abertura chegam por parâmetro, sem importar dados do negócio.
 */

export type MensagemContato = {
  nome: string
  tipoEvento: string
  /** Data no formato aaaa-mm-dd, como vem do `<input type="date">`. */
  data: string
  convidados: string
  bairroCidade: string
  observacoes: string
}

/** Converte `aaaa-mm-dd` em `dd/mm/aaaa`, sem passar por `Date` (que pode mudar o dia pelo fuso). */
export function formatarDataBR(iso: string): string {
  const [ano, mes, dia] = iso.split('-')
  return `${dia}/${mes}/${ano}`
}

/** Uma linha por campo preenchido. A linha de observações só entra quando há texto. */
export function montarMensagemContato(dados: MensagemContato, abertura: string): string {
  const linhas = [
    `Nome: ${dados.nome}`,
    `Evento: ${dados.tipoEvento}`,
    `Data: ${formatarDataBR(dados.data)}`,
    `Convidados: ${dados.convidados}`,
    `Bairro ou cidade: ${dados.bairroCidade}`,
  ]
  if (dados.observacoes) linhas.push(`Observações: ${dados.observacoes}`)

  return [abertura, '', ...linhas].join('\n')
}

export function montarLinkWhatsapp(numero: string, mensagem: string): string {
  return `https://wa.me/${numero}?text=${encodeURIComponent(mensagem)}`
}
