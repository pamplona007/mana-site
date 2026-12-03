import { Button } from '@/components/Button'
import { Section } from '@/components/Section'
import { EMPRESA, LINK_WHATSAPP } from '@/data/empresa'

export default function HomePage() {
  return (
    <Section
      variante="hero"
      nivelTitulo={1}
      eyebrow={EMPRESA.assinatura}
      titulo={EMPRESA.tagline}
      descricao={EMPRESA.descricao}
      acoes={
        <>
          <Button href={LINK_WHATSAPP} variant="primary" size="lg">
            Orçar pelo WhatsApp
          </Button>
          <Button href="/cardapio" variant="secondary" size="lg">
            Ver cardápio
          </Button>
        </>
      }
    />
  )
}
