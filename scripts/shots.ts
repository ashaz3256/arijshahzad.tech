// Photographs each clickable object in the house and saves it as
// public/objects/<entry id>.png, for the Quick view. Run with `npm run shots`
// after changing a model. Needs Google Chrome.
//
// It serves tools/shot.html, opens it once per object in a hidden Chrome, and
// the page sends its picture back here to be saved.
import { spawn } from 'node:child_process'
import { mkdirSync, writeFileSync } from 'node:fs'
import { createServer } from 'vite'
import { FURNITURE } from '../src/world/layout.ts'

const PORT = 5199
const SIZE = 600
const waiting = new Map<string, () => void>()

const server = await createServer({
  logLevel: 'error',
  server: { port: PORT, host: '127.0.0.1', strictPort: true },
  plugins: [
    {
      name: 'save-shot',
      configureServer(s) {
        s.middlewares.use('/__shot', (req, res) => {
          const name = new URL(req.url ?? '', 'http://x').searchParams.get('name') ?? ''
          const parts: Buffer[] = []
          req.on('data', (d: Buffer) => parts.push(d))
          req.on('end', () => {
            if (/^[a-z0-9-]+$/.test(name)) {
              writeFileSync(`public/objects/${name}.png`, Buffer.concat(parts))
              waiting.get(name)?.()
            }
            res.end('ok')
          })
        })
      },
    },
  ],
})
await server.listen()
mkdirSync('public/objects', { recursive: true })

let failed = 0
for (const f of FURNITURE) {
  if (!f.entry) continue
  const chrome = spawn(
    'google-chrome',
    [
      '--headless=new',
      '--enable-unsafe-swiftshader',
      '--ignore-gpu-blocklist',
      '--hide-scrollbars',
      `--window-size=${SIZE},${SIZE}`,
      `http://127.0.0.1:${PORT}/tools/shot.html?id=${f.id}&save=${f.entry}`,
    ],
    { stdio: 'ignore' },
  )
  const ok = await new Promise<boolean>((done) => {
    waiting.set(f.entry!, () => done(true))
    setTimeout(() => done(false), 30000)
  })
  chrome.kill()
  if (!ok) failed += 1
  console.log(`${ok ? 'saved  ' : 'FAILED '} public/objects/${f.entry}.png`)
}
await server.close()
process.exit(failed ? 1 : 0)
