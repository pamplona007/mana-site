import type { ReactNode } from 'react'
import { Section } from '@/components/Section'
import { REGIOES_ATENDIDAS } from '@/data/empresa'
import {
  BEBIDA_LIVRE,
  CRIANCAS,
  DESCONTO_AVISTA,
  LIMITE_KM_DESLOCAMENTO,
  PARCELAS,
  PRECOS_ILHA,
  SINAL_RESERVA,
  VALIDADE_HORAS,
} from '@/data/planos'
import { formatBRL, formatBRLNaoQuebra, formatPercent } from '@/utils/money'
import styles from './styles.module.scss'

type Condicao = {
  id: string
  rotulo: string
  figura: string
  legenda: string
  detalhe: ReactNode
}

const CONDICOES: readonly Condicao[] = [
  {
    id: 'pagamento',
    rotulo: 'Pagamento',
    figura: `−${formatPercent(DESCONTO_AVISTA)}`,
    legenda: 'à vista no Pix',
    detalhe: `O preço de tabela é o parcelado, em até ${PARCELAS}×. À vista, no Pix, o valor cai ${formatPercent(DESCONTO_AVISTA)}.`,
  },
  {
    id: 'sinal',
    rotulo: 'Sinal de reserva',
    figura: formatPercent(SINAL_RESERVA),
    legenda: 'do total',
    detalhe: `Para reservar, o sinal é de ${formatPercent(SINAL_RESERVA)} do total do orçamento.`,
  },
  {
    id: 'validade',
    rotulo: 'Validade do orçamento',
    figura: `${VALIDADE_HORAS} h`,
    legenda: 'de validade',
    detalhe: `O orçamento enviado pelo WhatsApp vale por ${VALIDADE_HORAS} horas.`,
  },
  {
    id: 'deslocamento',
    rotulo: 'Deslocamento',
    figura: `até ${LIMITE_KM_DESLOCAMENTO} km`,
    legenda: 'deslocamento incluso',
    detalhe: (
      <>
        <span>Pode haver acréscimo de deslocamento, combinado no WhatsApp.</span>
        <ul className={styles.regioes}>
          {REGIOES_ATENDIDAS.map((regiao) => (
            <li key={regiao.nome} className={styles.regiao}>
              {regiao.nome}
            </li>
          ))}
        </ul>
      </>
    ),
  },
  {
    id: 'criancas',
    rotulo: 'Crianças',
    figura: `0 a ${CRIANCAS.gratisAteAnos} anos`,
    legenda: 'não pagam',
    detalhe: `De ${CRIANCAS.gratisAteAnos + 1} a ${CRIANCAS.metadeAteAnos} anos, pagam metade do valor.`,
  },
  {
    id: 'bebida',
    rotulo: 'Bebida livre na Ilha de pizzas',
    figura: formatBRL(PRECOS_ILHA.itens.bebidaLivrePorConvidado),
    legenda: 'por convidado',
    detalhe: `${formatBRLNaoQuebra(BEBIDA_LIVRE.valorAteMinimo)} para ${BEBIDA_LIVRE.minimoConvidados} convidados e ${formatBRLNaoQuebra(BEBIDA_LIVRE.porConvidado)} por convidado a mais. O mínimo é de ${BEBIDA_LIVRE.minimoConvidados} convidados. Nos planos de rodízio com bebida, ela já faz parte do plano.`,
  },
  {
    id: 'entrada',
    rotulo: 'Adicional de entrada',
    figura: formatBRL(PRECOS_ILHA.itens.entrada),
    legenda: 'item à parte',
    detalhe: 'Cobrado à parte dos planos. Se quiser incluir, combine pelo WhatsApp.',
  },
] as const

export function Condicoes() {
  return (
    <Section
      id="condicoes"
      tom="profundo"
      eyebrow="Condições"
      titulo="Como funciona, em números"
      descricao="Os valores abaixo são os mesmos do orçamento que a gente envia pelo WhatsApp."
    >
      <dl className={styles.lista}>
        {CONDICOES.map((condicao) => (
          <div key={condicao.id} className={styles.linha}>
            <dt className={styles.rotulo}>{condicao.rotulo}</dt>
            <dd className={styles.figura}>
              <span className={styles.figuraValor}>{condicao.figura}</span>
              <span className={styles.figuraLegenda}>{condicao.legenda}</span>
            </dd>
            <dd className={styles.detalhe}>{condicao.detalhe}</dd>
          </div>
        ))}
      </dl>
    </Section>
  )
}
