// Post-build step: turns the React app into plain static HTML so the page
// paints instantly on slow devices and search engines read all content
// without running JavaScript. Also inlines the (small) CSS + JS and writes
// sitemap.xml with a fresh <lastmod>.
import { createServer } from 'vite'
import fs from 'node:fs'
import path from 'node:path'

const dist = path.resolve('dist')
const read = (p) => fs.readFileSync(p, 'utf8')

const server = await createServer({
  server: { middlewareMode: true },
  appType: 'custom',
  logLevel: 'error',
})

try {
  const { renderApp, buildHead } = await server.ssrLoadModule('/src/entry-server.jsx')
  let html = read(path.join(dist, 'index.html'))

  // Inline CSS (removes a render-blocking request)
  html = html.replace(/<link rel="stylesheet"[^>]*href="(\/assets\/[^"]+\.css)"[^>]*>/, (_, href) => {
    const file = path.join(dist, href)
    const css = read(file)
    fs.rmSync(file)
    return `<style>${css}</style>`
  })

  // Inline the tiny enhancement script (removes another request)
  html = html.replace(/<script type="module"[^>]*src="(\/assets\/[^"]+\.js)"[^>]*><\/script>/, (_, src) => {
    const file = path.join(dist, src)
    const js = read(file)
    fs.rmSync(file)
    return `<script type="module">${js}</script>`
  })

  // SEO <head> + pre-rendered body
  html = html
    .replace('<!--SEO_HEAD-->', buildHead())
    .replace(/\n\s*<title>[^<]*<\/title>(?=\s*<\/head>)/, '')
    .replace('<!--APP-->', renderApp())

  fs.writeFileSync(path.join(dist, 'index.html'), html)

  // Fresh sitemap
  const today = new Date().toISOString().slice(0, 10)
  const sitemap = read(path.resolve('public/sitemap.xml')).replace(
    '<loc>https://www.nclexreviewcenter.com/</loc>',
    `<loc>https://www.nclexreviewcenter.com/</loc>\n    <lastmod>${today}</lastmod>`,
  )
  fs.writeFileSync(path.join(dist, 'sitemap.xml'), sitemap)

  const kb = (n) => (n / 1024).toFixed(1) + ' KB'
  console.log(`prerender: index.html ${kb(Buffer.byteLength(html))} (CSS + JS inlined), sitemap lastmod ${today}`)
} finally {
  await server.close()
}
process.exit(0)
