import Link from 'next/link'
import { IconPizza, IconTent, IconToolsKitchen2 } from '@tabler/icons-react'
import { metadataDaRota } from '@/app/seo'
import { Button } from '@/components/Button'
import { Card } from '@/components/Card'
import { CtaFinal } from '@/components/CtaFinal'
import { FotoComLegenda } from '@/components/FotoComLegenda'
import { Section } from '@/components/Section'
import { SABORES } from '@/data/cardapio'
import { EMPRESA, REGIOES_ATENDIDAS } from '@/data/empresa'
import { fotoPorArquivo } from '@/data/galeria'
import styles from './styles.module.scss'

export const metadata = metadataDaRota({
  caminho: '/sobre',
  titulo: 'Sobre: massa de longa maturação',
  descricao:
    'A Maná Pizzas & Eventos: rodízio de pizza com massa de longa maturação e fermentação a frio, em casa ou em eventos em Fortaleza e região.',
})

const FORMAS_DE_ATENDER = [
  {
    Icone: IconPizza,
    titulo: 'Rodízio em casa',
    texto: 'Você escolhe um dos planos, e a Maná leva a pizza até a sua casa.',
    href: '/planos',
    rotulo: 'Ver os planos',
  },
  {
    Icone: IconTent,
    titulo: 'Eventos com a Ilha de pizzas',
    texto: 'A barraca é montada no local, e as pizzas saem por unidade para os convidados.',
    href: '/eventos',
    rotulo: 'Ver a Ilha',
  },
  {
    Icone: IconToolsKitchen2,
    titulo: `Cardápio com ${SABORES.length} sabores`,
    texto: 'Salgados, doces e premium, para dividir na mesa.',
    href: '/cardapio',
    rotulo: 'Ver o cardápio',
  },
] as const

const FOTOS_DO_PREPARO = [
  fotoPorArquivo('/images/pizza-artesao.jpg'),
  fotoPorArquivo('/images/preparo-maos-molho-carne.jpg'),
] as const

export default function SobrePage() {
  return (
    <>
      <Section
        variante="hero"
        nivelTitulo={1}
        eyebrow="Sobre a Maná"
        titulo="Rodízio em casa, com massa de longa maturação."
        descricao="A Maná Pizzas & Eventos leva o rodízio de pizza até a sua casa ou ao seu evento, em Fortaleza e região. A massa passa por longa maturação e fermentação a frio."
        acoes={
          <Button href="/planos" variant="secondary" size="lg">
            Ver os planos
          </Button>
        }
      >
        <p className={styles.frase}>{EMPRESA.tagline}</p>
      </Section>

      <Section id="massa" eyebrow="A massa" titulo="Longa maturação e fermentação a frio">
        <div className={styles.texto}>
          <p>
            A massa da Maná tem longa maturação e passa por fermentação a frio. É esse tempo de
            descanso que sustenta o sabor de cada pizza.
          </p>
        </div>
      </Section>

      <Section
        id="preparo"
        eyebrow="O preparo"
        titulo="Feito à mão, com o forno aceso"
        descricao="Fotos reais do preparo na Maná."
      >
        <ul className={styles.fotos}>
          {FOTOS_DO_PREPARO.map((foto) => (
            <li key={foto.src} className={styles.foto}>
              <FotoComLegenda foto={foto} />
            </li>
          ))}
        </ul>
      </Section>

      <Section id="o-que-faz" tom="profundo" eyebrow="O que a Maná faz" titulo="Como a Maná atende">
        <ul className={styles.formas}>
          {FORMAS_DE_ATENDER.map((forma) => (
            <li key={forma.titulo} className={styles.forma}>
              <Card as="article" className={styles.card}>
                <span className={styles.icone}>
                  <forma.Icone size={22} stroke={1.8} aria-hidden="true" />
                </span>
                <h3 className={styles.formaTitulo}>{forma.titulo}</h3>
                <p className={styles.formaTexto}>{forma.texto}</p>
                <Link href={forma.href} className={styles.formaLink}>
                  {forma.rotulo}
                </Link>
              </Card>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="regioes" eyebrow="Onde atendemos" titulo="Fortaleza e região">
        <div className={styles.texto}>
          <p>
            Atendemos {REGIOES_ATENDIDAS.map((regiao) => regiao.nome).join(', ')}. Quando há
            deslocamento, o valor é combinado no WhatsApp.
          </p>
        </div>
      </Section>

      <CtaFinal />
    </>
  )
}
