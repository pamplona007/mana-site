import { mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import { temExif } from './jpeg'

/** Segmento APP1 com identificador Exif, o que câmera e GPS gravam. */
const SEGMENTO_EXIF = Buffer.from([0xff, 0xe1, 0x00, 0x08, 0x45, 0x78, 0x69, 0x66, 0x00, 0x00])

/** Segmento APP0 JFIF, o cabeçalho de um JPEG sem metadados de câmera. */
const SEGMENTO_JFIF = Buffer.from([
  0xff, 0xe0, 0x00, 0x10, 0x4a, 0x46, 0x49, 0x46, 0x00, 0x01, 0x01, 0x00, 0x00, 0x01, 0x00, 0x01, 0x00, 0x00,
])

/** SOI, um segmento de aplicação e SOS: onde temExif para de procurar. */
function jpegComSegmento(segmento: Buffer): Buffer {
  const soi = Buffer.from([0xff, 0xd8])
  const sos = Buffer.from([0xff, 0xda, 0x00, 0x02, 0xff, 0xd9])
  return Buffer.concat([soi, segmento, sos])
}

describe('temExif', () => {
  let pasta: string

  beforeAll(() => {
    pasta = mkdtempSync(join(tmpdir(), 'jpeg-'))
    writeFileSync(join(pasta, 'com-exif.jpg'), jpegComSegmento(SEGMENTO_EXIF))
    writeFileSync(join(pasta, 'sem-exif.jpg'), jpegComSegmento(SEGMENTO_JFIF))
  })

  afterAll(() => {
    rmSync(pasta, { recursive: true, force: true })
  })

  it('dá true quando o JPEG tem segmento APP1 Exif', () => {
    expect(temExif(join(pasta, 'com-exif.jpg'))).toBe(true)
  })

  it('dá false quando o JPEG só tem cabeçalho JFIF', () => {
    expect(temExif(join(pasta, 'sem-exif.jpg'))).toBe(false)
  })
})
