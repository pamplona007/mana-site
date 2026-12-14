import type { Metadata } from 'next'
import Link from 'next/link'
import { IconMapPin, IconPizza, IconTent, IconUsersGroup } from '@tabler/icons-react'
import { Button } from '@/components/Button'
import { CalculadoraBebida } from '@/components/CalculadoraBebida'
import { Card } from '@/components/Card'
import { Container } from '@/components/Container'
import { Eyebrow } from '@/components/Eyebrow'
import { Faq, type FaqItem } from '@/components/Faq'
import { IlustracaoBarraca } from '@/components/IlustracaoBarraca'
import { PriceTag } from '@/components/PriceTag'
import { Section } from '@/components/Section'
import { EMPRESA, LINK_WHATSAPP_EVENTO, REGIOES_ATENDIDAS } from '@/data/empresa'
import {
  BARRACAS_ILHA,
  BEBIDA_LIVRE,
  EQUIPE_ILHA,
  PACOTES_ILHA,
  PRECOS_ILHA,
} from '@/data/planos'
import { formatBRL, formatBRLNaoQuebra } from '@/utils/money'
import { juntarLista } from '@/utils/lista'
import styles from './styles.module.scss'

const MENOR_BARRACA = Math.min(...BARRACAS_ILHA.map((barraca) => barraca.convidados))
const MAIOR_BARRACA = Math.max(...BARRACAS_ILHA.map((barraca) => barraca.convidados))
const CONVIDADOS_DAS_BARRACAS = juntarLista(
  BARRACAS_ILHA.map((barraca) => String(barraca.convidados)),
)
const FUNCOES_DA_EQUIPE = juntarLista(
  EQUIPE_ILHA.map((funcao) => funcao.funcao.toLocaleLowerCase('pt-BR')),
)

export const metadata: Metadata = {
  title: 'Eventos: a Ilha de pizzas na sua festa',
  description: `Ilha de pizzas para eventos: pizzas por unidade a ${formatBRL(PRECOS_ILHA.itens.pizza)}, barracas para ${MENOR_BARRACA} a ${MAIOR_BARRACA} convidados e equipe opcional. A Maná monta a estrutura no local, em ${EMPRESA.cidade} e região.`,
  alternates: { canonical: '/eventos' },
}

const PILARES = [
  {
    Icone: IconPizza,
    titulo: 'Pizzas por unidade',
    texto: `Cada pizza custa ${formatBRLNaoQuebra(PRECOS_ILHA.itens.pizza)}. Escolha os sabores no cardápio, incluindo os premium.`,
  },
  {
    Icone: IconTent,
    titulo: 'Estrutura no local',
    texto: `Tamanhos para ${CONVIDADOS_DAS_BARRACAS} convidados.`,
  },
  {
    Icone: IconUsersGroup,
    titulo: 'Equipe opcional',
    texto: `Se quiser, a equipe entra no orçamento: ${FUNCOES_DA_EQUIPE}, cada um com seu preço.`,
  },
] as const

const EXTRAS = [
  { nome: 'Refrigerante', detalhe: 'por unidade', preco: PRECOS_ILHA.itens.refrigerante },
  { nome: 'Suco', detalhe: 'por unidade', preco: PRECOS_ILHA.itens.suco },
  { nome: 'Entrada', detalhe: 'item à parte', preco: PRECOS_ILHA.itens.entrada },
] as const

const PASSOS = [
  {
    numero: '01',
    titulo: 'Você chama no WhatsApp',
    texto: 'Conte a data, o local e quantas pessoas vão.',
  },
  {
    numero: '02',
    titulo: 'A gente monta o orçamento',
    texto: 'A barraca, a equipe e as pizzas entram no mesmo orçamento, para você aprovar.',
  },
  {
    numero: '03',
    titulo: 'A barraca é montada no local',
    texto: 'No dia, a gente leva e monta a barraca. As pizzas saem por unidade para os convidados.',
  },
] as const

const FAQ: readonly FaqItem[] = [
  {
    pergunta: 'Como é cobrada a bebida livre?',
    resposta: `${formatBRLNaoQuebra(BEBIDA_LIVRE.valorAteMinimo)} para ${BEBIDA_LIVRE.minimoConvidados} convidados e ${formatBRLNaoQuebra(BEBIDA_LIVRE.porConvidado)} por convidado a mais. O mínimo é de ${BEBIDA_LIVRE.minimoConvidados} convidados.`,
  },
  {
    pergunta: 'Qual barraca eu preciso?',
    resposta: `Temos barracas para ${CONVIDADOS_DAS_BARRACAS} convidados. A escolha depende de quantas pessoas vão, e a gente confirma junto com o orçamento.`,
  },
  {
    pergunta: 'A equipe está incluída no valor da barraca?',
    resposta: `Não. A equipe é opcional, com preço por função: ${juntarLista(EQUIPE_ILHA.map((funcao) => `${funcao.funcao.toLocaleLowerCase('pt-BR')} ${formatBRLNaoQuebra(funcao.preco)}`))}.`,
  },
  {
    pergunta: 'Como funciona o deslocamento?',
    resposta: 'Depende do local. Quando há acréscimo, o valor é informado no atendimento pelo WhatsApp.',
  },
  {
    pergunta: 'Posso escolher os sabores?',
    resposta: (
      <>
        Sim. A Ilha usa as pizzas por unidade do{' '}
        <Link href="/cardapio">cardápio completo</Link>, a{' '}
        {formatBRLNaoQuebra(PRECOS_ILHA.itens.pizza)} cada.
      </>
    ),
  },
]

export default function EventosPage() {
  return (
    <>
      <section className={styles.hero} aria-labelledby="hero-eventos-titulo">
        <div className={styles.atmosphere} aria-hidden="true" />
        <Container size="wide" className={styles.heroInner}>
          <div className={styles.heroCopy}>
            <Eyebrow tom="acento">Eventos</Eyebrow>
            <h1 id="hero-eventos-titulo" className={styles.heroTitulo}>
              Ilha de pizzas para o seu evento.
            </h1>
            <p className={styles.heroLead}>
              A gente leva a barraca, monta no local e serve pizza por unidade para os convidados.
              Você escolhe o tamanho da barraca, e o resto a gente combina no WhatsApp.
            </p>
            <div className={styles.heroAcoes}>
              <Button href={LINK_WHATSAPP_EVENTO} variant="primary" size="lg">
                Orçar meu evento
              </Button>
              <Button href="#barracas" variant="secondary" size="lg">
                Ver a estrutura
              </Button>
            </div>
            <dl className={styles.ficha}>
              <div className={styles.fichaItem}>
                <dt className={styles.fichaRotulo}>Por pizza</dt>
                <dd className={styles.fichaValor}>{formatBRL(PRECOS_ILHA.itens.pizza)}</dd>
              </div>
              <div className={styles.fichaItem}>
                <dt className={styles.fichaRotulo}>Barracas para</dt>
                <dd className={styles.fichaValor}>
                  {`${MENOR_BARRACA} a ${MAIOR_BARRACA} convidados`}
                </dd>
              </div>
            </dl>
          </div>

          <IlustracaoBarraca />
        </Container>
      </section>

      <Section id="ilha" eyebrow="A Ilha de pizzas" titulo="O que entra na Ilha.">
        <ul className={styles.pilares}>
          {PILARES.map((pilar) => (
            <li key={pilar.titulo} className={styles.pilar}>
              <span className={styles.pilarIcone}>
                <pilar.Icone size={22} stroke={1.8} aria-hidden="true" />
              </span>
              <h3 className={styles.pilarTitulo}>{pilar.titulo}</h3>
              <p className={styles.pilarTexto}>{pilar.texto}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section
        id="barracas"
        eyebrow="Estrutura"
        titulo="Escolha o tamanho da barraca"
        descricao="As pizzas entram à parte."
      >
        <ul className={styles.barracas}>
          {BARRACAS_ILHA.map((barraca) => (
            <li key={barraca.convidados} className={styles.slot}>
              <Card as="article" className={styles.barraca}>
                <header className={styles.barracaCabecalho}>
                  <Eyebrow>Barraca</Eyebrow>
                  <h3 className={styles.barracaCapacidade}>
                    <strong className={styles.barracaNumero}>{barraca.convidados}</strong>{' '}
                    <span className={styles.barracaUnidade}>convidados</span>
                  </h3>
                </header>
                <div className={styles.trilho} aria-hidden="true">
                  <span
                    className={styles.barra}
                    style={{ width: `${(barraca.convidados / MAIOR_BARRACA) * 100}%` }}
                  />
                </div>
                <div className={styles.barracaPreco}>
                  <PriceTag valor={barraca.preco} rotulo="estrutura" tom="acento" tamanho="lg" />
                </div>
              </Card>
            </li>
          ))}
        </ul>

        <div className={styles.equipe}>
          <Eyebrow as="h3">Equipe opcional</Eyebrow>
          <ul className={styles.equipeLista}>
            {EQUIPE_ILHA.map((funcao) => (
              <li key={funcao.id} className={styles.equipeItem}>
                <span className={styles.equipeFuncao}>{funcao.funcao}</span>
                <span className={styles.equipePreco}>{formatBRL(funcao.preco)}</span>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section
        id="bebida"
        tom="profundo"
        eyebrow="Bebida livre"
        titulo="Quanto custa a bebida livre"
        descricao={`Para contratar, o evento precisa de no mínimo ${BEBIDA_LIVRE.minimoConvidados} convidados.`}
      >
        <div className={styles.bebidaGrade}>
          <dl className={styles.regras}>
            <div className={styles.regra}>
              <dt className={styles.regraRotulo}>
                {`${BEBIDA_LIVRE.minimoConvidados} convidados`}
              </dt>
              <dd className={styles.regraValor}>{formatBRL(BEBIDA_LIVRE.valorAteMinimo)}</dd>
            </div>
            <div className={styles.regra}>
              <dt className={styles.regraRotulo}>Cada convidado a mais</dt>
              <dd className={styles.regraValor}>{formatBRL(BEBIDA_LIVRE.porConvidado)}</dd>
            </div>
          </dl>

          <CalculadoraBebida />
        </div>

        <div className={styles.extras}>
          <Eyebrow as="h3">Também à parte</Eyebrow>
          <ul className={styles.extrasLista}>
            {EXTRAS.map((extra) => (
              <li key={extra.nome} className={styles.extra}>
                <span className={styles.extraNome}>
                  {extra.nome}
                  <span className={styles.extraDetalhe}>{extra.detalhe}</span>
                </span>
                <span className={styles.extraPreco}>{formatBRL(extra.preco)}</span>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section
        id="pacotes"
        eyebrow="Pacotes"
        titulo="Para completar a mesa"
        descricao="Pacotes fechados de lanches e açaí, além das pizzas por unidade."
      >
        <ul className={styles.pacotes}>
          {PACOTES_ILHA.map((pacote) => (
            <li key={pacote.id} className={styles.slot}>
              <Card as="article" className={styles.pacote}>
                <header className={styles.pacoteCabecalho}>
                  <Eyebrow>Pacote</Eyebrow>
                  <h3 className={styles.pacoteNome}>{pacote.nome}</h3>
                  <p className={styles.pacoteTexto}>{pacote.descricao}</p>
                </header>
                <div className={styles.pacotePreco}>
                  <PriceTag valor={pacote.preco} tom="acento" tamanho="lg" />
                </div>
              </Card>
            </li>
          ))}
        </ul>
      </Section>

      <Section
        id="deslocamento"
        tom="profundo"
        eyebrow="Deslocamento e área atendida"
        titulo="Onde a Maná atende"
        descricao="Pode haver acréscimo de deslocamento, combinado no WhatsApp."
      >
        <ul className={styles.regioes}>
          {REGIOES_ATENDIDAS.map((regiao) => (
            <li key={regiao.nome} className={styles.regiao}>
              <span className={styles.regiaoNome}>
                <IconMapPin size={20} stroke={1.8} aria-hidden="true" />
                {regiao.nome}
              </span>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="como-funciona" eyebrow="Como funciona" titulo="Do pedido à barraca montada">
        <ol className={styles.passos}>
          {PASSOS.map((passo) => (
            <li key={passo.numero} className={styles.passo}>
              <span className={styles.numero} aria-hidden="true">
                {passo.numero}
              </span>
              <h3 className={styles.passoTitulo}>{passo.titulo}</h3>
              <p className={styles.passoTexto}>{passo.texto}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="faq" eyebrow="Dúvidas" titulo="Antes de chamar no WhatsApp">
        <Faq itens={FAQ} />
      </Section>

      <section className={styles.cta} aria-labelledby="cta-evento-titulo">
        <div className={styles.ctaGlow} aria-hidden="true" />
        <Container size="max" className={styles.ctaInner}>
          <Eyebrow tom="acento">Seu evento</Eyebrow>
          <h2 id="cta-evento-titulo" className={styles.ctaTitulo}>
            Quer a Ilha no seu evento?
          </h2>
          <p className={styles.ctaTexto}>
            Chame no WhatsApp. A gente responde com a barraca e o orçamento.
          </p>
          <div className={styles.ctaAcoes}>
            <Button href={LINK_WHATSAPP_EVENTO} variant="primary" size="lg">
              Orçar meu evento
            </Button>
            <Button href="/cardapio" variant="ghost" size="lg">
              Escolher os sabores
            </Button>
          </div>
          <p className={styles.ctaNumero}>
            WhatsApp <span className={styles.ctaNumeroValor}>{EMPRESA.whatsapp}</span>
          </p>
        </Container>
      </section>
    </>
  )
}
