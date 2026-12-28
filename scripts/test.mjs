import assert from 'node:assert/strict'
import { readdir, readFile } from 'node:fs/promises'
import { chromium } from 'playwright'

const files = ['app.js', 'content.js', 'index.html', 'style.css']
assert.deepEqual((await readdir('dist')).sort(), files)
for (const name of files) assert.deepEqual(await readFile('dist/' + name), await readFile(name))

function shape(value) {
  if (Array.isArray(value)) return value.map(shape)
  if (typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, shape(item)]))
  }
  assert.equal(typeof value, 'string')
  assert.ok(value.trim())
  return 'string'
}

const browser = await chromium.launch()
try {
  const descriptions = {
    es: 'CV de Juan Gerardo Soriano Soto, ingeniero de software backend senior en Monterrey, México, especializado en Ruby on Rails, PostgreSQL e integraciones de API.',
    en: 'CV of Juan Gerardo Soriano Soto, a senior backend software engineer based in Monterrey, Mexico, specializing in Ruby on Rails, PostgreSQL, and API integrations.',
  }
  const url = new URL('../dist/index.html', import.meta.url).href
  const staticPage = await browser.newPage({ javaScriptEnabled: false })
  await staticPage.goto(url)
  assert.equal(await staticPage.locator('html').getAttribute('lang'), 'es')
  assert.equal(await staticPage.locator('meta[name="description"]').count(), 1)
  assert.equal(
    await staticPage.locator('meta[name="description"]').getAttribute('content'),
    descriptions.es
  )
  await staticPage.close()

  const page = await browser.newPage()
  const errors = []
  page.on('pageerror', (error) => errors.push(error.message))
  page.on('requestfailed', (request) => errors.push(request.url()))
  await page.goto(url)
  const description = page.locator('meta[name="description"]')
  const data = await page.evaluate('profile')
  assert.deepEqual(shape(data.es), shape(data.en))
  assert.equal(await page.evaluate('document.styleSheets.length'), 1)
  for (const lang of ['es', 'en']) {
    if (lang === 'en') await page.click('#language')
    assert.equal(await page.locator('html').getAttribute('lang'), lang)
    assert.equal(await description.count(), 1)
    assert.equal(await description.getAttribute('content'), descriptions[lang])
    for (const theme of ['ruby', 'classic', 'ats']) {
      await page.click(`[data-design="${theme}"]`)
      assert.equal(await page.locator('body').getAttribute('data-theme'), theme)
      for (const length of ['compact', 'extended']) {
        await page.click(`button[data-length="${length}"]`)
        const copy = data[lang]
        const text = await page.locator('main').innerText()
        assert.equal(await page.locator('h1').textContent(), data.name)
        for (const heading of copy.headings)
          assert.ok(text.toLowerCase().includes(heading.toLowerCase()))
        assert.equal(
          await page.locator('main > section > article').count(),
          copy.jobs.length + (length === 'extended' ? 1 + copy.details.length : 0)
        )
        assert.equal(
          await page.locator('address a').first().getAttribute('href'),
          'mailto:' + data.email
        )
        for (const width of [390, 1280]) {
          await page.setViewportSize({ width, height: 900 })
          assert.ok(
            await page.evaluate('document.documentElement.scrollWidth <= innerWidth'),
            `${lang} ${theme} ${length} ${width}`
          )
        }
      }
    }
  }
  await page.click('#language')
  assert.equal(await page.locator('html').getAttribute('lang'), 'es')
  assert.equal(await description.count(), 1)
  assert.equal(await description.getAttribute('content'), descriptions.es)
  assert.deepEqual(errors, [])
  console.log('24 vistas verificadas en Chromium')
} finally {
  await browser.close()
}
