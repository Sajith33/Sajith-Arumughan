import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { readdirSync, readFileSync } from 'node:fs'
function publishedArticles() {
  const records = readdirSync('content/articles')
    .filter((f) => f.endsWith('.json'))
    .map((f) => JSON.parse(readFileSync('content/articles/' + f, 'utf8')))
    .filter(
      (a) =>
        a.status === 'published' &&
        a.date <= new Date().toISOString().slice(0, 10),
    )
  const slugs = new Set()
  for (const a of records) {
    if (
      !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(a.slug) ||
      slugs.has(a.slug) ||
      ![a.title, a.category, a.summary].every(
        (t) => typeof t === 'string' && t.trim(),
      ) ||
      !/^\d{4}-\d{2}-\d{2}$/.test(a.date) ||
      !Array.isArray(a.sections) ||
      !a.sections.length ||
      !a.sections.every(
        (s: { heading: string; paragraphs: string[] }) =>
          typeof s.heading === 'string' &&
          Array.isArray(s.paragraphs) &&
          s.paragraphs.length &&
          s.paragraphs.every((p) => typeof p === 'string'),
      )
    )
      throw new Error('Invalid published article: ' + a.slug)
    slugs.add(a.slug)
  }
  return records.sort((a, b) => b.date.localeCompare(a.date))
}
export default defineConfig({
  plugins: [react()],
  base: process.env.PORTFOLIO_BASE || '/Sajith-Arumughan/',
  define: { __PUBLIC_ARTICLES__: JSON.stringify(publishedArticles()) },
})
