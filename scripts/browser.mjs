import { createServer } from 'node:http'
import { once } from 'node:events'
import { readFileSync } from 'node:fs'
import { extname, join } from 'node:path'
import { gzipSync } from 'node:zlib'
import { chromium } from 'playwright-core'
import { publicPath } from './local.mjs'

export const launch = () => chromium.launch({
  headless: true, args: ['--mute-audio'],
  ...(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : { channel: 'chrome' })
})

export async function checkRequests(page, origin) {
  const errors = []
  await page.context().route(url => /^https?:$/.test(url.protocol) && url.origin !== origin, route => route.abort())
  page.on('pageerror', e => errors.push(e.message))
  page.on('response', res => { if (res.status() >= 400) errors.push(res.status() + ' ' + res.url()) })
  page.on('requestfailed', req => {
    const message = req.failure()?.errorText
    // Chrome cancels its old favicon request on a quick location change.
    // Keep reporting actual failures, including the same SVG in the header.
    if (message === 'net::ERR_ABORTED' && req.resourceType() === 'other' && req.url() === origin + '/assets/seal.svg') return
    errors.push(message + ' ' + req.url())
  })
  return errors
}

const types = {
  html: 'text/html', js: 'text/javascript', css: 'text/css', svg: 'image/svg+xml',
  xml: 'application/xml', json: 'application/json', woff2: 'font/woff2', webp: 'image/webp',
  png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', avif: 'image/avif', pdf: 'application/pdf'
}

// Same local transport for the published files in both folders. Cache the
// compressed bytes on this side only. Every visit starts with a cold browser.
export async function serve(root) {
  readFileSync(join(root, 'index.html'))
  const cache = new Map()
  const server = createServer((req, res) => {
    try {
      const path = decodeURIComponent(new URL(req.url, 'http://localhost').pathname)
      if (req.method !== 'GET' || !publicPath(path)) throw Error()
      const file = join(root, path, path.endsWith('/') ? 'index.html' : '')
      if (!cache.has(file)) {
        const ext = extname(file).slice(1).toLowerCase()
        if (!Object.hasOwn(types, ext)) throw Error()
        let body = readFileSync(file)
        const headers = { 'content-type': types[ext], 'cache-control': 'no-store' }
        if (['html', 'js', 'css', 'svg', 'json', 'xml'].includes(ext)) {
          body = gzipSync(body)
          headers['content-type'] += '; charset=utf-8'
          headers['content-encoding'] = 'gzip'
        }
        headers['content-length'] = body.length
        cache.set(file, { body, headers })
      }
      const { headers, body } = cache.get(file)
      res.writeHead(200, headers).end(body)
    } catch { res.writeHead(404).end() }
  })
  server.listen(0, '127.0.0.1')
  await once(server, 'listening')
  return { origin: 'http://127.0.0.1:' + server.address().port, close: () => server.close() }
}
