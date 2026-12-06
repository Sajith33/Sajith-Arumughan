import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { articles, base, render } from '../.prerender/entry-server.js'
const site = 'https://sajith33.github.io' + base
const template = await readFile('dist/index.html', 'utf8')
const esc = (s) =>
  s
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
const pages = [
  { path: '', title: null, description: null },
  {
    path: 'knowledge/',
    title: 'Knowledge hub — Sajith Arumughan',
    description:
      'Articles on food safety, quality management, biotechnology and analytical instrumentation.',
  },
  ...articles.map((a) => ({
    path: 'knowledge/' + a.slug + '/',
    title: a.title + ' — Sajith Arumughan',
    description: a.summary,
  })),
]
async function page(path, title, description, filename) {
  let html = template
    .replace('<div id="root">', '<div id="root" data-rendered="true">')
    .replace(/<!--app-->[\s\S]*?<!--\/app-->/, () => render(path))
  if (title)
    html = html
      .replace(/<title>.*?<\/title>/, () => '<title>' + esc(title) + '</title>')
      .replace(
        /(<meta property="og:title" content=")[^"]*/,
        (_, pre) => pre + esc(title),
      )
  if (description)
    html = html.replace(
      /(<meta (?:name="description"|property="og:description") content=")[^"]*/g,
      (_, pre) => pre + esc(description),
    )
  html = html.replace(
    /(<link rel="canonical" href="|<meta property="og:url" content=")[^"]*/g,
    (_, pre) => pre + site + path,
  )
  if (path.startsWith('knowledge/') && path !== 'knowledge/')
    html = html.replace(
      'property="og:type" content="website"',
      'property="og:type" content="article"',
    )
  if (filename === '404.html')
    html = html.replace(
      '</head>',
      '<meta name="robots" content="noindex" /></head>',
    )
  await mkdir('dist/' + (filename ? '' : path), { recursive: true })
  await writeFile('dist/' + (filename || path + 'index.html'), html)
}
for (const p of pages) await page(p.path, p.title, p.description)
await page(
  '404/',
  'Page unavailable — Sajith Arumughan',
  'Return to the portfolio of Sajith Arumughan.',
  '404.html',
)
await writeFile(
  'dist/sitemap.xml',
  '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    pages
      .map((p) => '  <url><loc>' + site + p.path + '</loc></url>')
      .join('\n') +
    '\n</urlset>\n',
)
await writeFile(
  'dist/robots.txt',
  'User-agent: *\nAllow: /\nSitemap: ' + site + 'sitemap.xml\n',
)
await writeFile('dist/.nojekyll', '')
