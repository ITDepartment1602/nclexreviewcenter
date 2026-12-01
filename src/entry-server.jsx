// Build-time only: used by scripts/prerender.mjs to turn <App /> into static HTML.
import { renderToStaticMarkup } from 'react-dom/server'
import App from './App.jsx'
import { buildHead } from './seo-head.js'

export function renderApp() {
  return renderToStaticMarkup(<App />)
}

export { buildHead }
