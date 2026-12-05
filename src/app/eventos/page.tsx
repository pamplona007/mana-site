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
  CONVIDADOS_ATE_PISO,
  EQUIPE_ILHA,
  PACOTES_ILHA,
  PRECOS_ILHA,
} from '@/data/planos'
import { formatBRL, formatBRLNaoQuebra } from '@/utils/money'
import styles from './styles.module.scss'

const MENOR_BARRACA = Math.min(...BARRACAS_ILHA.map((barraca) => barraca.convidados))
const MAIOR_BARRACA = Math.max(...BARRACAS_ILHA.map((barraca) => barraca.convidados))

/** "a", "a e b", "a, b e c" — o `join(' e ')` simples quebra com três ou mais. */
function listarNomes(nomes: readonly string[]): string {
  if (nomes.length <= 1) return nomes[0] ?? ''
  return `${nomes.slice(0, -1).join(', ')} e ${nomes[nomes.length - 1]}`
}

export const metadata: Metadata = {
  title: 'Eventos: a Ilha de pizzas na sua festa',
  description: `Ilha de pizzas para eventos: pizzas por unidade a ${formatBRL(PRECOS_ILHA.itens.pizza)}, barracas para ${MENOR_BARRACA} a ${MAIOR_BARRACA} convidados e equipe opcional. A Maná monta a estrutura no local, em ${EMPRESA.cidade} e região.`,
  alternates: { canonical: '/eventos' },
}

const PILARES = [
  {
    Icone: IconPizza,
    titulo: 'Pizzas por unidade',
    texto: `Cada pizza custa ${formatBRLNaoQuebra(PRECOS_ILHA.itens.pizza)}. Você escolhe os sabores no cardápio — salgados, doces e premium.`,
  },
  {
    Icone: IconTent,
    titulo: 'Estrutura no local',
    texto: `A Maná leva e monta a barraca onde o evento acontece. São ${BARRACAS_ILHA.length} tamanhos, de ${MENOR_BARRACA} a ${MAIOR_BARRACA} convidados.`,
  },
  {
    Icone: IconUsersGroup,
    titulo: 'Equipe opcional',
    texto: `${listarNomes(EQUIPE_ILHA.map((funcao) => funcao.funcao)).toLocaleLowerCase('pt-BR')} entram como adicional, cobrados por função.`,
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
    texto: `Conte a data, o local do evento e quantas pessoas vão. A bebida livre é cobrada por convidado, então o número faz parte da conta.`,
  },
  {
    numero: '02',
    titulo: 'A gente monta o orçamento',
    texto: 'A barraca, a equipe e as pizzas entram no mesmo orçamento, que volta pronto para você aprovar.',
  },
  {
    numero: '03',
    titulo: 'A barraca é montada no local',
    texto: `No dia do evento, a Maná leva e monta a estrutura. As pizzas saem por unidade para os convidados.`,
  },
] as const

const FAQ: readonly FaqItem[] = [
  {
    pergunta: 'Como é cobrada a bebida livre?',
    resposta: `${formatBRLNaoQuebra(BEBIDA_LIVRE.porConvidado)} por convidado, a partir de ${BEBIDA_LIVRE.minimoConvidados} convidados, com piso de ${formatBRLNaoQuebra(BEBIDA_LIVRE.piso)} por evento. Até ${CONVIDADOS_ATE_PISO} convidados vale o piso; a partir de ${CONVIDADOS_ATE_PISO + 1}, a conta por convidado passa do piso.`,
  },
  {
    pergunta: 'Qual barraca eu preciso?',
    resposta: `A estrutura vem em ${BARRACAS_ILHA.length} tamanhos: ${listarNomes(BARRACAS_ILHA.map((barraca) => `${barraca.convidados} convidados`))}. A escolha depende do número de pessoas — a gente confirma junto com o orçamento.`,
  },
  {
    pergunta: 'A equipe está incluída no valor da barraca?',
    resposta: `Não. A equipe é opcional e cobrada por função: ${listarNomes(EQUIPE_ILHA.map((funcao) => `${funcao.funcao} ${formatBRLNaoQuebra(funcao.preco)}`))}.`,
  },
  {
    pergunta: 'Como funciona o deslocamento?',
    resposta: `É cobrado uma vez por evento, conforme a região: ${listarNomes(REGIOES_ATENDIDAS.map((regiao) => `${regiao.nome} (${formatBRLNaoQuebra(regiao.deslocamento)})`))}.`,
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
            <Eyebrow tom="acento">Eventos · Ilha de pizzas</Eyebrow>
            <h1 id="hero-eventos-titulo" className={styles.heroTitulo}>
              A Ilha de pizzas, montada no seu evento.
            </h1>
            <p className={styles.heroLead}>
              Pizzas por unidade em uma estrutura de barraca que a Maná leva e monta no local do
              evento. Você escolhe o tamanho da barraca e as pizzas — o resto a gente combina no
              WhatsApp.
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
                <dt className={styles.fichaRotulo}>Tamanhos de barraca</dt>
                <dd className={styles.fichaValor}>{BARRACAS_ILHA.length}</dd>
              </div>
              <div className={styles.fichaItem}>
                <dt className={styles.fichaRotulo}>Funções de equipe</dt>
                <dd className={styles.fichaValor}>{EQUIPE_ILHA.length}</dd>
              </div>
            </dl>
          </div>

          <IlustracaoBarraca />
        </Container>
      </section>

      <Section
        id="ilha"
        eyebrow="A Ilha de pizzas"
        titulo="Pizza por unidade, com a estrutura da Maná no evento."
        descricao="A Ilha é o serviço de eventos da Maná: a gente leva a barraca, monta no local e serve pizzas por unidade para os convidados."
      >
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
        <p className={styles.ilhaNota}>
          Os sabores são os mesmos <Link href="/cardapio">do cardápio</Link>, incluindo os premium.
        </p>
      </Section>

      <Section
        id="barracas"
        eyebrow="Estrutura"
        titulo="Escolha o tamanho da barraca"
        descricao="O valor é da estrutura montada no local. As pizzas entram por unidade, à parte."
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
                <p className={styles.barracaTexto}>Estrutura de barraca montada no local do evento.</p>
                <div className={styles.barracaPreco}>
                  <PriceTag valor={barraca.preco} rotulo="estrutura" tom="acento" tamanho="lg" />
                </div>
              </Card>
            </li>
          ))}
        </ul>

        <div className={styles.equipe}>
          <div className={styles.equipeCabecalho}>
            <Eyebrow as="h3">Equipe opcional</Eyebrow>
            <p className={styles.equipeTexto}>
              A barraca já chega montada. A equipe é um adicional, cobrado por função.
            </p>
          </div>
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
        titulo="Bebida liberada, com a conta clara."
        descricao={`Cobrada por convidado, a partir de ${BEBIDA_LIVRE.minimoConvidados} convidados, com piso de ${formatBRLNaoQuebra(BEBIDA_LIVRE.piso)} por evento.`}
      >
        <div className={styles.bebidaGrade}>
          <div className={styles.bebidaRegras}>
            <dl className={styles.regras}>
              <div className={styles.regra}>
                <dt className={styles.regraRotulo}>Por convidado</dt>
                <dd className={styles.regraValor}>{formatBRL(BEBIDA_LIVRE.porConvidado)}</dd>
              </div>
              <div className={styles.regra}>
                <dt className={styles.regraRotulo}>Mínimo de convidados</dt>
                <dd className={styles.regraValor}>{BEBIDA_LIVRE.minimoConvidados}</dd>
              </div>
              <div className={styles.regra}>
                <dt className={styles.regraRotulo}>Piso por evento</dt>
                <dd className={styles.regraValor}>{formatBRL(BEBIDA_LIVRE.piso)}</dd>
              </div>
            </dl>
            <p className={styles.bebidaTexto}>
              A bebida livre é cobrada por convidado, a partir de{' '}
              {BEBIDA_LIVRE.minimoConvidados} convidados. O piso de{' '}
              {formatBRLNaoQuebra(BEBIDA_LIVRE.piso)} domina a conta até{' '}
              {CONVIDADOS_ATE_PISO} convidados: a partir de {CONVIDADOS_ATE_PISO + 1}, o valor
              por convidado passa do piso.
            </p>
          </div>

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
        titulo="A Maná vai até o seu evento."
        descricao="O deslocamento é cobrado uma vez por evento, conforme a região."
      >
        <ul className={styles.regioes}>
          {REGIOES_ATENDIDAS.map((regiao) => (
            <li key={regiao.nome} className={styles.regiao}>
              <span className={styles.regiaoNome}>
                <IconMapPin size={20} stroke={1.8} aria-hidden="true" />
                {regiao.nome}
              </span>
              <span className={styles.regiaoNota}>por evento</span>
              <span className={styles.regiaoValor}>{formatBRL(regiao.deslocamento)}</span>
            </li>
          ))}
        </ul>
      </Section>

      <Section
        id="como-funciona"
        eyebrow="Como funciona"
        titulo="Do pedido à barraca montada"
        descricao="O combinado acontece no WhatsApp, do orçamento à data do evento."
      >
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

      <Section
        id="faq"
        eyebrow="Dúvidas"
        titulo="Antes de chamar no WhatsApp"
        descricao="Respostas curtas, com os mesmos números da página."
      >
        <Faq itens={FAQ} />
      </Section>

      <section className={styles.cta} aria-labelledby="cta-evento-titulo">
        <div className={styles.ctaGlow} aria-hidden="true" />
        <Container size="max" className={styles.ctaInner}>
          <Eyebrow tom="acento">Seu evento</Eyebrow>
          <h2 id="cta-evento-titulo" className={styles.ctaTitulo}>
            Leve a Ilha de pizzas para a sua festa.
          </h2>
          <p className={styles.ctaTexto}>
            Conte a data, o local e quantas pessoas vão. A gente confirma a barraca e manda o
            orçamento pelo WhatsApp.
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
