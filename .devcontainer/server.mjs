import { readFile } from 'node:fs/promises'
import { createServer } from 'node:http'

// Mantener los documentos privados del repositorio fuera de la vista previa.
const files = new Map([
  ['/index.html', 'text/html'],
  ['/style.css', 'text/css'],
  ['/app.js', 'text/javascript'],
  ['/content.js', 'text/javascript']
])

createServer(async (request, response) => {
  const path = request.url.split('?')[0]
  const file = path === '/' ? '/index.html' : path
  const type = files.get(file)
  if (!type) return response.writeHead(404).end()

  try {
    const body = await readFile(new URL('..' + file, import.meta.url))
    response.writeHead(200, {
      'Content-Type': type + '; charset=utf-8',
      'Cache-Control': 'no-store'
    })
    response.end(body)
  } catch (error) {
    console.error(error)
    response.writeHead(500).end()
  }
}).listen(5500, '0.0.0.0')
