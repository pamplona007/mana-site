/**
 * Dados da empresa: fonte única de verdade para nome, contato e canais.
 * Tudo aqui vem do que já é usado no app de Orçamentos (mana-orcamentos),
 * em `src/types/config.ts` → `CONFIG_DEFAULT.empresa`. Nada é inventado:
 * campo vazio significa "ainda não informado" e a UI deve ocultar ou
 * pedir a informação, nunca preencher com valor fictício.
 */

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

/** Área atendida com deslocamento incluso, por região. */
export const REGIOES_ATENDIDAS = [
  { nome: 'Fortaleza e Messejana', deslocamento: 60 },
  { nome: 'Eusébio e Caucaia', deslocamento: 100 },
] as const

const WHATSAPP_NUMERO = '5585992803884'

function linkWhatsapp(mensagem: string): string {
  return `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(mensagem)}`
}

export const LINK_WHATSAPP = linkWhatsapp(
  'Olá! Vim pelo site da Maná Pizzas & Eventos. Quero um orçamento.',
)

/** Link com contexto de evento, para as ações da página `/eventos`. */
export const LINK_WHATSAPP_EVENTO = linkWhatsapp(
  'Olá! Vim pelo site da Maná Pizzas & Eventos. Quero um orçamento para um evento com a Ilha de pizzas.',
)
