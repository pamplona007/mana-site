'use client'

import {
  IconCake,
  IconCrown,
  IconLayoutGrid,
  IconPizza,
  type Icon,
} from '@tabler/icons-react'
import { useId, useRef, useState } from 'react'
import { Card } from '@/components/Card'
import { Eyebrow } from '@/components/Eyebrow'
import {
  CATEGORIAS_SABOR,
  SABORES,
  saboresPorCategoria,
  type CategoriaSabor,
} from '@/data/cardapio'
import styles from './styles.module.scss'

type Filtro = 'todas' | CategoriaSabor

type Aba = {
  id: Filtro
  titulo: string
  Icone: Icon
  total: number
}

const ICONES: Record<CategoriaSabor, Icon> = {
  salgada: IconPizza,
  doce: IconCake,
  premium: IconCrown,
}

const ABAS: readonly Aba[] = [
  { id: 'todas', titulo: 'Todas', Icone: IconLayoutGrid, total: SABORES.length },
  ...CATEGORIAS_SABOR.map((categoria) => ({
    id: categoria.id,
    titulo: categoria.titulo,
    Icone: ICONES[categoria.id],
    total: saboresPorCategoria(categoria.id).length,
  })),
] as const

function BlocoCategoria({ categoria }: { categoria: CategoriaSabor }) {
  const dados = CATEGORIAS_SABOR.find((item) => item.id === categoria)
  const sabores = saboresPorCategoria(categoria)
  const premium = categoria === 'premium'
  const tituloId = useId()

  if (!dados) return null

  return (
    <Card as="article" destaque={premium} className={styles.bloco}>
      <header className={styles.blocoCabecalho}>
        {premium && (
          <span className={styles.selo}>
            <IconCrown size={16} stroke={2} aria-hidden="true" />
            Assinatura da marca
          </span>
        )}
        <Eyebrow tom={premium ? 'acento' : 'creme'}>{sabores.length} sabores</Eyebrow>
        <h2 id={tituloId} className={styles.blocoTitulo}>
          {dados.titulo}
        </h2>
        <p className={styles.blocoDescricao}>{dados.descricao}</p>
        {premium && (
          <p className={styles.premiumNota}>
            O que distingue os premium: búfala, burrata, Parma e melaço — ingredientes de origem
            especial.
          </p>
        )}
      </header>

      <ul className={styles.lista} aria-labelledby={tituloId}>
        {sabores.map((sabor) => (
          <li key={sabor.nome} className={styles.sabor}>
            <span className={styles.marca} aria-hidden="true" />
            <span className={styles.saborNome}>{sabor.nome}</span>
          </li>
        ))}
      </ul>
    </Card>
  )
}

export function CardapioCategorias() {
  const [ativo, setAtivo] = useState<Filtro>('todas')
  const abasRef = useRef<(HTMLButtonElement | null)[]>([])
  const baseId = useId()
  const idAba = (filtro: Filtro) => `${baseId}-aba-${filtro}`
  const idPainel = (filtro: Filtro) => `${baseId}-painel-${filtro}`

  const totalAtivo = ativo === 'todas' ? SABORES.length : saboresPorCategoria(ativo).length
  const tituloAtivo =
    ativo === 'todas' ? null : CATEGORIAS_SABOR.find((categoria) => categoria.id === ativo)?.titulo
  const anuncio =
    ativo === 'todas'
      ? `Mostrando os ${totalAtivo} sabores, de todas as categorias.`
      : `Mostrando ${totalAtivo} sabores da categoria ${tituloAtivo}.`

  function selecionar(filtro: Filtro) {
    setAtivo(filtro)
  }

  function aoTeclar(evento: React.KeyboardEvent<HTMLButtonElement>, indice: number) {
    const teclas: Record<string, number> = {
      ArrowRight: (indice + 1) % ABAS.length,
      ArrowLeft: (indice - 1 + ABAS.length) % ABAS.length,
      Home: 0,
      End: ABAS.length - 1,
    }

    const destino = teclas[evento.key]
    if (destino === undefined) return

    evento.preventDefault()
    const proxima = ABAS[destino]
    if (!proxima) return
    setAtivo(proxima.id)
    abasRef.current[destino]?.focus()
  }

  return (
    <div className={styles.categorias}>
      <div className={styles.abas} role="tablist" aria-label="Filtrar sabores por categoria">
        {ABAS.map((aba, indice) => {
          const selecionada = aba.id === ativo
          const Icone = aba.Icone
          return (
            <button
              key={aba.id}
              ref={(elemento) => {
                abasRef.current[indice] = elemento
              }}
              type="button"
              role="tab"
              id={idAba(aba.id)}
              aria-selected={selecionada}
              aria-controls={idPainel(aba.id)}
              tabIndex={selecionada ? 0 : -1}
              className={styles.aba}
              onClick={() => selecionar(aba.id)}
              onKeyDown={(evento) => aoTeclar(evento, indice)}
            >
              <Icone size={18} stroke={1.9} aria-hidden="true" className={styles.abaIcone} />
              <span>{aba.titulo}</span>
              <span className={styles.contagem} aria-hidden="true">
                {aba.total}
              </span>
              <span className={styles.srOnly}>{aba.total} sabores</span>
            </button>
          )
        })}
      </div>

      <p className={styles.srOnly} role="status" aria-live="polite">
        {anuncio}
      </p>

      {ABAS.map((aba) => (
        <div
          key={aba.id}
          role="tabpanel"
          id={idPainel(aba.id)}
          aria-labelledby={idAba(aba.id)}
          tabIndex={0}
          hidden={aba.id !== ativo}
          className={styles.painel}
        >
          {aba.id === 'todas' ? (
            <div className={styles.gradeCategorias}>
              {CATEGORIAS_SABOR.map((categoria) => (
                <BlocoCategoria key={categoria.id} categoria={categoria.id} />
              ))}
            </div>
          ) : (
            <BlocoCategoria categoria={aba.id} />
          )}
        </div>
      ))}
    </div>
  )
}
