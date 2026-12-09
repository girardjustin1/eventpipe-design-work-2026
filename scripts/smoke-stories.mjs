// Open every story and docs page of the built Storybook and fail if one is
// blank, throws, or renders under the wrong product's design system.
//
//   pnpm build-storybook && pnpm test:stories            every page
//   pnpm test:stories checkout                           only ids containing "checkout"
import http from 'node:http'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright'

const DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../storybook-static')
const PRODUCT = { 'presto-booking-': 'presto', 'eventpipe-admin-': 'admin' }
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.woff': 'font/woff', '.woff2': 'font/woff2', '.mp4': 'video/mp4' }

if (!fs.existsSync(`${DIR}/index.json`)) { console.error('No build found. Run "pnpm build-storybook" first.'); process.exit(2) }

const server = http.createServer((req, res) => {
  const file = path.join(DIR, decodeURIComponent(req.url.split('?')[0]))
  if (!file.startsWith(DIR) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) { res.writeHead(404); return res.end() }
  res.writeHead(200, { 'content-type': MIME[path.extname(file)] || 'application/octet-stream' })
  fs.createReadStream(file).pipe(res)
})
await new Promise((r) => server.listen(0, '127.0.0.1', r))
const base = `http://127.0.0.1:${server.address().port}`

const filter = process.argv[2] || ''
const entries = Object.values(JSON.parse(fs.readFileSync(`${DIR}/index.json`, 'utf8')).entries).filter((e) => e.id.includes(filter))
const browser = await chromium.launch()
const failures = []
let next = 0

async function worker() {
  const context = await browser.newContext({ viewport: { width: 1280, height: 800 }, reducedMotion: 'reduce' })
  while (next < entries.length) {
    const entry = entries[next++]
    const page = await context.newPage()
    const problems = []
    page.on('pageerror', (e) => problems.push(String(e).slice(0, 160)))
    try {
      // A story that teleports everything to <body> (a flyout, a dialog) leaves
      // its root empty but mounted, so a mounted Vue app counts as rendered.
      const docs = entry.type === 'docs'
      await page.goto(`${base}/iframe.html?id=${encodeURIComponent(entry.id)}&viewMode=${docs ? 'docs' : 'story'}`, { waitUntil: 'load', timeout: 30000 })
      await page.waitForFunction((sel) => ((el) => el && (el.childElementCount > 0 || el.hasAttribute('data-v-app')))(document.querySelector(sel)) && !document.body.classList.contains('sb-show-preparing-story') && !document.body.classList.contains('sb-show-preparing-docs'), docs ? '#storybook-docs' : '#storybook-root', { timeout: 15000 }).catch(() => problems.push('nothing rendered'))
      if (await page.evaluate(() => document.body.classList.contains('sb-show-errordisplay'))) problems.push('Storybook error screen')
      const want = Object.entries(PRODUCT).find(([prefix]) => entry.id.startsWith(prefix))?.[1]
      const got = await page.evaluate(() => document.documentElement.dataset.ds)
      if (want !== got) problems.push(`design system is "${got}", expected "${want}"`)
    } catch (e) { problems.push(String(e).slice(0, 160)) }
    await page.close()
    if (problems.length) failures.push({ id: entry.id, problems })
    if (next % 200 === 0) console.log(`${next} / ${entries.length}`)
  }
  await context.close()
}
await Promise.all(Array.from({ length: 6 }, worker))
await browser.close(); server.close()

for (const f of failures) console.log(`FAIL ${f.id}\n     ${f.problems.join('\n     ')}`)
console.log(`${entries.length - failures.length} of ${entries.length} pages passed`)
process.exit(failures.length ? 1 : 0)
