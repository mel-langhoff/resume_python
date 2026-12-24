// Run after npm run build. Only replace the generated deployment output.
import { fileURLToPath } from 'node:url'
import { resolve } from 'node:path'
import { existsSync, mkdirSync, rmSync, cpSync, writeFileSync, readFileSync } from 'node:fs'
import { pageSEO } from '../src/data/seo.mjs'

const frontend = fileURLToPath(new URL('../', import.meta.url))
const dist = resolve(frontend, 'dist')
const output = resolve(frontend, '../.vercel/output')
const required = ['index.html', '404.html', 'sitemap.xml', 'robots.txt', 'social-preview.jpg',
  ...Object.keys(pageSEO).filter(path => path !== '/').map(path => path.slice(1) + '.html')]

for (const name of required) {
  if (!existsSync(resolve(dist, name))) throw new Error('Build output missing ' + name + '. Run npm run build first.')
}
for (const p of Object.keys(pageSEO)) {
  const html = readFileSync(resolve(dist, p === '/' ? 'index.html' : p.slice(1) + '.html'), 'utf8')
  if (!html.includes('data-portfolio-seo')) throw new Error('SEO metadata missing: ' + p)
}

const routes = [
  { src: '^/bio/?$', status: 308, headers: { Location: '/about' } },
  { src: '^/index\\.html$', status: 308, headers: { Location: '/' } },
  ...Object.keys(pageSEO).filter(path => path !== '/').flatMap(path => [
    { src: '^' + path + '/$', status: 308, headers: { Location: path } },
    { src: '^' + path + '\\.html$', status: 308, headers: { Location: path } },
    { src: '^' + path + '$', dest: path + '.html' },
  ]),
  { src: '^/$', dest: '/index.html' },
  { handle: 'filesystem' },
  { src: '^/.*$', dest: '/404.html', status: 404 },
]

rmSync(output, { recursive: true, force: true })
mkdirSync(resolve(output, 'static'), { recursive: true })
cpSync(dist, resolve(output, 'static'), { recursive: true })
writeFileSync(resolve(output, 'config.json'), JSON.stringify({ version: 3, routes }, null, 2) + '\n')
console.log('Packaged Vercel output at repository root. Run vercel deploy --prebuilt --prod --archive=tgz there.')
