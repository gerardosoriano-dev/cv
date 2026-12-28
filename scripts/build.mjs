import { lstat, mkdir, readFile, rm, writeFile } from 'node:fs/promises'

const root = new URL('../', import.meta.url)
const output = new URL('dist/', root)
const files = ['index.html', 'style.css', 'content.js', 'app.js']

// Nunca recorrer el repositorio ni reutilizar archivos de una compilación anterior.
await rm(new URL('dist', root), { recursive: true, force: true })
const assets = new Map()
for (const name of files) {
  const source = new URL(name, root)
  const stat = await lstat(source)
  if (!stat.isFile() || stat.nlink !== 1 || !stat.size) {
    throw new Error(`Se requiere un archivo regular, sin enlaces y con contenido: ${name}`)
  }
  const text = await readFile(source, 'utf8')
  if (
    /PROFESSIONAL_PROFILE\.md|CONVERSACION_INTEGRA\.md|\/Users\/|\/__reload|@gmail\.com|-----BEGIN [\w ]*PRIVATE KEY-----/i.test(
      text
    )
  ) {
    throw new Error(`Posible contenido interno en ${name}. Revisa el archivo antes de publicar.`)
  }
  assets.set(name, text)
}

await mkdir(output)
for (const [name, text] of assets) {
  await writeFile(new URL(name, output), text, { flag: 'wx' })
}
