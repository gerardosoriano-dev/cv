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
  const page = await browser.newPage()
  const errors = []
  page.on('pageerror', (error) => errors.push(error.message))
  page.on('requestfailed', (request) => errors.push(request.url()))
  await page.goto(new URL('../dist/index.html', import.meta.url).href)
  const data = await page.evaluate('profile')
  assert.deepEqual(shape(data.es), shape(data.en))
  assert.equal(await page.evaluate('document.styleSheets.length'), 1)
  for (const lang of ['es', 'en']) {
    if (lang === 'en') await page.click('#language')
    assert.equal(await page.locator('html').getAttribute('lang'), lang)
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
  assert.deepEqual(errors, [])
  console.log('24 vistas verificadas en Chromium')
} finally {
  await browser.close()
}
