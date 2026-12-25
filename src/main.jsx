import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import '@fontsource-variable/inter/wght.css'
import '@fontsource-variable/manrope/wght.css'
import '@fontsource/sora/latin-700.css'
import './index.css'
import { App } from './App.jsx'

const root = document.getElementById('root')
const page = (
  <StrictMode>
    <App />
  </StrictMode>
)
// The built page already holds its HTML (scripts/prerender.js); the dev server's does not.
if (root.firstElementChild) hydrateRoot(root, page)
else createRoot(root).render(page)
