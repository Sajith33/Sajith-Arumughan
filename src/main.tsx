import { createRoot, hydrateRoot } from 'react-dom/client'
import '@fontsource/instrument-serif/latin-400-italic.css'
import './style.css'
import { App } from './App'
import { base } from './data/portfolio'
const root = document.getElementById('root')!
const path = location.pathname.startsWith(base)
  ? location.pathname.slice(base.length)
  : location.pathname
const app = <App route={path.replace(/index\.html$/, '')} />
if (root.dataset.rendered === 'true') hydrateRoot(root, app)
else createRoot(root).render(app)
