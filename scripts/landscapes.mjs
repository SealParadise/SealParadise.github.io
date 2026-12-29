// Optional offline encoding, like thumbnails and figures. Never touch the WebP originals.
import { execFileSync } from 'node:child_process'
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { landscapes } from './covers.mjs'

const names = process.argv.length > 2 ? process.argv.slice(2) : landscapes
if (!names.every(name => landscapes.includes(name))) throw Error('可用的场景为 ' + landscapes.join('、'))
const dir = mkdtempSync(join(tmpdir(), 'seal-landscapes-'))
const png = join(dir, 'scene.png'), avif = join(dir, 'scene.avif')
try {
  for (const name of names) {
    const source = 'assets/art/' + name + '.webp'
    const target = 'assets/art/' + name + '.avif'
    execFileSync('dwebp', ['-quiet', source, '-o', png])
    execFileSync('avifenc', ['-j', '2', '-s', '5', '-q', '66', '-y', '420', '-a', 'tune=ssim', png, avif])
    const bytes = readFileSync(avif)
    if (bytes.length >= readFileSync(source).length) throw Error(name + ' 的 AVIF 没有减小')
    if (existsSync(target) && readFileSync(target).equals(bytes)) continue
    writeFileSync(target, bytes)
    console.log('已更新', target)
  }
} finally { rmSync(dir, { recursive: true, force: true }) }
