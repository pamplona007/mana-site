import type { Metadata } from 'next'
import { Button } from '@/components/Button'
import { Condicoes } from '@/components/Condicoes'
import { CtaFinal } from '@/components/CtaFinal'
import { Faq, type FaqItem } from '@/components/Faq'
import { PlanosGrid } from '@/components/PlanosGrid'
import { Section } from '@/components/Section'
import { LINK_WHATSAPP, REGIOES_ATENDIDAS } from '@/data/empresa'
import {
  CRIANCAS,
  DESCONTO_AVISTA,
  LIMITE_KM_DESLOCAMENTO,
  PARCELAS,
  PRECOS_ILHA,
  PRECOS_PLANOS,
  SINAL_RESERVA,
  VALIDADE_HORAS,
  planoPorId,
} from '@/data/planos'
import { formatBRL, formatBRLNaoQuebra, formatPercent, precoAvista } from '@/utils/money'
import styles from './styles.module.scss'

const MENOR_PRECO = Math.min(...Object.values(PRECOS_PLANOS).map((preco) => preco.parcelado))

export const metadata: Metadata = {
  title: 'Planos e preços do rodízio de pizza',
  description: `Rodízio de pizza a partir de ${formatBRL(MENOR_PRECO)}, em até ${PARCELAS}×, ou ${formatPercent(DESCONTO_AVISTA)} menos à vista no Pix. Premium, Livre com e sem bebida e pizzas por unidade.`,
  alternates: { canonical: '/planos' },
}

const RESUMO = [
  { valor: `−${formatPercent(DESCONTO_AVISTA)}`, rotulo: 'à vista no Pix' },
  { valor: `${PARCELAS}×`, rotulo: 'parcelado' },
  { valor: `${VALIDADE_HORAS} h`, rotulo: 'validade do orçamento' },
  { valor: formatPercent(SINAL_RESERVA), rotulo: 'sinal de reserva' },
] as const

const PREMIUM = planoPorId('premium')
const LIVRE_BEBIDA = planoPorId('livreBebida')
const LIVRE_SEM_BEBIDA = planoPorId('livreSemBebida')
const UNIDADE_PREMIUM = PREMIUM.unidadePreco ? ` ${PREMIUM.unidadePreco}` : ''

const FAQ: readonly FaqItem[] = [
  {
    pergunta: 'Como funciona o preço à vista e o parcelado?',
    resposta: `O preço de tabela é o parcelado, em até ${PARCELAS}×. À vista, no Pix, o valor cai ${formatPercent(DESCONTO_AVISTA)}: no ${PREMIUM.nome}, de ${formatBRLNaoQuebra(PRECOS_PLANOS.premium.parcelado)} para ${formatBRLNaoQuebra(precoAvista(PRECOS_PLANOS.premium.parcelado, DESCONTO_AVISTA))}${UNIDADE_PREMIUM}.`,
  },
  {
    pergunta: 'O deslocamento tem custo?',
    resposta: `O deslocamento está incluso até ${LIMITE_KM_DESLOCAMENTO} km. ${REGIOES_ATENDIDAS.map((regiao) => `${regiao.nome} (${formatBRLNaoQuebra(regiao.deslocamento)})`).join(' e ')} têm cobrança à parte, uma vez por evento.`,
  },
  {
    pergunta: 'Por quanto tempo o orçamento vale?',
    resposta: `O orçamento enviado pelo WhatsApp vale por ${VALIDADE_HORAS} horas.`,
  },
  {
    pergunta: 'Como funciona o sinal?',
    resposta: `Para reservar, o sinal é de ${formatPercent(SINAL_RESERVA)} do total do orçamento.`,
  },
  {
    pergunta: 'Criança paga?',
    resposta: `Crianças de 0 a ${CRIANCAS.gratisAteAnos} anos não pagam. De ${CRIANCAS.gratisAteAnos + 1} a ${CRIANCAS.metadeAteAnos} anos, pagam metade.`,
  },
  {
    pergunta: 'A bebida está incluída?',
    resposta: `No ${PREMIUM.nome} e no ${LIVRE_BEBIDA.nome}, a bebida é liberada à vontade e já está no plano. No ${LIVRE_SEM_BEBIDA.nome}, refrigerante e suco ficam à parte, cobrados por consumo. Na Ilha de pizzas, a bebida livre custa ${formatBRLNaoQuebra(PRECOS_ILHA.itens.bebidaLivrePorConvidado)} por convidado, com mínimo de ${PRECOS_ILHA.itens.bebidaLivreMinimoConvidados} convidados e piso de ${formatBRLNaoQuebra(PRECOS_ILHA.itens.bebidaLivreMinimo)}.`,
  },
]

export default function PlanosPage() {
  return (
    <>
      <Section
        variante="hero"
        nivelTitulo={1}
        eyebrow="Planos e preços"
        titulo="Quanto custa o rodízio na sua casa."
        descricao={`Quatro planos, cada um com o valor à vista no Pix e o parcelado em até\u00a0${PARCELAS}×. As condições do evento vêm logo depois.`}
        acoes={
          <>
            <Button href={LINK_WHATSAPP} variant="primary" size="lg">
              Orçar pelo WhatsApp
            </Button>
            <Button href="#condicoes" variant="ghost" size="lg">
              Ver as condições
            </Button>
          </>
        }
      >
        <dl className={styles.resumo}>
          {RESUMO.map((item) => (
            <div key={item.rotulo} className={styles.resumoItem}>
              <dt className={styles.resumoRotulo}>{item.rotulo}</dt>
              <dd className={styles.resumoValor}>{item.valor}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section
        id="planos-lista"
        eyebrow="Os quatro planos"
        titulo="Escolha o formato do seu evento"
        descricao="O valor em destaque é o à vista no Pix. O parcelado é o preço de tabela."
      >
        <PlanosGrid detalhado />
      </Section>

      <Condicoes />

      <Section
        id="faq"
        eyebrow="Dúvidas"
        titulo="Antes de chamar no WhatsApp"
        descricao="Respostas curtas, com os mesmos números das condições acima."
      >
        <Faq itens={FAQ} />
      </Section>

      <CtaFinal />
    </>
  )
}
