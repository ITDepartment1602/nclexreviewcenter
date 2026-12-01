// DEV ONLY. In production the page is pre-rendered to static HTML at build time
// (see scripts/prerender.mjs) and only enhance.js is shipped.
import { createRoot } from 'react-dom/client'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(<App />)
