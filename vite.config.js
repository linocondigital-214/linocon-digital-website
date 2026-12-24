import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'
import { readFile } from 'node:fs/promises'
import { marked } from 'marked'

function parseFrontmatter(raw) {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/)
  if (!match) return { data: {}, body: raw }
  const data = {}
  for (const line of match[1].split(/\r?\n/)) {
    const i = line.indexOf(':')
    if (i === -1) continue
    const key = line.slice(0, i).trim()
    const value = line.slice(i + 1).trim().replace(/^["']|["']$/g, '')
    if (key) data[key] = value
  }
  return { data, body: match[2] }
}

// Articles are split in two so a visitor only downloads what a page needs:
// `article.md?meta` is the title, date, description and reading time (small,
// used by lists and links), and `article.md?html` is the full text, turned into
// HTML here at build time and loaded only on that article's own page.
function articleFiles() {
  return {
    name: 'article-files',
    async load(id) {
      const [file, query] = id.split('?')
      if (!file.endsWith('.md') || (query !== 'meta' && query !== 'html')) return null
      this.addWatchFile(file)
      const { data, body } = parseFrontmatter(await readFile(file, 'utf8'))
      if (query === 'meta') {
        const words = body.split(/\s+/).filter(Boolean).length
        return `export default ${JSON.stringify({ ...data, minutes: Math.max(1, Math.round(words / 220)) })}`
      }
      // Wide tables scroll sideways on phones; tabindex lets keyboard users scroll them too.
      const html = marked.parse(body).replaceAll('<table>', '<table tabindex="0">')
      return `export default ${JSON.stringify(html)}`
    },
  }
}

// On Vercel the files in /api run as serverless functions. This plugin runs
// the same files during `npm run dev`, saving to memory instead of Redis, so
// the client progress and finance pages work locally (passwords: "preview").
function localApi() {
  return {
    name: 'local-api',
    apply: 'serve',
    configureServer(server) {
      process.env.LCD_MEMORY_STORE ??= '1'
      process.env.FINANCE_PASSWORD ??= 'preview'
      server.middlewares.use(async (req, res, next) => {
        const url = new URL(req.url, 'http://localhost')
        const match = url.pathname.match(/^\/api\/(clients|client|finance|admin|portal)$/)
        if (!match) return next()

        let raw = ''
        for await (const chunk of req) raw += chunk
        req.body = raw ? JSON.parse(raw) : undefined
        req.query = Object.fromEntries(url.searchParams)
        res.status = (code) => {
          res.statusCode = code
          return res
        }
        res.json = (body) => {
          res.setHeader('Content-Type', 'application/json')
          res.end(JSON.stringify(body))
        }
        res.send = (body) => res.end(body)
        const { default: handler } = await server.ssrLoadModule(`/api/${match[1]}.js`)
        await handler(req, res)
      })
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [articleFiles(), react(), tailwindcss(), localApi()],
})
