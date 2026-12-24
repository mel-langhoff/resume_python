import { readFileSync, writeFileSync, existsSync } from 'node:fs'
import { resolve } from 'node:path'
import { getMeta, pageSEO, siteOrigin } from '../src/data/seo.mjs'

const escapeHTML = value => String(value)
  .replaceAll('&', '&amp;').replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&#39;')

function makeHTML(base, pathname) {
  const seo = getMeta(pathname)
  const tags = seo.tags.map(([attr, key, value]) =>
    '<meta data-portfolio-seo ' + attr + '="' + escapeHTML(key) + '" content="' + escapeHTML(value) + '">'
  )
  if (seo.canonical) {
    tags.push('<link data-portfolio-seo rel="canonical" href="' + escapeHTML(seo.canonical) + '">')
  }
  if (seo.structuredData) {
    tags.push('<script data-portfolio-seo type="application/ld+json">' +
      JSON.stringify(seo.structuredData).replaceAll('<', '\\u003c') + '</script>')
  }

  const safeNav = Object.entries(pageSEO).map(([url, info]) =>
    '<li><a href="' + url + '">' + escapeHTML(info.label) + '</a></li>'
  ).join('')
  // Useful navigation for visitors whose browsers have JavaScript disabled.
  const noscript = '<noscript><style>#root{display:none}body{height:auto!important;overflow:auto!important;background:#172b46!important;color:#fff4d5!important}noscript{display:block;padding:28px;font:18px Georgia,serif}noscript a{color:#fff4d5}</style>' +
    '<h1>Mel Langhoff</h1><p>Enable JavaScript for the interactive vending machine.</p><nav aria-label="Portfolio pages"><ul>' + safeNav + '</ul></nav></noscript>'

  // The existing document remains the template; retain its favicon, scripts,
  // viewport, Cloudflare beacon, and Vite-generated asset references.
  const title = '<title>' + escapeHTML(seo.title) + '</title>'
  const head = base.replace(/<title\b[^>]*>[\s\S]*?<\/title>/i, () => title)
  if (!/<\/head>/i.test(head)) throw new Error('Missing closing head in built index.html')
  return head.replace(/<\/head>/i, () => '\n' + tags.join('\n') + '\n</head>')
    .replace(/<\/body>/i, () => '\n' + noscript + '\n</body>')
}

export default function portfolioSEO() {
  let outDir
  let wroteBundle = false
  let failedBuild = false
  return {
    name: 'mel-portfolio-static-seo',
    apply: 'build',
    configResolved(config) {
      outDir = resolve(config.root, config.build.outDir)
    },
    buildStart() {
      wroteBundle = false
      failedBuild = false
    },
    buildEnd(error) {
      failedBuild = Boolean(error)
    },
    writeBundle() {
      wroteBundle = true
    },
    closeBundle() {
      if (!wroteBundle || failedBuild) return
      const indexPath = resolve(outDir, 'index.html')
      // A failed Vite build will already have reported its error.
      if (!existsSync(indexPath)) return
      const base = readFileSync(indexPath, 'utf8')

      for (const pathname of Object.keys(pageSEO)) {
        const filename = pathname === '/' ? 'index.html' : pathname.slice(1) + '.html'
        writeFileSync(resolve(outDir, filename), makeHTML(base, pathname), 'utf8')
      }
      writeFileSync(resolve(outDir, '404.html'), makeHTML(base, '/404'), 'utf8')
      const sitemap = '<?xml version="1.0" encoding="UTF-8"?>\n' +
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
        Object.keys(pageSEO).map(path => '  <url><loc>' + escapeHTML(siteOrigin + path) + '</loc></url>').join('\n') +
        '\n</urlset>\n'
      writeFileSync(resolve(outDir, 'sitemap.xml'), sitemap)
      writeFileSync(resolve(outDir, 'robots.txt'), 'User-agent: *\nAllow: /\nSitemap: ' + siteOrigin + '/sitemap.xml\n')
      console.log('Portfolio SEO: ' + Object.keys(pageSEO).length + ' route HTML files, 404.html, sitemap.xml and robots.txt generated.')
    },
  }
}
