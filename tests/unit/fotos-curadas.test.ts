import { existsSync, readdirSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { dimensoesJpeg, temExif } from './jpeg'
import { FOTOS_APROVADAS, FOTOS_EXISTENTES } from './fotos-curadas-lista'

const PASTA_IMAGENS = join(process.cwd(), 'public', 'images')

/** Peso máximo por foto, para a página não ficar pesada. */
const TAMANHO_MAXIMO_BYTES = 600 * 1024

describe('fotos curadas em public/images', () => {
  it('tem todas as fotos aprovadas e mantém as 3 que já existiam', () => {
    for (const arquivo of [...FOTOS_EXISTENTES, ...FOTOS_APROVADAS]) {
      expect(existsSync(join(PASTA_IMAGENS, arquivo)), arquivo).toBe(true)
    }
  })

  it('não tem arquivo extra em public/images além das fotos conhecidas', () => {
    const esperadas = new Set<string>([...FOTOS_EXISTENTES, ...FOTOS_APROVADAS])
    const encontradas = readdirSync(PASTA_IMAGENS)

    expect(encontradas.filter((arquivo) => !esperadas.has(arquivo))).toEqual([])
  })

  it('nomes das fotos aprovadas em kebab-case, minúsculos e sem acento', () => {
    for (const arquivo of FOTOS_APROVADAS) {
      expect(arquivo, arquivo).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*\.jpg$/)
    }
  })

  it('cada foto aprovada tem pelo menos 1280 px de largura', () => {
    for (const arquivo of FOTOS_APROVADAS) {
      expect(dimensoesJpeg(join(PASTA_IMAGENS, arquivo)).largura, arquivo).toBeGreaterThanOrEqual(1280)
    }
  })

  it('nenhuma foto aprovada traz dados Exif, como GPS e modelo da câmera', () => {
    for (const arquivo of FOTOS_APROVADAS) {
      expect(temExif(join(PASTA_IMAGENS, arquivo)), arquivo).toBe(false)
    }
  })

  it('cada foto aprovada pesa até 600 KB', () => {
    for (const arquivo of FOTOS_APROVADAS) {
      expect(statSync(join(PASTA_IMAGENS, arquivo)).size, arquivo).toBeLessThanOrEqual(TAMANHO_MAXIMO_BYTES)
    }
  })
})
