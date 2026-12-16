import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'

const raiz = process.cwd()

function ler(caminho: string): string {
  return readFileSync(resolve(raiz, caminho), 'utf8')
}

// O bloco "Profundidades e véus derivados da paleta" começa neste marcador:
// `--ink-deep`, `--espresso-deep`, `--alert-text` e os véus `rgba(...)` são
// derivados da paleta e ficam FORA da tabela editorial de `docs/BRAND.md`.
// Só o bloco "Palette" é comparado com a tabela.
const FIM_DO_BLOCO_DE_PALETA = 'Profundidades e véus derivados da paleta'

function tokensDaPaletaDoScss(): Map<string, string> {
  const scss = ler('src/styles/tokens.scss')
  const inicio = scss.indexOf('// ── Palette')
  const fim = scss.indexOf(FIM_DO_BLOCO_DE_PALETA)
  if (inicio === -1 || fim === -1 || fim <= inicio) {
    throw new Error('não encontrei o bloco "Palette" delimitado em src/styles/tokens.scss')
  }

  const tokens = new Map<string, string>()
  for (const match of scss.slice(inicio, fim).matchAll(/--([a-z0-9-]+):\s*(#[0-9a-fA-F]{3,8});/g)) {
    const [, nome, hex] = match
    if (nome && hex) tokens.set(nome, hex.toUpperCase())
  }
  return tokens
}

function tokensDaTabela(): Map<string, string> {
  const brand = ler('docs/BRAND.md')
  const tokens = new Map<string, string>()
  for (const match of brand.matchAll(/\|\s*`--([a-z0-9-]+)`\s*\|\s*`(#[0-9a-fA-F]{3,8})`\s*\|/g)) {
    const [, nome, hex] = match
    if (nome && hex) tokens.set(nome, hex.toUpperCase())
  }
  return tokens
}

describe('src/styles/global.scss', () => {
  it('os véus de fundo vêm dos tokens, sem rgba() literal', () => {
    expect(ler('src/styles/global.scss')).not.toMatch(/rgba\(/)
  })
})

describe('docs/BRAND.md x src/styles/tokens.scss', () => {
  it('todo token do bloco "Palette" está documentado com o mesmo hex', () => {
    const tabela = tokensDaTabela()
    for (const [nome, hex] of tokensDaPaletaDoScss()) {
      expect(tabela.get(nome), `--${nome} existe em tokens.scss mas não em docs/BRAND.md`).toBe(hex)
    }
  })

  it('cada token documentado existe no bloco "Palette" com o mesmo hex', () => {
    const paleta = tokensDaPaletaDoScss()
    for (const [nome, hex] of tokensDaTabela()) {
      expect(paleta.get(nome), `--${nome} está em docs/BRAND.md mas não em tokens.scss`).toBe(hex)
    }
  })

  it('não guarda o hex antigo de --cream-faint', () => {
    expect(tokensDaTabela().get('cream-faint')).toBe('#9A8B74')
  })

  it('nenhum documento cita o valor antigo de --cream-faint', () => {
    // Montado em fragmentos de propósito: o literal antigo não deve aparecer
    // no repositório fora do histórico do git, nem como agulha de teste.
    const hexAntigo = ['#8A', '7B65'].join('')
    for (const doc of ['docs/BRAND.md', 'README.md', 'CLAUDE.md', 'PRODUCT.md', 'docs/PESQUISA.md', 'docs/PLANO-DO-SITE.md']) {
      expect(ler(doc).toUpperCase()).not.toContain(hexAntigo)
    }
  })
})
