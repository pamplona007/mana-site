import { z } from 'zod'

/** Tipos de evento oferecidos no formulário. A opção escolhida vai como texto na mensagem. */
export const TIPOS_EVENTO = [
  'Jantar em casa',
  'Aniversário',
  'Casamento',
  'Confraternização',
  'Evento de empresa',
  'Outro',
] as const

const DATA_ISO = /^\d{4}-\d{2}-\d{2}$/

/** Confere se a data existe de fato: 2099-02-30 passa na forma, mas não no calendário. */
function dataExiste(iso: string): boolean {
  const [ano = NaN, mes = NaN, dia = NaN] = iso.split('-').map(Number)
  const data = new Date(ano, mes - 1, dia)
  return data.getFullYear() === ano && data.getMonth() === mes - 1 && data.getDate() === dia
}

/** Hoje no fuso local, em aaaa-mm-dd. Comparar strings ISO com `>=` respeita a ordem das datas. */
export function hojeISO(): string {
  const agora = new Date()
  const mes = String(agora.getMonth() + 1).padStart(2, '0')
  const dia = String(agora.getDate()).padStart(2, '0')
  return `${agora.getFullYear()}-${mes}-${dia}`
}

/**
 * Pedido de orçamento montado no formulário. Nada de e-mail, telefone ou documento:
 * o contato é o WhatsApp, que o próprio cliente abre.
 */
export const contatoSchema = z.object({
  nome: z.string().trim().min(2, 'Informe seu nome.').max(80, 'Use até 80 caracteres.'),
  tipoEvento: z.enum(TIPOS_EVENTO, { error: 'Escolha o tipo de evento.' }),
  data: z
    .string()
    .regex(DATA_ISO, 'Informe a data do evento.')
    .refine(dataExiste, 'Informe uma data válida.')
    .refine((data) => data >= hojeISO(), 'A data precisa ser de hoje em diante.'),
  convidados: z
    .string()
    .trim()
    .min(1, 'Informe a quantidade de convidados.')
    .regex(/^\d+$/, 'Use só números inteiros.')
    .refine((valor) => Number(valor) >= 1, 'Informe pelo menos 1 convidado.'),
  bairroCidade: z
    .string()
    .trim()
    .min(2, 'Informe o bairro ou a cidade.')
    .max(120, 'Use até 120 caracteres.'),
  observacoes: z.string().trim().max(500, 'Use até 500 caracteres.'),
})

export type ContatoValues = z.infer<typeof contatoSchema>
