/* global document, window */

import assert from 'node:assert/strict'
import { once } from 'node:events'
import { readFile } from 'node:fs/promises'
import { createServer } from 'node:http'
import { chromium } from 'playwright'

const files = ['app.js', 'content.js', 'index.html', 'style.css']
const types = { html: 'text/html', css: 'text/css', js: 'text/javascript' }
const server = createServer(async (request, response) => {
  const name = request.url === '/' ? 'index.html' : request.url.slice(1)
  if (!files.includes(name)) return response.writeHead(404).end()
  response.writeHead(200, { 'Content-Type': types[name.split('.').at(-1)] + '; charset=utf-8' })
  response.end(await readFile('dist/' + name))
})

const browser = await chromium.launch()
try {
  server.listen(0, '127.0.0.1')
  await once(server, 'listening')
  const page = await browser.newPage()
  const errors = []
  page.on('pageerror', (error) => errors.push(error.message))
  page.on('requestfailed', (request) => errors.push(request.url()))
  await page.addInitScript(() => {
    window.cspViolations = []
    document.addEventListener('securitypolicyviolation', (event) => {
      window.cspViolations.push(event.effectiveDirective)
    })
  })
  await page.goto('http://127.0.0.1:' + server.address().port)
  assert.ok(await page.locator('main h1').isVisible())
  assert.equal(await page.evaluate(() => document.styleSheets.length), 1)
  assert.deepEqual(errors, [])
  assert.deepEqual(await page.evaluate(() => window.cspViolations), [])

  await page.evaluate(async () => {
    const inline = document.createElement('script')
    inline.textContent = 'document.body.dataset.inline = "executed"'
    document.body.append(inline)
    await fetch('/content.js').catch(() => {})
  })
  await page.waitForFunction(() => window.cspViolations.length >= 2)
  assert.deepEqual(await page.evaluate(() => window.cspViolations.sort()), [
    'connect-src',
    'script-src-elem',
  ])
  assert.equal(await page.locator('body').getAttribute('data-inline'), null)
  console.log('CSP de producción verificada en Chromium')
} finally {
  server.close()
  await browser.close()
}
