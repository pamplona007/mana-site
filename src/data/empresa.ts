/**
 * Dados da empresa: fonte única de verdade para nome, contato e canais.
 * Tudo aqui vem do que já é usado no app de Orçamentos (mana-orcamentos),
 * em `src/types/config.ts` → `CONFIG_DEFAULT.empresa`. Nada é inventado:
 * campo vazio significa "ainda não informado" e a UI deve ocultar ou
 * pedir a informação, nunca preencher com valor fictício.
 */

import { montarLinkWhatsapp } from '@/utils/whatsapp'

export const EMPRESA = {
  nome: 'Maná Pizzas & Eventos',
  nomeFantasia: 'Maná Pizzas & Eventos',
  assinatura: 'Rodízio em casa',
  tagline: 'Pizzas de longa maturação — fermentação à frio',
  descricao:
    'Rodízio de pizza de longa maturação, com fermentação à frio, servido na sua casa ou no seu evento em Fortaleza e região.',
  telefone: '(85) 99280-3884',
  whatsapp: '(85) 99280-3884',
  instagram: '@manarodizio',
  instagramUrl: 'https://instagram.com/manarodizio',
  // Domínio público em uso (decisão do Lucas em PAMP-324).
  // manarodizio.com.br segue reservado como plano, ainda sem apontamento.
  site: 'mana-site-alpha.vercel.app',
  endereco: 'Fortaleza, CE',
  cidade: 'Fortaleza',
  estado: 'CE',
  email: '',
  cnpj: '',
} as const

/**
 * Regiões atendidas. O valor do deslocamento não fica aqui: está em
 * `PRECOS_ILHA.deslocamento` (`src/data/planos.ts`), e as páginas só
 * avisam que pode haver acréscimo, combinado no atendimento (PAMP-324).
 */
export const REGIOES_ATENDIDAS = [
  { nome: 'Fortaleza e Messejana' },
  { nome: 'Eusébio e Caucaia' },
] as const

export const WHATSAPP_NUMERO = '5585992803884'

/** Abertura das mensagens que o site prepara para o WhatsApp. */
export const ABERTURA_WHATSAPP = 'Olá! Vim pelo site da Maná Pizzas & Eventos. Quero um orçamento.'

/** Número direto, sem mensagem pronta: para quem só quer chamar. */
export const LINK_WHATSAPP_DIRETO = `https://wa.me/${WHATSAPP_NUMERO}`

export const LINK_WHATSAPP = montarLinkWhatsapp(WHATSAPP_NUMERO, ABERTURA_WHATSAPP)

/** Link com contexto de evento, para as ações da página `/eventos`. */
export const LINK_WHATSAPP_EVENTO = montarLinkWhatsapp(
  WHATSAPP_NUMERO,
  'Olá! Vim pelo site da Maná Pizzas & Eventos. Quero um orçamento para um evento com a Ilha de pizzas.',
)
