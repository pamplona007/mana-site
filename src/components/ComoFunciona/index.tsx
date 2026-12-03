import { Section } from '@/components/Section'
import { EMPRESA } from '@/data/empresa'
import styles from './styles.module.scss'

const PASSOS = [
  {
    numero: '01',
    titulo: 'Escolha o plano',
    texto: 'Rodízio livre, Premium ou pizzas por unidade. Você decide o formato que combina com o momento.',
  },
  {
    numero: '02',
    titulo: 'A gente monta o orçamento',
    texto: 'Um atendente calcula tudo e envia o PDF direto no seu WhatsApp, com os valores e as condições.',
  },
  {
    numero: '03',
    titulo: 'Chega na sua casa',
    texto: `O rodízio é servido na sua casa ou no seu evento, na data combinada, em ${EMPRESA.cidade} e região.`,
  },
] as const

export function ComoFunciona() {
  return (
    <Section
      id="como-funciona"
      eyebrow="Como funciona"
      titulo="Três passos entre a sua fome e a primeira fatia"
      descricao="Sem cadastro, sem carrinho: a conversa e o orçamento acontecem no WhatsApp."
    >
      <ol className={styles.passos}>
        {PASSOS.map((passo) => (
          <li key={passo.numero} className={styles.passo}>
            <span className={styles.numero} aria-hidden="true">
              {passo.numero}
            </span>
            <h3 className={styles.titulo}>{passo.titulo}</h3>
            <p className={styles.texto}>{passo.texto}</p>
          </li>
        ))}
      </ol>
    </Section>
  )
}
