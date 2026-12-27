import { createServer } from 'node:http'
import { execFileSync } from 'node:child_process'
import { readFileSync, statSync, watch } from 'node:fs'
import sirv from 'sirv'

function build() {
  execFileSync(process.execPath, ['scripts/build.mjs'], { stdio: 'inherit' })
}

if (process.argv.includes('--watch')) {
  build()
  let timer
  for (const dir of ['content', 'scripts']) {
    watch(dir, {recursive: true}, () => {
      clearTimeout(timer)
      timer = setTimeout(() => {
        try { build() } catch { console.error('构建失败，修正后保存即可重试。') }
      }, 160)
    })
  }
}

const port = Number(process.env.PORT || 4173)
const serve = sirv('.', { dev: true, etag: true, extensions: ['html'] })
function missing(res) {
  res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' })
  res.end(readFileSync('404.html'))
}

createServer((req, res) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') return missing(res)
  try {
    const url = new URL(req.url, 'http://localhost')
    const path = decodeURIComponent(url.pathname)
    if (!/^\/(?:(?:assets|medias|archives|categories|tags|about|friends|fishing|postcards|page|\d{4})(?:\/|$)|(?:404\.html|index\.html|atom\.xml|robots\.txt|sitemap\.xml|search\.xml|favicon\.png)?$)/.test(path)
        || path.includes('\\') || path.includes('\0') || path.split('/').some(part => part.startsWith('.'))) return missing(res)
    if (!path.endsWith('/') && statSync('.' + path, {throwIfNoEntry: false})?.isDirectory()) {
      res.writeHead(301, { Location: url.pathname + '/' + url.search })
      return res.end()
    }
    req.url = url.pathname
    serve(req, res, () => missing(res))
  } catch {
    missing(res)
  }
}).listen(port, '127.0.0.1', () => console.log(`本地预览 http://127.0.0.1:${port}/`))
