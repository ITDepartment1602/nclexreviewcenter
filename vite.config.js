import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Dev only: render <App /> client-side so `npm run dev` still works.
// In production the page is pre-rendered to static HTML (scripts/prerender.mjs).
const devClientRender = () => ({
  name: 'dev-client-render',
  apply: 'serve',
  transformIndexHtml: (html) =>
    html.replace('</head>', '    <script type="module" src="/src/main.jsx"></script>\n  </head>'),
})

export default defineConfig({
  plugins: [react(), devClientRender()],
  build: {
    target: 'es2017', // runs on older Android / low-end browsers
    cssCodeSplit: false,
    modulePreload: { polyfill: false },
    reportCompressedSize: true,
  },
})
