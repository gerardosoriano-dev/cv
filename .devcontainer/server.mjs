import { createHash } from 'node:crypto'
import { watchFile } from 'node:fs'
import { readFile } from 'node:fs/promises'
import { createServer } from 'node:http'

// Mantener los documentos privados del repositorio fuera de la vista previa.
const files = new Map([
  ['/index.html', 'text/html'],
  ['/style.css', 'text/css'],
  ['/app.js', 'text/javascript'],
  ['/content.js', 'text/javascript'],
])

// El sondeo también detecta guardados por reemplazo en el volumen de Docker.
const clients = new Set()
let timer
for (const file of files.keys()) {
  watchFile(new URL('..' + file, import.meta.url), { interval: 300 }, () => {
    clearTimeout(timer)
    timer = setTimeout(() => {
      for (const client of clients) client.write('data: reload\n\n')
    }, 150)
  })
}

const liveReload = `
  const key = 'cv:preview'
  const saved = sessionStorage.getItem(key)
  if (saved) {
    sessionStorage.removeItem(key)
    const { theme, length, lang, y } = JSON.parse(saved)
    document.querySelector('button[data-design="' + theme + '"]')?.click()
    document.querySelector('button[data-length="' + length + '"]')?.click()
    if (document.documentElement.lang !== lang) document.querySelector('#language')?.click()
    window.scrollTo(0, y)
  }

  const events = new EventSource('/__reload')
  events.onmessage = () => {
    events.close()
    const { theme, length } = document.body.dataset
    sessionStorage.setItem(key, JSON.stringify({
      theme, length, lang: document.documentElement.lang, y: window.scrollY
    }))
    location.reload()
  }
`
const reloadHash = createHash('sha256').update(liveReload).digest('base64')

createServer(async (request, response) => {
  const path = request.url.split('?')[0]
  if (path === '/__reload') {
    response.writeHead(200, {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-store',
    })
    response.write('retry: 1000\n\n')
    clients.add(response)
    response.on('close', () => clients.delete(response))
    return
  }

  const file = path === '/' ? '/index.html' : path
  const type = files.get(file)
  if (!type) return response.writeHead(404).end()

  try {
    const body = await readFile(new URL('..' + file, import.meta.url))
    response.writeHead(200, {
      'Content-Type': type + '; charset=utf-8',
      'Cache-Control': 'no-store',
    })
    response.end(
      file === '/index.html'
        ? body
            .toString()
            // Solo la vista previa permite este script exacto y EventSource del mismo origen.
            .replace("script-src 'self';", `script-src 'self' 'sha256-${reloadHash}';`)
            .replace("connect-src 'none';", "connect-src 'self';")
            .replace('</body>', `<script type="module">${liveReload}</script></body>`)
        : body
    )
  } catch (error) {
    console.error(error)
    response.writeHead(500).end()
  }
}).listen(Number(process.env.CV_PREVIEW_PORT ?? 5500), '0.0.0.0')
