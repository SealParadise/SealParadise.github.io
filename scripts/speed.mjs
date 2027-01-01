// npm run speed -- [--before .cache/previous] [--runs 5] [--slow] [--grid] / /page/5/
import { parseArgs } from 'node:util'
import { launch, serve, checkRequests } from './browser.mjs'

const { values, positionals } = parseArgs({ allowPositionals: true, options: {
  before: { type: 'string' }, runs: { type: 'string', default: '5' },
  'max-kib': { type: 'string' },
  date: { type: 'string' }, slow: { type: 'boolean' }, grid: { type: 'boolean' }, json: { type: 'boolean' }
}})
const runs = Number(values.runs)
const paths = positionals.length ? positionals : ['/']
if (!Number.isSafeInteger(runs) || runs < 1) throw Error('请用 --runs 指定正整数')
if (paths.some(p => !/^\/(?!\/)/.test(p) || p.includes('\\'))) throw Error('请输入站内路径，例如 / 或 /library/')
const network = values.slow ? { kbps: 1600, latency: 180, cpu: 6 } : { kbps: 4000, latency: 90, cpu: 4 }
const devices = [
  { width: 390, height: 844, scale: 3 },
  { width: 1440, height: 930, scale: 1 }
]
if (values['max-kib'] !== undefined) {
  const caps = values['max-kib'].split(',').map(Number)
  if (caps.length > devices.length || caps.some(cap => !Number.isSafeInteger(cap) || cap < 1)) {
    throw Error('请用 --max-kib 指定正整数，或分别填写手机、桌面上限，例如 260,340')
  }
  devices.forEach((d, i) => { d.maxKiB = caps[i] ?? caps[0] })
}

function observe() {
  const stats = window.pageStats = { lcp: 0, cls: 0 }
  let first = 0, last = 0, sum = 0
  new PerformanceObserver(list => {
    for (const entry of list.getEntries()) stats.lcp = entry.startTime
  }).observe({ type: 'largest-contentful-paint', buffered: true })
  new PerformanceObserver(list => {
    for (const { hadRecentInput, startTime, value } of list.getEntries()) {
      if (hadRecentInput) continue
      if (!sum || startTime - last >= 1000 || startTime - first >= 5000) {
        first = startTime
        sum = 0
      }
      last = startTime
      sum += value
      stats.cls = Math.max(stats.cls, sum)
    }
  }).observe({ type: 'layout-shift', buffered: true })
}

async function measure(browser, { origin }, path, { width, height, scale, maxKiB }) {
  const context = await browser.newContext({
    viewport: { width, height }, deviceScaleFactor: scale, locale: 'zh-CN',
    timezoneId: 'Asia/Shanghai', isMobile: width < 600, hasTouch: width < 600
  })
  try {
    const page = await context.newPage()
    const errors = await checkRequests(page, origin)
    if (values.grid) await page.addInitScript(() => localStorage.setItem('seal.view', 'grid'))
    // Choose a festival date without replacing the browser's performance clock.
    if (values.date) {
      const date = Date.parse(values.date + 'T12:00:00+08:00')
      if (!Number.isFinite(date)) throw Error('日期应为 YYYY-MM-DD')
      await page.addInitScript(time => {
        const Original = Date
        window.Date = class extends Original {
          constructor(...args) { super(...(args.length ? args : [time])) }
          static now() { return time }
        }
      }, date)
    }
    await page.addInitScript(observe)
    const cdp = await context.newCDPSession(page)
    await cdp.send('Network.enable')
    await cdp.send('Network.setCacheDisabled', { cacheDisabled: true })
    await cdp.send('Network.emulateNetworkConditions', {
      offline: false, latency: network.latency, connectionType: 'cellular4g',
      downloadThroughput: network.kbps * 125, uploadThroughput: network.kbps * 62.5
    })
    await cdp.send('Emulation.setCPUThrottlingRate', { rate: network.cpu })
    await page.goto(origin + path, { waitUntil: 'networkidle', timeout: 60000 })
    await page.evaluate(() => document.fonts.ready)
    await page.waitForFunction(() => window.pageStats.lcp > 0, null, { timeout: 5000 })
    if (errors.length) throw Error(errors.join('\n'))
    return await page.evaluate(trackSizes => {
      const resources = ['navigation', 'resource'].flatMap(k => performance.getEntriesByType(k))
      const largest = trackSizes ? resources.sort((a, b) => b.encodedBodySize - a.encodedBodySize)
        .slice(0, 4).map(e => [new URL(e.name).pathname, e.encodedBodySize]) : undefined
      return {
        ...window.pageStats, fcp: performance.getEntriesByName('first-contentful-paint')[0].startTime,
        bytes: resources.reduce((n, e) => n + e.encodedBodySize, 0), requests: resources.length, largest
      }
    }, Boolean(maxKiB))
  } finally { await context.close() }
}

function median(rows, field) {
  const series = rows.map(r => r[field]).sort((a, b) => a - b)
  const i = series.length >> 1
  return series.length % 2 ? series[i] : (series[i - 1] + series[i]) / 2
}

const browser = await launch()
const sites = new Map()
try {
  if (values.before) sites.set('before', await serve(values.before))
  sites.set('current', await serve('.'))
  const samples = [], summary = []
  for (const path of paths) for (const device of devices) {
    const { width } = device
    const measurements = new Map([...sites.keys()].map(key => [key, []]))
    for (let i = 0; i < runs; i++) {
      for (const [version, server] of (i % 2 ? [...sites].reverse() : sites)) {
        const row = await measure(browser, server, path, device)
        measurements.get(version).push(row)
        samples.push({ path, width, version, i, ...row })
      }
    }
    for (const [version, rows] of measurements) {
      const bytes = median(rows, 'bytes')
      // Apply optional limits only to the candidate. Don't fail on timing noise.
      if (version === 'current' && device.maxKiB && bytes > device.maxKiB * 1024) {
        const nearest = rows.toSorted((a, b) => Math.abs(a.bytes - bytes) - Math.abs(b.bytes - bytes))[0]
        const list = nearest.largest.map(([file, size]) => file + ' (' + Math.round(size / 1024) + ' KiB)')
        console.error(path, width + 'px', (bytes / 1024).toFixed(2) + ' KiB 超过 ' + device.maxKiB + ' KiB')
        console.error('接近中位数的一次访问中，最大的文件有', list.join('、'))
        process.exitCode = 1
      }
      summary.push({ path, width, version,
        KiB: Math.round(bytes / 1024), requests: median(rows, 'requests'),
        'FCP ms': Math.round(median(rows, 'fcp')), 'LCP ms': Math.round(median(rows, 'lcp')),
        CLS: Number(median(rows, 'cls').toFixed(4)) })
    }
    if (!values.json) console.log(path, width + 'px', '已测完')
  }
  const config = { chrome: browser.version(), date: values.date || new Date().toISOString(),
    view: values.grid ? 'grid' : 'list', runs, devices, ...network }
  if (values.json) console.log(JSON.stringify({ config, summary, samples }, null, 2))
  else {
    console.log(`Chrome ${config.chrome} · ${network.kbps} kbps · 延迟 ${network.latency} ms · CPU 降速 ${network.cpu} 倍 · ${runs} 次冷启动中位数`)
    console.table(summary)
  }
} finally {
  for (const site of sites.values()) site.close()
  await browser.close()
}
