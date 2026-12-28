# CV de Juan Gerardo Soriano Soto

CV bilingüe en HTML, CSS y JavaScript. La vista previa permite elegir entre español e inglés, tres diseños (Ruby Minimal, Soriano Classic y ATS) y dos versiones (compacta y extendida).

## Desarrollo con VS Code

Necesitas Docker Desktop en ejecución, VS Code y la extensión [Dev Containers](https://marketplace.visualstudio.com/items?itemName=ms-vscode-remote.remote-containers). El contenedor incluye Node.js 24 sobre Debian Bookworm. No hay paquetes de npm que instalar.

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

Para añadir un recurso, actualiza la lista de `scripts/build.mjs` y la vista previa de `.devcontainer/server.mjs`. Mantén los documentos internos fuera del historial de Git.

## Integración continua

Crea cada rama `feature/<nombre>` desde `develop` actualizado. Abre un pull request a `develop` y espera a que pase CI antes de fusionarlo. Para una publicación, abre un pull request de `develop` a `main` y usa **Create a merge commit**. Evita los pushes directos a ambas ramas. El CI los detecta después del push y no puede bloquearlos si no hay protección de ramas.

Para reproducir CI usa Node 24, `npm ci`, `npm run check`, `npx playwright install --only-shell chromium` y `npm test`. En Linux puede ser necesario instalar las bibliotecas del sistema con `npx playwright install-deps chromium` como administrador.

Las pruebas reconstruyen el paquete, validan el HTML y comprueban la estructura bilingüe y las vistas en Chromium.

## Publicación y recuperación

El job `deploy` de CI publica en [GitHub Pages](https://gerardosoriano-dev.github.io/cv/) tras fusionar un PR de `develop` en `main`. El job de validación comprueba el PR asociado al commit, ejecuta las pruebas y empaqueta únicamente `dist/`. El entorno `github-pages` admite solo la rama `main`. Comprueba la ejecución de Actions y la URL al terminar.

Para recuperar una versión, identifica el último commit estable de `main` en el historial de despliegues. Desde `develop` actualizado, crea una rama `feature/rollback-<version>`, restaura los archivos afectados con `git restore --source=<commit-estable> -- index.html style.css app.js content.js` y revisa el diff. Si el fallo afecta al proceso de publicación, corrige también el workflow o los scripts afectados. Ejecuta `npm run check` y `npm test`, confirma los cambios y sigue el flujo de PR hacia `develop` y después hacia `main`. Verifica el sitio tras el nuevo despliegue.
