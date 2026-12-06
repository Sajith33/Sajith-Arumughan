import { useState } from 'react'
import { ArrowLeft, ArrowRight, BookOpen, Search } from 'lucide-react'
import { articles, base, readingTime, type Article } from './data/portfolio'
export function Knowledge({ article }: { article?: Article }) {
  const [query, setQuery] = useState(''),
    [category, setCategory] = useState('All categories')
  const filtered = articles.filter(
    (a) =>
      (category === 'All categories' || category === a.category) &&
      [
        a.title,
        a.summary,
        a.category,
        ...a.sections.flatMap((s) => [s.heading, ...s.paragraphs]),
      ]
        .join(' ')
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
  )
  return (
    <main id="main" className="knowledge wrap">
      <a
        className="text-link back-link"
        href={article ? base + 'knowledge/' : base}
      >
        <ArrowLeft size={15} />
        {article ? 'Knowledge hub' : 'Back to portfolio'}
      </a>
      <p className="kicker">
        <i />
        {article ? article.category : 'Professional writing'}
      </p>
      <h1>{article?.title || 'Knowledge hub'}</h1>
      {article ? (
        <article className="article-detail" data-widget>
          <p className="research-meta">
            <time dateTime={article.date}>{article.date}</time> ·{' '}
            {readingTime(article)} min read
          </p>
          <p className="article-summary">{article.summary}</p>
          {article.sections.map((s, i) => (
            <section key={i}>
              <h2>{s.heading}</h2>
              {s.paragraphs.map((p, j) => (
                <p key={j}>{p}</p>
              ))}
            </section>
          ))}
        </article>
      ) : (
        <>
          <p className="section-intro">
            Writing on food safety, analytical instrumentation, biotechnology
            and professional practice.
          </p>
          {articles.length > 0 ? (
            <>
              <div className="article-filters">
                <label data-widget>
                  <Search size={17} />
                  <input
                    type="search"
                    aria-label="Search articles"
                    placeholder="Search articles"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                  />
                </label>
                <select
                  data-widget
                  aria-label="Filter by category"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                >
                  {[
                    'All categories',
                    ...new Set(articles.map((a) => a.category)),
                  ].map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                </select>
              </div>
              <div className="article-list" aria-live="polite">
                {filtered.map((a) => (
                  <a
                    data-widget
                    key={a.slug}
                    href={base + 'knowledge/' + a.slug + '/'}
                  >
                    <small>
                      {a.category} · {readingTime(a)} min read
                    </small>
                    <h2>{a.title}</h2>
                    <p>{a.summary}</p>
                    <ArrowRight size={16} />
                  </a>
                ))}
                {!filtered.length && (
                  <p>
                    No articles match your search.{' '}
                    <button
                      className="text-link"
                      onClick={() => {
                        setQuery('')
                        setCategory('All categories')
                      }}
                    >
                      Clear filters
                    </button>
                  </p>
                )}
              </div>
            </>
          ) : (
            <div className="empty-hub" data-widget>
              <BookOpen size={28} />
              <h2>No articles published yet</h2>
              <a className="text-link" href={base + '#research'}>
                Explore research projects <ArrowRight size={15} />
              </a>
            </div>
          )}
        </>
      )}
    </main>
  )
}
