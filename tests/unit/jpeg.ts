import { readFileSync } from 'node:fs'

/** Largura e altura de um JPEG, lidas do marcador SOF. Sem biblioteca de imagem. */
export function dimensoesJpeg(caminho: string): { largura: number; altura: number } {
  const arquivo = readFileSync(caminho)
  let posicao = 2

  while (posicao < arquivo.length - 9) {
    if (arquivo[posicao] !== 0xff) {
      posicao += 1
      continue
    }

    const marcador = arquivo[posicao + 1] ?? 0
    const ehSOF = marcador >= 0xc0 && marcador <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marcador)
    if (ehSOF) {
      return {
        altura: arquivo.readUInt16BE(posicao + 5),
        largura: arquivo.readUInt16BE(posicao + 7),
      }
    }
    posicao += 2 + arquivo.readUInt16BE(posicao + 2)
  }

  throw new Error(`Sem marcador de tamanho em ${caminho}`)
}

/** Diz se o JPEG tem um segmento APP1 Exif, onde ficam câmera e GPS. */
export function temExif(caminho: string): boolean {
  const arquivo = readFileSync(caminho)
  let posicao = 2

  while (posicao < arquivo.length - 4) {
    if (arquivo[posicao] !== 0xff) {
      posicao += 1
      continue
    }

    const marcador = arquivo[posicao + 1] ?? 0
    if (marcador === 0xda) {
      return false
    }
    if (marcador === 0xe1 && arquivo.toString('latin1', posicao + 4, posicao + 10) === 'Exif\0\0') {
      return true
    }
    posicao += 2 + arquivo.readUInt16BE(posicao + 2)
  }

  return false
}
