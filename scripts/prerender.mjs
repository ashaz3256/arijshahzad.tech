// Runs after `vite build`. Writes real HTML into the built pages:
//   dist/index.html        loading screen, plus the Quick view for visitors without JavaScript
//   dist/quick/index.html  the Quick view, readable before any JavaScript runs
import { mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises'

const { quickHtml, loadingHtml, site } = await import('../dist-ssr/prerender.js')

const template = await readFile('dist/index.html', 'utf8')
const EMPTY = '<div id="root"></div>'
if (!template.includes(EMPTY)) throw new Error('index.html has no empty #root to fill')

const quick = quickHtml()

// Start downloading the 3D code straight away on "/", alongside the page
// shell, instead of waiting for the shell to run and ask for it.
const worldChunk = (await readdir('dist/assets')).find((f) => /^World-.*\.js$/.test(f))
const preload = worldChunk ? `<link rel="modulepreload" href="/assets/${worldChunk}" />\n  </head>` : '</head>'

// "/": JavaScript on shows the loading screen; JavaScript off shows the Quick view.
const home = template
  .replace(
    EMPTY,
    `<div id="root"><div class="js-only">${loadingHtml()}</div><div class="no-js-only">${quick}</div></div>`,
  )
  .replace('</head>', preload)

const quickPage = template
  .replace(EMPTY, `<div id="root">${quick}</div>`)
  .replace(/<title>.*?<\/title>/, `<title>${site.name}: Quick view</title>`)
  .replace('rel="canonical" href="https://arijshahzad.tech/"', 'rel="canonical" href="https://arijshahzad.tech/quick"')

await writeFile('dist/index.html', home)
await mkdir('dist/quick', { recursive: true })
await writeFile('dist/quick/index.html', quickPage)
await rm('dist-ssr', { recursive: true, force: true })
console.log(`prerendered / and /quick (${quick.length} characters of Quick view HTML)`)
