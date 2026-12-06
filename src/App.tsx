import { LiquidBackdrop } from './components/LiquidBackdrop'
import { Header, Footer } from './components/Chrome'
import { Portfolio } from './components/Portfolio'
import { GlassFilter } from './components/GlassFilter'
import { Optics } from './components/Optics'
import { Knowledge } from './Knowledge'
import { articles, base } from './data/portfolio'
export function App({ route }: { route: string }) {
  const path = route.replace(/(^\/|\/$)/g, ''),
    article = articles.find((a) => path === 'knowledge/' + a.slug)
  return (
    <>
      <LiquidBackdrop />
      <GlassFilter />
      <Header home={!path} />
      {!path ? (
        <Portfolio />
      ) : path === 'knowledge' || article ? (
        <Knowledge article={article} />
      ) : (
        <main id="main" className="knowledge wrap">
          <p className="kicker">
            <i />
            404
          </p>
          <div className="missing-page" data-widget>
            <h1>Page unavailable</h1>
            <a href={base} className="button primary">
              Back to portfolio
            </a>
          </div>
        </main>
      )}
      <Footer />
      <Optics />
    </>
  )
}
