import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join, relative } from 'node:path'
import { describe, expect, it } from 'vitest'

/**
 * Regra do epic: nenhum valor comercial escrito à mão fora de `src/data/`.
 * Preço, desconto, sinal e deslocamento são importados; a formatação passa
 * pelo único formatador pt-BR (`src/utils/money.ts`).
 */
const RAIZ = join(process.cwd(), 'src')

function arquivos(pasta: string): string[] {
  return readdirSync(pasta).flatMap((nome) => {
    const caminho = join(pasta, nome)
    return statSync(caminho).isDirectory() ? arquivos(caminho) : [caminho]
  })
}

function semComentarios(codigo: string): string {
  return codigo.replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|[^:])\/\/.*$/gm, '$1')
}

const UI = arquivos(RAIZ).filter((caminho) => {
  const relativo = relative(RAIZ, caminho)
  return /\.(tsx|scss)$/.test(caminho) && !relativo.startsWith('data/')
})

const TSX = UI.filter((caminho) => caminho.endsWith('.tsx'))

describe('valores comerciais', () => {
  it('há arquivos de UI para inspecionar', () => {
    expect(TSX.length).toBeGreaterThan(10)
  })

  it('nenhum JSX escreve preço com "R$" seguido de número', () => {
    for (const caminho of TSX) {
      const codigo = semComentarios(readFileSync(caminho, 'utf8'))
      expect(codigo, relative(RAIZ, caminho)).not.toMatch(/R\$\s?\d/)
    }
  })

  it('nenhum JSX escreve valor decimal em pt-BR ou os preços de tabela', () => {
    for (const caminho of TSX) {
      const codigo = semComentarios(readFileSync(caminho, 'utf8'))
      expect(codigo, relative(RAIZ, caminho)).not.toMatch(/\d,\d{2}\b/)
      expect(codigo, relative(RAIZ, caminho)).not.toMatch(/\b(117\.6|58\.8|78\.5)\b/)
    }
  })

  it('formatação monetária só existe em src/utils/money.ts', () => {
    for (const caminho of TSX) {
      const codigo = semComentarios(readFileSync(caminho, 'utf8'))
      expect(codigo, relative(RAIZ, caminho)).not.toMatch(/toFixed\(|Intl\.NumberFormat|toLocaleString/)
    }
  })

  it('nenhum SCSS usa hex solto (cor sai dos tokens)', () => {
    const scss = UI.filter(
      (caminho) => caminho.endsWith('.module.scss') || caminho.endsWith('global.scss'),
    )
    expect(scss.length).toBeGreaterThan(10)
    for (const caminho of scss) {
      const codigo = semComentarios(readFileSync(caminho, 'utf8'))
      expect(codigo, relative(RAIZ, caminho)).not.toMatch(/#[0-9a-fA-F]{3,8}\b/)
    }
  })
})
