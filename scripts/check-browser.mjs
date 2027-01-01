// Optional end-to-end checks in a fresh local Chrome profile.
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { launch, serve, checkRequests } from './browser.mjs'
import { readPosts } from './content.mjs'
import { smallArt } from './covers.mjs'
import { pageSize } from './listings.mjs'
import { stars } from './constellations.mjs'
import { places } from './walk.mjs'
import { voyages } from './voyage.mjs'
import { stations } from './train.mjs'
import { fish } from './fishing.mjs'
import { scenes } from './postcards.mjs'
import { encodeCard } from '../assets/postcard-data.js'

const posts = readPosts()
const browser = await launch()
let site
try {
  site = await serve('.')
  for (const width of [390, 1440]) {
    const mobile = width === 390
    const context = await browser.newContext({
      viewport: { width, height: mobile ? 844 : 930 }, deviceScaleFactor: mobile ? 3 : 1,
      isMobile: mobile, hasTouch: mobile, locale: 'zh-CN', reducedMotion: 'reduce'
    })
    const page = await context.newPage()
    const files = []
    page.setDefaultTimeout(8000)
    const errors = await checkRequests(page, site.origin)
    page.on('request', req => files.push(new URL(req.url()).pathname))
    const get = selector => page.locator(selector)
    const scheme = () => page.evaluate(() => getComputedStyle(document.documentElement).colorScheme)
    const open = async path => {
      files.length = 0
      await page.goto(site.origin + path, { waitUntil: 'networkidle' })
      await page.evaluate(() => document.fonts.ready)
      assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), path)
      assert(!files.some(file => /(?:\.pdf|book-codes\.json|\/routes\/[^/]+\.json|\/(?:surf|paper|booth-print|search|backup|outline|lamp|loupe|bookmark)\.(?:xml|js|css))$/i.test(file)), path)
      if (!path.startsWith('/booth/')) assert(!files.some(file => file.startsWith('/assets/booth.')), path)
      if (!path.startsWith('/train/')) assert(!files.some(file => /^\/assets\/(?:train|mist)[.-]/.test(file)), path)
      if (!path.startsWith('/train/#mist=')) assert(!files.includes('/assets/train-sketch.js'), path)
      assert(!files.includes('/assets/train-print.js'), path)
      if (!path.startsWith('/voyage/')) assert(!files.some(file => /\/(?:voyage|theatre|channel)\./.test(file)), path)
    }
    const print = async (button, w, h) => {
      const [file] = await Promise.all([page.waitForEvent('download'), get(button).click()])
      const png = readFileSync(await file.path())
      assert.deepEqual([png.readUInt32BE(16), png.readUInt32BE(20)], [w, h])
    }

    await open('/')
    const coast = files.filter(file => /\/(coast|moonlight)(-small)?\.(avif|webp)$/.test(file))
    assert.equal(coast.length, 1)
    assert.equal(coast[0].includes('-small'), mobile)
    assert(!files.some(file => /\/(?:festival-panel\.html|itinerary\.js|festival\.js|dawn.*\.js)$/.test(file)))
    if (mobile) {
      const first = posts[0].cover
      const selected = path => page.waitForFunction(path => {
        const img = document.querySelector('.thumb img')
        return img.complete && img.naturalWidth && new URL(img.currentSrc).pathname === path
      }, path)
      await selected(smallArt(first, 320))
      await get('button[data-view="grid"]').click()
      await selected(smallArt(first, 768))
      if (smallArt(first, 768) !== first) assert(!files.includes(first))
      await get('button[data-view="list"]').click()
    }
    await page.keyboard.press('/')
    await get('.search-filters').waitFor()
    await get('#search input').fill('合照')
    assert.equal(await get('.results a').first().getAttribute('href'), '/booth/')
    await get('#search input').fill('登船')
    assert.equal(await get('.results a').first().getAttribute('href'), '/voyage/')
    await get('#search input').fill('擦雾')
    assert.equal(await get('.results a').first().getAttribute('href'), '/train/')
    await get('#search input').fill('早安')
    assert.equal(await get('.results a').first().getAttribute('href'), '/observatory/#dawn')
    await get('#search input').press('Enter')
    await page.waitForURL(site.origin + '/observatory/#dawn', { waitUntil: 'networkidle' })
    await get('#dawn [data-play]').click()
    assert.equal(await get('#dawn input[type=range]').inputValue(), '100')
    assert(!files.includes('/assets/surf.js'))
    if (mobile) await print('[data-print-dawn]', 2048, 1540)
    await page.keyboard.press('Escape')

    await open('/walk/')
    await get('[data-plan]').click()
    assert(!await get('.embark').isVisible())
    for (const id of ['books', 'sky', 'dawn']) await get('[data-stop=' + id + ']').click()
    await get('[data-done]').click()
    assert(page.url().endsWith('#via=books.sky.dawn'))
    const booth = await get('.trip-photo').getAttribute('href')
    assert.equal(booth, '/booth/#via=books.sky.dawn')
    // At 1440px the pointer lands on Save's edge as the route editor closes.
    if (!mobile) await print('[data-save]', 1800, 2400)
    await get('.directions a').first().click()
    await get('.trip-bar').waitFor()
    await page.waitForLoadState('networkidle')
    files.length = 0
    await get('[data-draw]').click()
    const borrowed = await get('#loan [data-read]').getAttribute('href')
    const { cover } = posts.find(p => p.url === new URL(borrowed, site.origin).pathname)
    const preview = smallArt(cover, 480)
    await get('.loan-art img').evaluate(img => img.decode())
    assert.equal(await get('.loan-art img').getAttribute('src'), preview)
    if (preview !== cover) assert(!files.includes(cover))
    if (mobile) {
      await print('#loan [data-print]', 600, 1800)
      assert(files.includes(cover))
    }
    await page.keyboard.press('Escape')
    await get('.trip-bar li a').nth(1).click()
    await get('[data-autostar]').click()
    await get('.sky-prize').waitFor()
    await page.waitForLoadState('networkidle')
    assert(!files.includes('/assets/dawn.js'))

    await open(booth)
    assert(!files.includes('/assets/itinerary.js'))
    assert(await get('#theme').isVisible() && await get('.studio-head .photo-map').isVisible())
    assert.deepEqual(await get('[data-frame] span').allTextContents(), ['奚书馆', '观星台', '日出码头'])
    await get('[data-cycle=white]').click()
    await get('.shutter').click()
    await get('#photos[open]').waitFor()
    assert.equal(await get('.little-guest').getAttribute('href'), '#pup-little')
    assert.equal(await get('[data-pick][aria-pressed=true]').getAttribute('data-pick'), '2')
    await get('[data-pick="1"]').click()
    // Exercise the manual fallback without using the system clipboard.
    await page.evaluate(() => Object.defineProperty(navigator, 'clipboard', { value: undefined }))
    await get('[data-copy-photo]').click()
    const share = await get('#photos input:visible').inputValue()
    assert.equal(share, site.origin + '/booth/#photo=books.sky.dawn.mail.mail.2')
    assert(!files.some(file => /\/(booth-print|paper)\.js$/.test(file)))
    await page.keyboard.press('Escape')
    await page.waitForURL(site.origin + booth)
    await open('/friends/')
    assert.equal(await get('.photo-invite').getAttribute('href'), '/booth/')
    assert.equal(files.filter(file => /\/friends\.(avif|webp)$/.test(file)).length, 1)
    await open(share.slice(site.origin.length))
    await get('#photos[open]').waitFor()
    assert.equal(await get('.portraits button > svg > use').first().getAttribute('href'), '#portrait-1')
    assert.equal(await get('#photos .photo-map').getAttribute('href'), '/walk/#via=books.sky.dawn')
    if (mobile) await print('[data-export="strip"]', 1440, 2880)
    else {
      await print('[data-export="0"]', 960, 960)
      await page.emulateMedia({ media: 'print' })
      assert(await get('.film').isVisible() && !await get('.photo-actions').isVisible())
      await page.emulateMedia({ media: 'screen' })
    }
    await page.keyboard.press('Escape')
    await page.waitForURL(site.origin + booth)
    assert(await get('[data-frame="1"]').evaluate(button => button === document.activeElement))
    // Printing straight from the viewfinder must use the new pose and hats.
    await get('[data-frame="0"]').click()
    await get('[data-pup=grey] [data-item=bow]').click()
    await page.emulateMedia({ media: 'print' })
    assert(await get('.film').isVisible())
    assert.equal(await get('.little-guest').getAttribute('href'), null)
    assert.equal(await get('.portraits button > svg > use').first().getAttribute('href'), '#portrait-0')
    await page.emulateMedia({ media: 'screen' })
    await open('/booth/#photo=books.books.dawn.mail.mail.2')
    assert(!await get('#photos').isVisible())
    assert.equal(await get('.backdrop').first().getAttribute('href'), '#view-dawn')

    await open('/walk/#via=books.sky.dawn')
    if (!mobile) await get('#theme').click()
    await page.emulateMedia({ media: 'print' })
    assert.equal(await scheme(), 'light')
    assert(!await get('.embark').isVisible() && await get('.walk-ticket').isVisible())
    await page.emulateMedia({ media: 'screen' })
    await get('.embark').click()
    await page.waitForURL(site.origin + '/voyage/#via=books.sky.dawn', { waitUntil: 'networkidle' })
    assert.equal(await get('.voyage-heading a').evaluate(a => a.hash), '#via=books.sky.dawn')
    assert.equal(await get('.site-footer a[href*="/walk/"]').evaluate(a => a.hash), '#via=books.sky.dawn')
    assert(!files.includes('/assets/theatre.js'))
    const embarked = files.length
    await get('.waterways .guide').press('Enter')
    await get('.waterways .guide').click()
    for (const [i, port] of voyages.entries()) {
      if (i > 0) {
        await get('#landfall [data-next]').click()
        for (let n = 0; n < port.board.length && await get('[data-help]').isVisible(); n++) {
          await get('[data-help]').click()
        }
      }
      await get('#landfall[open]').waitFor()
      assert.equal(await get('.opened-letter a').getAttribute('href'), port.post)
      assert.equal(await get('.port.delivered').count(), i + 1)
    }
    await get('.last-secret summary').click()
    assert.equal(await get('.last-secret p').textContent(), '这一回换我来接你')
    assert.deepEqual(files.slice(embarked), [], '切换海图和拆信时不应再发出请求')
    await get('.reply-actions a').click()
    const lastChart = '#chart=' + voyages.at(-1).id + '&via=books.sky.dawn'
    await page.waitForURL(site.origin + '/voyage/theatre/' + lastChart)
    assert.equal(await get('.toy-heading a').evaluate(a => a.hash), lastChart)
    await get('[data-shore="100"]').click()
    assert(await get('.home-note').isVisible())
    await get('.tab-controls input').press('Home')
    assert(await get('.pull-tip').isVisible())
    assert(!files.includes('/assets/paper.js'))
    if (mobile) await print('.workshop-tools [data-save]', 3120, 2088)
    await page.emulateMedia({ media: 'print' })
    assert(await get('.cut-sheet').isVisible() && !await get('.toy-desk').isVisible())
    assert.equal(await scheme(), 'light', '深色模式打印图纸时页边也应是白色')
    await page.emulateMedia({ media: 'screen' })
    if (!mobile) {
      assert.equal(await scheme(), 'dark')
      await get('#theme').click()
    }
    await open('/voyage/#chart=leaf&via=books.sky.dawn')
    assert.equal(await get('.port.delivered').count(), voyages.length)
    await page.evaluate(() => Object.defineProperty(navigator, 'clipboard', { value: undefined }))
    await get('[data-invite]').click()
    assert.equal(await get('.chart-url').inputValue(), site.origin + '/voyage/#chart=leaf')
    await page.evaluate(id => localStorage.removeItem('seal.voyage.' + id), voyages[1].id)
    await open('/walk/#via=books.sky.dawn')
    await get('.embark').click()
    await page.waitForURL(site.origin + '/voyage/#via=books.sky.dawn')
    assert.equal(await get('#port-name span').textContent(), voyages[1].name)
    await open('/voyage/#chart=' + voyages[2].id)
    assert.equal(await get('#port-name span').textContent(), voyages[2].name)

    await open('/archives/')
    assert.equal(await get('.page-title a').getAttribute('href'), '/train/')
    await open('/train/')
    const boarded = files.length
    assert.deepEqual(files.filter(file => /^\/assets\/(?:train|mist)\.js$/.test(file)).sort(),
      ['/assets/mist.js', '/assets/train.js'])
    const ticketHeight = () => get('.rail-ticket').evaluate(ticket => ticket.offsetHeight)
    const initialHeight = await ticketHeight()
    const signWidth = () => get('.car-header h2').evaluate(sign => sign.offsetWidth)
    const initialWidth = await signWidth()
    const pane = await get('.rail-glass canvas').boundingBox()
    if (mobile) {
      for (const x of [.1, .25, .4, .55, .7]) {
        await page.touchscreen.tap(pane.x + pane.width * x, pane.y + pane.height / 2)
      }
    } else {
      await page.mouse.move(pane.x + 30, pane.y + 90)
      await page.mouse.down()
      await page.mouse.move(pane.x + pane.width - 35, pane.y + 90)
      await page.mouse.up()
    }
    await get('.rail-glass.clear').waitFor()
    await get('[data-fog]').click()
    await get('[data-wipe]').press('Enter')
    assert.equal(await get('.punched').count(), 1)
    for (const [i, station] of stations.slice(0, -1).entries()) {
      if (i === 1) {
        await get('[data-forward]').press('Enter')
        await page.keyboard.press('Tab')
        assert(await get('[data-wipe]').evaluate(node => document.activeElement === node), '从车票换站后可直接擦窗')
        await page.keyboard.press('Enter')
      } else if (i) {
        await get('[data-next]').click()
        await get('[data-wipe]').press('Enter')
      }
      assert.equal(await get('.station-note:visible .rail-reading').getAttribute('href'), station.post)
      assert.equal(await get('.punched').count(), i + 1)
      assert.equal(await ticketHeight(), initialHeight, '换站后车票按钮应留在原位')
    }
    await get('[data-forward]').click()
    assert.equal(await get('.station-note:visible').getAttribute('data-station'), 'night')
    assert.equal(await ticketHeight(), initialHeight)
    assert.equal(await signWidth(), initialWidth, '夜班车的站牌不应挤动换站按钮')
    assert.deepEqual(files.slice(boarded), [], '擦亮车窗和换站不需要新请求')
    await get('[data-sketch]').press('Enter')
    await get('[data-shape=seal]').click()
    await get('[data-shape=heart]').click()
    await get('#mist [data-undo]').click()
    await page.evaluate(() => Object.defineProperty(navigator, 'clipboard', { value: undefined }))
    await get('#mist [data-copy]').click()
    const drawing = await get('.mist-url:visible').inputValue()
    assert(drawing.startsWith(site.origin + '/train/#mist=night.v1-'))
    assert(!files.includes('/assets/book-codes.json'))
    if (mobile) {
      await page.setViewportSize({ width: 844, height: 390 })
      assert(await get('#mist').evaluate(n => n.scrollHeight <= n.clientHeight && n.scrollWidth <= n.clientWidth),
        '横屏画画时，工具应在画板旁边')
      await print('#mist [data-save]', 1800, 1220)
      await page.setViewportSize({ width: 390, height: 844 })
    }
    await page.keyboard.press('Escape')
    await open('/train/#stop=ice')
    assert.equal(await get('.punched').count(), stations.length - 1)
    assert(await get('.rail-glass.clear').isVisible())
    await open(drawing.slice(site.origin.length))
    assert(await get('#mist[open] [data-play]').isEnabled())
    if (!mobile) {
      // Start a new drawing while the previous ticket waits for its QR plate.
      await page.route('**/book-codes.json', async route => {
        await get('#mist [data-erase]').click()
        await route.continue()
      }, { times: 1 })
      await print('#mist [data-save]', 1800, 1220)
      assert(await get('#mist [data-undo]').isDisabled())
      assert.match(await get('.mist-hint').textContent(), /画一笔/)
    }
    await page.keyboard.press('Escape')
    await page.waitForURL(site.origin + '/train/#stop=night')

    const illustrated = posts.find(p => /<img [^>]*data-photo[^>]*srcset=/.test(p.html))
    if (illustrated) {
      await open(illustrated.url)
      const photo = get('.prose img[data-photo][srcset]').first()
      const original = await photo.evaluate(img => img.src)
      await photo.click()
      await get('.loupe-frame img').evaluate(img => img.decode())
      assert.equal(await get('.loupe-tools a').evaluate(a => a.href), original)
      assert(!files.includes(new URL(original).pathname))
      await get('[data-zoom]').click()
      await get('.loupe-frame img').evaluate(img => img.decode())
      assert.equal(await get('.loupe-frame img').evaluate(img => img.currentSrc), original)
      await page.keyboard.press('Escape')
    }

    const article = posts.find(p => p.headings.length > 1)
    await open(article.url)
    await get(mobile ? '.chapter-button' : '.toc-more').click()
    await get('.chapter-filter').waitFor()
    assert.equal(await get('#chapters .chapter-row').count(), article.outline.length)
    await get('#chapters .mark-page').click()
    await get('.bookmark-editor [name=note]').fill('一枚书签 🍂')
    await get('.bookmark-editor [type=submit]').click()
    await get('.bookmark-editor [data-done]').click()
    await open('/library/#shelf')
    await get('.saved-books li').waitFor()
    assert.equal(await get('.saved-books p').textContent(), '一枚书签 🍂')
    await get('[data-backup]').click()
    await get('[data-pack]').waitFor()

    await open(posts.find(p => p.pdf).url)
    await get('.byline .mark-page').click()
    await get('.bookmark-editor [name=page]').fill('1')
    assert(!files.some(file => /\.pdf$/i.test(file)))
    await open('/?festival=moon')
    await get('.festival-game[data-story=moon] .festival-stage svg').first().waitFor()
    const letter = scenes[0]
    await open('/postcards/' + encodeCard({
      scene: letter.id, stamp: letter.stamp, post: letter.post,
      to: '旅客', from: '小白', note: '一路好风。', date: '2027-01-01'
    }))
    const stamps = await get('.postage img').evaluateAll(images => images.map(image => new URL(image.src).pathname))
    assert.deepEqual(files.filter(file => stamps.includes(file)), [stamps[0]], '收信时只要随信的一枚邮票')
    await get('.envelope').click()
    await get('#save-postcard:enabled').waitFor()
    assert.equal(await get('.attachment').getAttribute('href'), letter.post)
    await open('/postcards/?sky=seal')
    await get('.postal-desk').waitFor()
    assert.equal(await get('[data-scene][aria-pressed=true]').getAttribute('data-scene'), 'stars')
    await open('/fishing/')
    const lake = files.filter(file => /\/fishing\/(day|night)(-small)?\.(avif|webp)$/.test(file))
    assert.equal(lake.length, 1)
    assert.equal(lake[0].includes('-small'), mobile)
    assert(lake[0].includes('/day'))
    const portraits = await get('#journal img').evaluateAll(images => images.map(image => new URL(image.src).pathname))
    assert(portraits.length && !files.some(file => portraits.includes(file)))
    assert(!files.includes('/assets/fishing-card.js'))
    await get('.cast').click()
    await get('#letter[open]').waitFor()
    assert.deepEqual(errors, [])
    await context.close()
    console.log(width + 'px · 站内游览、按需加载、书签、互动与图片保存检查通过。')
  }

  // Check the fallback readers actually see, including covers in noscript.
  const context = await browser.newContext({
    javaScriptEnabled: false, isMobile: true, viewport: { width: 320, height: 568 }
  })
  const page = await context.newPage()
  const errors = await checkRequests(page, site.origin)
  const blockedModules = new Set()
  for (const [path, selector, total] of [
    ['/', '.thumb img', Math.min(pageSize, posts.length)],
    ['/library/', '[data-post] > a', posts.length],
    ['/walk/', '.cape-art a', places.length],
    ['/booth/', '.proofs a', 3],
    ['/train/', '.station-note .rail-reading', stations.length],
    ['/voyage/', '.mail-slip a', voyages.length],
    ['/voyage/theatre/', '.paper-stage', 1],
    ['/observatory/', '.star-story', stars.length],
    ['/fishing/', '#journal img', fish.length],
    ['/postcards/', '.full-art', scenes.length]
  ]) {
    await page.goto(site.origin + path)
    await page.evaluate(() => document.fonts.ready)
    // With JS disabled, Chromium reports a deliberate CSP block for each
    // modulepreload. Only accept that result for declared, same-site modules.
    const hints = page.locator('link[rel=modulepreload]')
    for (const url of await hints.evaluateAll(links => links.map(link => link.href))) {
      assert.equal(new URL(url).origin, site.origin)
      blockedModules.add('csp ' + url)
    }
    assert.equal(await page.locator(selector).filter({ visible: true }).count(), total, path)
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), path)
  }
  assert.deepEqual(errors.filter(error => !blockedModules.has(error)), [])
  await context.close()
  console.log('320px · 关闭 JavaScript 时的封面、书目、地图、合照、慢车、回信、纸剧场、星图故事、鱼图鉴与明信片检查通过。')
} finally {
  await browser.close()
  site?.close()
}
