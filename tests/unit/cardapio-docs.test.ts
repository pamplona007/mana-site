import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { SABORES, saboresPorCategoria } from '@/data/cardapio'

/**
 * O catálogo documentado precisa refletir a camada de dados (que espelha
 * `mana-orcamentos`). O número não é escrito à mão nos docs: ele é derivado.
 */
const DOCUMENTOS = ['PRODUCT.md', 'docs/PESQUISA.md', 'docs/PLANO-DO-SITE.md'] as const

describe('documentação do cardápio', () => {
  it('não fixa uma contagem que divergiu do catálogo', () => {
    for (const documento of DOCUMENTOS) {
      const texto = readFileSync(join(process.cwd(), documento), 'utf8')
      expect(texto).not.toMatch(/33 sabores/)
    }
  })

  it('bate com a contagem derivada de src/data/cardapio.ts', () => {
    const total = SABORES.length
    const salgadas = saboresPorCategoria('salgada').length
    const doces = saboresPorCategoria('doce').length
    const premium = saboresPorCategoria('premium').length

    const produto = readFileSync(join(process.cwd(), 'PRODUCT.md'), 'utf8')
    expect(produto).toContain(`${total} sabores: ${salgadas} salgados, ${doces} doces, ${premium} premium`)

    for (const documento of ['docs/PESQUISA.md', 'docs/PLANO-DO-SITE.md'] as const) {
      expect(readFileSync(join(process.cwd(), documento), 'utf8')).toContain(`${total} sabores`)
    }
  })
})
