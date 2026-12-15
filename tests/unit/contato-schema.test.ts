import { describe, expect, it } from 'vitest'
import { TIPOS_EVENTO, contatoSchema } from '@/schemas/contato'

/** Data ISO (aaaa-mm-dd) do dia local somado a `dias`, calculada na hora do teste. */
function isoComDeslocamento(dias: number): string {
  const data = new Date()
  data.setDate(data.getDate() + dias)
  const mes = String(data.getMonth() + 1).padStart(2, '0')
  const dia = String(data.getDate()).padStart(2, '0')
  return `${data.getFullYear()}-${mes}-${dia}`
}

const VALIDO = {
  nome: 'Ana Souza',
  tipoEvento: 'Aniversário',
  data: isoComDeslocamento(30),
  convidados: '30',
  bairroCidade: 'Messejana, Fortaleza',
  observacoes: '',
}

/** Primeira mensagem de erro de cada campo, para checar o texto que o usuário lê. */
function primeiroErro(entrada: Record<string, unknown>): Record<string, string> {
  const resultado = contatoSchema.safeParse(entrada)
  if (resultado.success) return {}

  const erros: Record<string, string> = {}
  for (const issue of resultado.error.issues) {
    const campo = String(issue.path[0])
    if (!(campo in erros)) erros[campo] = issue.message
  }
  return erros
}

describe('contatoSchema', () => {
  it('aceita um pedido completo e apara os espaços do nome', () => {
    const resultado = contatoSchema.safeParse({ ...VALIDO, nome: '  Ana Souza  ' })

    expect(resultado.success).toBe(true)
    if (resultado.success) expect(resultado.data.nome).toBe('Ana Souza')
  })

  it('aceita a data de hoje e observações vazias', () => {
    expect(primeiroErro({ ...VALIDO, data: isoComDeslocamento(0), observacoes: '' })).toEqual({})
  })

  it('pede só os dados do evento: nada de e-mail, telefone ou documento', () => {
    expect(Object.keys(contatoSchema.shape)).toEqual([
      'nome',
      'tipoEvento',
      'data',
      'convidados',
      'bairroCidade',
      'observacoes',
    ])
  })

  it('exige um nome com 2 a 80 caracteres', () => {
    expect(primeiroErro({ ...VALIDO, nome: '' }).nome).toBe('Informe seu nome.')
    expect(primeiroErro({ ...VALIDO, nome: 'A' }).nome).toBe('Informe seu nome.')
    expect(primeiroErro({ ...VALIDO, nome: 'A'.repeat(81) }).nome).toBe('Use até 80 caracteres.')
  })

  it('aceita só um tipo de evento da lista', () => {
    expect(primeiroErro({ ...VALIDO, tipoEvento: '' }).tipoEvento).toBe('Escolha o tipo de evento.')
    expect(primeiroErro({ ...VALIDO, tipoEvento: 'Show' }).tipoEvento).toBe(
      'Escolha o tipo de evento.',
    )
    for (const tipo of TIPOS_EVENTO) {
      expect(primeiroErro({ ...VALIDO, tipoEvento: tipo })).toEqual({})
    }
  })

  it('a lista de tipos de evento não repete opção', () => {
    expect(new Set(TIPOS_EVENTO).size).toBe(TIPOS_EVENTO.length)
  })

  it('não aceita data vazia, inexistente ou no passado', () => {
    expect(primeiroErro({ ...VALIDO, data: '' }).data).toBe('Informe a data do evento.')
    expect(primeiroErro({ ...VALIDO, data: '2099-02-30' }).data).toBe('Informe uma data válida.')
    expect(primeiroErro({ ...VALIDO, data: isoComDeslocamento(-1) }).data).toBe(
      'A data precisa ser de hoje em diante.',
    )
  })

  it('aceita a partir de 1 convidado, sem teto, e só com número inteiro', () => {
    expect(primeiroErro({ ...VALIDO, convidados: '1' })).toEqual({})
    expect(primeiroErro({ ...VALIDO, convidados: '5000' })).toEqual({})

    expect(primeiroErro({ ...VALIDO, convidados: '' }).convidados).toBe(
      'Informe a quantidade de convidados.',
    )
    expect(primeiroErro({ ...VALIDO, convidados: '0' }).convidados).toBe(
      'Informe pelo menos 1 convidado.',
    )
    expect(primeiroErro({ ...VALIDO, convidados: '2,5' }).convidados).toBe(
      'Use só números inteiros.',
    )
    expect(primeiroErro({ ...VALIDO, convidados: '-3' }).convidados).toBe(
      'Use só números inteiros.',
    )
    expect(primeiroErro({ ...VALIDO, convidados: 'abc' }).convidados).toBe(
      'Use só números inteiros.',
    )
  })

  it('pede bairro ou cidade com 2 a 120 caracteres', () => {
    expect(primeiroErro({ ...VALIDO, bairroCidade: '' }).bairroCidade).toBe(
      'Informe o bairro ou a cidade.',
    )
    expect(primeiroErro({ ...VALIDO, bairroCidade: 'A'.repeat(121) }).bairroCidade).toBe(
      'Use até 120 caracteres.',
    )
  })

  it('limita as observações a 500 caracteres', () => {
    expect(primeiroErro({ ...VALIDO, observacoes: 'x'.repeat(500) })).toEqual({})
    expect(primeiroErro({ ...VALIDO, observacoes: 'x'.repeat(501) }).observacoes).toBe(
      'Use até 500 caracteres.',
    )
  })
})
