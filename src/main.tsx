import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import 'bootstrap/dist/css/bootstrap.min.css'
import './index.css'
import App from './App.tsx'

const base = import.meta.env.BASE_URL

// A deep link that GitHub Pages could not serve lands on 404.html first, which
// stores the requested path here. Put it back before the router reads it.
const stored = sessionStorage.getItem('spa-path')
if (stored && stored.startsWith(base)) {
  sessionStorage.removeItem('spa-path')
  window.history.replaceState(null, '', stored)
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
