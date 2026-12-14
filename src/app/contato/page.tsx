import type { Metadata } from 'next'
import { Button } from '@/components/Button'
import { Faq, type FaqItem } from '@/components/Faq'
import { FormularioContato } from '@/components/FormularioContato'
import { Section } from '@/components/Section'
import {
  EMPRESA,
  LINK_WHATSAPP,
  LINK_WHATSAPP_DIRETO,
  REGIOES_ATENDIDAS,
} from '@/data/empresa'
import {
  CRIANCAS,
  LIMITE_KM_DESLOCAMENTO,
  SINAL_RESERVA,
  VALIDADE_HORAS,
} from '@/data/planos'
import { formatPercent } from '@/utils/money'
import styles from './styles.module.scss'

export const metadata: Metadata = {
  title: 'Contato: chame a Maná pelo WhatsApp',
  description: `Fale com a Maná Pizzas & Eventos pelo WhatsApp, ${EMPRESA.whatsapp}, ou pelo formulário, que monta a mensagem com os dados do seu evento. Atendimento em ${EMPRESA.cidade} e região.`,
  alternates: { canonical: '/contato' },
}

const FAQ: readonly FaqItem[] = [
  {
    pergunta: 'Por quanto tempo o orçamento vale?',
    resposta: `O orçamento vale por ${VALIDADE_HORAS} horas.`,
  },
  {
    pergunta: 'Como funciona o sinal?',
    resposta: `Para reservar, o sinal é de ${formatPercent(SINAL_RESERVA)} do total.`,
  },
  {
    pergunta: 'Criança paga?',
    resposta: `Crianças de 0 a ${CRIANCAS.gratisAteAnos} anos não pagam. De ${CRIANCAS.gratisAteAnos + 1} a ${CRIANCAS.metadeAteAnos} anos, pagam metade.`,
  },
  {
    pergunta: 'O deslocamento tem custo?',
    resposta: `O deslocamento está incluso até ${LIMITE_KM_DESLOCAMENTO} km. Quando há acréscimo, o valor é informado no atendimento pelo WhatsApp.`,
  },
]

export default function ContatoPage() {
  return (
    <>
      <Section
        variante="hero"
        nivelTitulo={1}
        eyebrow="Contato"
        titulo="Fale com a Maná pelo WhatsApp."
        descricao="Chame direto no WhatsApp ou preencha o formulário: a mensagem sai pronta, com os dados do seu evento."
        acoes={
          <>
            <Button href={LINK_WHATSAPP} variant="secondary" size="lg">
              Chamar no WhatsApp
            </Button>
            <Button href="#formulario" variant="ghost" size="lg">
              Preencher o formulário
            </Button>
          </>
        }
      />

      <Section id="formulario" eyebrow="Monte a mensagem" titulo="Conte sobre o seu evento">
        <FormularioContato />
      </Section>

      <Section id="canais" tom="profundo" eyebrow="Canais" titulo="Fale por aqui">
        <dl className={styles.canais}>
          <div className={styles.canal}>
            <dt className={styles.canalRotulo}>WhatsApp</dt>
            <dd className={styles.canalValor}>
              <a
                href={LINK_WHATSAPP_DIRETO}
                className={styles.link}
                target="_blank"
                rel="noopener noreferrer"
              >
                {EMPRESA.whatsapp}
              </a>
            </dd>
          </div>

          <div className={styles.canal}>
            <dt className={styles.canalRotulo}>Instagram</dt>
            <dd className={styles.canalValor}>
              <a
                href={EMPRESA.instagramUrl}
                className={styles.link}
                target="_blank"
                rel="noopener noreferrer"
              >
                {EMPRESA.instagram}
              </a>
            </dd>
          </div>

          <div className={styles.canal}>
            <dt className={styles.canalRotulo}>Onde</dt>
            <dd className={styles.canalValor}>
              <span>{EMPRESA.endereco}</span>
            </dd>
          </div>

          <div className={styles.canal}>
            <dt className={styles.canalRotulo}>Regiões atendidas</dt>
            <dd className={styles.canalValor}>
              <ul className={styles.regioes}>
                {REGIOES_ATENDIDAS.map((regiao) => (
                  <li key={regiao.nome}>{regiao.nome}</li>
                ))}
              </ul>
            </dd>
          </div>
        </dl>
      </Section>

      <Section id="faq" eyebrow="Dúvidas" titulo="Antes de chamar">
        <Faq itens={FAQ} />
      </Section>
    </>
  )
}
