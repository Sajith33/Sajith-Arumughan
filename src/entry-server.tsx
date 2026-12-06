import { renderToString } from 'react-dom/server'
import { App } from './App'
export { articles, base } from './data/portfolio'
export const render = (route: string) => renderToString(<App route={route} />)
