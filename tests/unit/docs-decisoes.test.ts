import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'

/**
 * Os documentos seguem as decisões do Lucas em PAMP-324 (2026-12-11) e o código.
 * Se um número ou uma regra mudar, o doc muda no mesmo PR.
 */
function ler(documento: string): string {
  return readFileSync(join(process.cwd(), documento), 'utf8')
}

describe('documentação x decisões de PAMP-324', () => {
  it('o à vista arredonda para baixo, em PESQUISA.md como no código', () => {
    const pesquisa = ler('docs/PESQUISA.md')
    expect(pesquisa).toContain('R$ 66,72')
    expect(pesquisa).not.toContain('R$ 66,73')
  })

  it('o plano por unidade é cobrado por pizza, não por pessoa', () => {
    const produto = ler('PRODUCT.md')
    expect(produto).toContain('78,50 por pizza')
    expect(produto).not.toContain('78,50 por pessoa')
  })

  it('o estágio 7 e o portão final são estágios diferentes no plano', () => {
    const plano = ler('docs/PLANO-DO-SITE.md')
    expect(plano).not.toContain('SEO, performance e portão final')
    expect(plano).toMatch(/\|\s*7\s*\|\s*SEO, performance e acessibilidade/)
    expect(plano).toMatch(/\|\s*8\s*\|\s*Portão final/)
  })

  it('a tabela "Decisões da página /planos" tem o mesmo número de colunas em todas as linhas', () => {
    const linhas = ler('docs/PESQUISA.md').split('\n')
    const inicio = linhas.findIndex((linha) => linha.startsWith('## Decisões da página /planos'))
    expect(inicio).toBeGreaterThan(-1)

    const tabela: string[] = []
    for (const linha of linhas.slice(inicio + 1)) {
      if (linha.startsWith('## ')) break
      if (linha.startsWith('|')) tabela.push(linha)
    }
    const colunas = (linha: string) => linha.split('|').slice(1, -1).length
    expect(tabela.length).toBeGreaterThan(2)
    for (const linha of tabela) {
      expect(colunas(linha), linha).toBe(colunas(tabela[0] ?? ''))
    }
  })

  it('registra a dúvida sobre os sabores premium da Ilha como pergunta aberta, sem resposta', () => {
    expect(ler('docs/PESQUISA.md')).toMatch(/11\. A Ilha de pizzas serve os sabores premium pelo mesmo R\$ 35,00/)
  })

  it('o count-up de preço aparece como não implementado, não como hook existente', () => {
    expect(ler('docs/BRAND.md')).toContain('previsto, ainda não implementado')
  })

  it('não tem os erros de revisão: "prizes", "pessoas que procurando", "or only", "nossasiqueimas"', () => {
    expect(ler('README.md')).not.toMatch(/\bprizes\b/)
    expect(ler('PRODUCT.md')).not.toContain('pessoas que procurando')
    expect(ler('docs/PESQUISA.md')).not.toMatch(/\bor only\b/)
    expect(ler('docs/BRAND.md')).not.toContain('nossasiqueimas')
  })
})
