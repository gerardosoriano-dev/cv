# CV de Juan Gerardo Soriano Soto

[Ver el CV en gerardosoriano.dev](https://gerardosoriano.dev/) · [Operación y recuperación](#operación-y-recuperación)

**develop** [![CI de develop](https://github.com/gerardosoriano-dev/cv/actions/workflows/ci.yml/badge.svg?branch=develop&event=push)](https://github.com/gerardosoriano-dev/cv/actions/workflows/ci.yml?query=branch%3Adevelop)
**main** [![CI y despliegue de main](https://github.com/gerardosoriano-dev/cv/actions/workflows/ci.yml/badge.svg?branch=main&event=push)](https://github.com/gerardosoriano-dev/cv/actions/workflows/ci.yml?query=branch%3Amain)

CV bilingüe en HTML, CSS y JavaScript. La vista previa permite elegir entre español e inglés, tres diseños (Ruby Minimal, Soriano Classic y ATS) y dos versiones (compacta y extendida).

## Desarrollo con VS Code

Necesitas Docker Desktop en ejecución, VS Code y la extensión [Dev Containers](https://marketplace.visualstudio.com/items?itemName=ms-vscode-remote.remote-containers). El contenedor incluye Node.js 24 sobre Debian Bookworm. El contenedor instala las dependencias de desarrollo automáticamente.

Si ya tienes el repositorio, abre su carpeta raíz en VS Code. Para crear un clon nuevo con acceso SSH al repositorio, ejecuta

```sh
git clone git@github.com:gerardosoriano-dev/cv.git
code cv
```

1. Abre la paleta de comandos con `⌘ + Shift + P` en macOS.
2. Ejecuta **Dev Containers: Reopen in Container**. La primera vez, Docker descargará la imagen.
3. Cuando termine el arranque, abre [la vista previa local](http://127.0.0.1:5500).
4. Guarda los cambios en HTML, CSS o JavaScript. La vista previa se recarga automáticamente y conserva el idioma, el diseño, la extensión y la posición vertical. Una recarga manual vuelve a los valores iniciales.

VS Code monta el clon local en `/workspaces/cv`. Los cambios se conservan en tu Mac al cerrar el contenedor. El servidor se inicia automáticamente y publica el puerto 5500 solo en la interfaz local de tu Mac.

## Dónde hacer cambios

| Archivo                           | Responsabilidad                                                                      |
| --------------------------------- | ------------------------------------------------------------------------------------ |
| `content.js`                      | Datos compartidos y textos en español e inglés. Mantén ambas versiones equivalentes. |
| `index.html`                      | Estructura de la página y controles de la vista previa.                              |
| `app.js`                          | Generación del CV, selección de idioma, extensión y diseño.                          |
| `style.css`                       | Temas, adaptación a pantallas pequeñas y estilos de impresión.                       |
| `.devcontainer/devcontainer.json` | Imagen, usuario, puerto y comando de arranque.                                       |
| `.devcontainer/server.mjs`        | Servidor HTTP de desarrollo y lista de archivos permitidos.                          |

Si agregas un recurso al sitio, registra su ruta y tipo MIME en el mapa `files` de `server.mjs`. El servidor vigila los archivos de ese mapa y avisa al navegador mediante Server-Sent Events en `/__reload`. El script de recarga se inserta solo en el HTML servido durante el desarrollo. Node reinicia el servidor cuando editas ese módulo. Si modificas `devcontainer.json`, ejecuta **Dev Containers: Rebuild Container** desde la paleta.

La política CSP de `index.html` permite cargar JavaScript y CSS del mismo origen y bloquea las conexiones de scripts. La vista previa autoriza el script de recarga por su hash y permite las conexiones del mismo origen para EventSource.

## Revisión y exportación a PDF

1. Comprueba ambos idiomas en escritorio y móvil. Revisa que los textos largos y los enlaces se vean completos.
2. Elige el diseño, el idioma y la extensión. Pulsa **Imprimir / PDF** y revisa los saltos de página y los márgenes.
3. Guarda el PDF en `exports/` dentro del clon. Crea la carpeta si aún no existe.
4. Copia el texto del PDF a un editor y verifica el orden de las secciones, las fechas y los datos de contacto.

## Archivos privados

Git ignora `CONVERSACION_INTEGRA.md`, `PROFESSIONAL_PROFILE.md`, `applications/` y `exports/` en la raíz del proyecto. Se conservan localmente y no aparecen en un clon nuevo.

El servidor controla el acceso por HTTP de forma independiente de `.gitignore`. Todo el contenido de `content.js` llega al navegador, incluso los textos que la vista seleccionada oculta. Mantén las notas privadas fuera de ese archivo.

## Si la vista previa no abre

- Si el contenedor no arranca, revisa **Dev Containers: Show Container Log** en VS Code. Comprueba que Docker Desktop esté activo y que el puerto 5500 esté libre antes de iniciar el contenedor.
- Si el contenedor ya está activo, ejecuta `tail -n 50 /tmp/cv-server.log` en la terminal integrada para consultar errores del servidor.

## Formato y calidad de código

Al crear el contenedor, `npm ci` instala las versiones de desarrollo fijadas en `package-lock.json`. Ejecuta ese comando en la terminal del contenedor si cambian las dependencias. Para incorporar extensiones nuevas en un contenedor anterior, usa **Dev Containers: Rebuild Container**.

Prettier formatea al guardar. ESLint revisa JavaScript y Stylelint revisa CSS. Desde la raíz del proyecto puedes ejecutar los siguientes comandos.

| Comando                | Resultado                                                |
| ---------------------- | -------------------------------------------------------- |
| `npm run check`        | Comprueba el código y el formato sin modificar archivos. |
| `npm run lint`         | Ejecuta ESLint y Stylelint.                              |
| `npm run format:check` | Detecta diferencias de formato.                          |
| `npm run format`       | Aplica Prettier a los archivos del proyecto.             |

## Paquete de publicación

Ejecuta `npm run build` en el contenedor. El comando elimina y vuelve a crear `dist/`, que se reserva para archivos generados. Solo copia `index.html`, `style.css`, `content.js` y `app.js`. No requiere instalar dependencias adicionales.

Publica únicamente el contenido de `dist/` después de una compilación exitosa. Todo el contenido de `content.js` será accesible, incluso los textos que no aparezcan en la vista inicial. El filtro detecta algunos indicios de información interna. Revisa también los cambios en los cuatro archivos antes de publicarlos.

Para añadir un recurso, actualiza la lista de `scripts/build.mjs`, las comprobaciones de `scripts/test.mjs` y la vista previa de `.devcontainer/server.mjs`. Mantén los documentos internos fuera del historial de Git.

## Integración continua

Crea cada rama `feature/<nombre>` desde `develop` actualizado. Abre un pull request a `develop` y espera a que pase CI antes de fusionarlo. Para una publicación, abre un pull request de `develop` a `main` y usa **Create a merge commit**. Ambas ramas exigen un PR y la comprobación `validate`, incluso para administradores. La comprobación `validate-push` se ejecuta después del push. Usa el correo noreply de GitHub para commits y merges. Revisa `git diff --cached` antes de confirmar cambios. El CI analiza archivos ya subidos al repositorio público.

Para reproducir CI usa Node 24, `npm ci`, `npm run check`, `npx playwright install --only-shell chromium` y `npm test`. En Linux puede ser necesario instalar las bibliotecas del sistema con `npx playwright install-deps chromium` como administrador.

Las pruebas reconstruyen el paquete, validan el HTML y comprueban la estructura bilingüe y las vistas en Chromium.

## Operación y recuperación

### Cómo llega una versión a producción

El [workflow de CI](.github/workflows/ci.yml) valida los PR en la ruta `feature/* → develop → main`. Cada push a `main` debe corresponder a un PR fusionado desde `develop` en este repositorio. Tras verificarlo, Actions reconstruye y prueba el CV en 24 combinaciones de idioma, diseño, extensión y ancho. Empaqueta solo `dist/`. El trabajo `deploy` usa ese artefacto y el entorno `github-pages`, restringido a `main`, con permisos de escritura en Pages y de emisión de identidad OIDC.

Consulta [Actions](https://github.com/gerardosoriano-dev/cv/actions/workflows/ci.yml) y compara el commit con el último despliegue correcto. Los indicadores de arriba resumen ejecuciones de la rama. Para comprobar disponibilidad en este momento, ejecuta las pruebas siguientes.

### Dominio, correo y HTTPS

En [Settings → Pages](https://github.com/gerardosoriano-dev/cv/settings/pages), conserva GitHub Actions como origen, `gerardosoriano.dev` como dominio y **Enforce HTTPS** activo. El dominio se configura en Pages, sin archivo CNAME en el artefacto. Namecheap BasicDNS administra la zona. Antes de editarla, guarda una copia fuera de Git.

| Tipo  | Host | Destino                                                                            |
| ----- | ---- | ---------------------------------------------------------------------------------- |
| A     | @    | 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153                 |
| AAAA  | @    | 2606:50c0:8000::153, 2606:50c0:8001::153, 2606:50c0:8002::153, 2606:50c0:8003::153 |
| CNAME | www  | gerardosoriano-dev.github.io.                                                      |

Cada dirección usa un registro independiente con TTL automático. Conserva el TXT de verificación de Pages, ambos MX de Private Email y los TXT de SPF y DKIM. Si GitHub detecta problemas, contrasta la zona con la [guía de dominios de Pages](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site) antes de cambiar registros.

```sh
dig +short gerardosoriano.dev A
dig +short gerardosoriano.dev AAAA
dig +short www.gerardosoriano.dev CNAME
dig +short gerardosoriano.dev MX
gh api repos/gerardosoriano-dev/cv/pages --jq '[.cname,.https_enforced,.https_certificate.state,.https_certificate.expires_at]'
```

Revisa mensualmente el vencimiento del certificado administrado por Pages y los avisos del registrador. Comprueba la renovación automática del dominio, el método de pago y el contacto de recuperación al menos 30 días antes del vencimiento.

### Disponibilidad y diagnóstico

Después de publicar, Actions descarga los cuatro archivos y busca el nombre en el HTML. Para comprobar también las redirecciones, ejecuta en Bash o Zsh

```sh
for url in http://gerardosoriano.dev https://gerardosoriano.dev http://www.gerardosoriano.dev https://www.gerardosoriano.dev; do
  curl -fsSL --max-time 20 -o /dev/null -w '%{http_code} %{url_effective}\n' "$url"
done
```

Las cuatro solicitudes deben terminar en `200 https://gerardosoriano.dev/`. Abre el sitio y cambia de idioma para confirmar que el JavaScript funciona. Si falla el certificado, revisa los DNS y el estado en Pages. Si el HTML responde pero el CV está vacío, revisa la consola y las solicitudes de `content.js` y `app.js`.

Entre despliegues no hay vigilancia continua. Para detectar caídas independientes de un cambio, se recomienda una sonda HTTPS externa cada cinco minutos que compruebe el título y el vencimiento del certificado y avise tras dos fallos consecutivos. Una tarea programada de Actions dependería del mismo proveedor que aloja el sitio.

### Recuperar una versión

1. Identifica en Actions el último commit de producción que funcionó. Si falló la carga del artefacto, comprueba primero qué versión sigue disponible. Para un fallo transitorio, reintenta únicamente la ejecución de la versión vigente.
2. Desde `develop` actualizado, crea `feature/rollback-<version>`. Sustituye `<commit-estable>` en `git restore --source=<commit-estable> -- index.html style.css app.js content.js`. Ajusta la lista a los archivos afectados y revisa `git diff`. Si el fallo está en el workflow o el empaquetado, corrige esos archivos.
3. Ejecuta `npm run check` y `npm test`. Revisa los cambios pendientes en `develop` que también llegarían a producción. Confirma la corrección y sigue la ruta de PR hacia `develop` y después hacia `main`.
4. Comprueba el despliegue, las cuatro URL y ambos idiomas. Registra el commit recuperado y el resultado. Conserva las protecciones de rama durante todo el proceso.
