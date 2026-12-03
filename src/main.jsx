import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { LazyMotion, domAnimation } from 'framer-motion'
import './index.css'
import App, { preloadPage } from './App.jsx'
import { startLeadTracking } from './lib/analytics'

startLeadTracking()

// On a ready-made page the visitor is already reading the content (the
// loading logo is hidden, see scripts/prerender.mjs). Load that page's file
// first so the site takes over without the page blinking empty.
const rootEl = document.getElementById('root')
const splash = document.getElementById('splash')
const showingPage = splash && splash.style.display === 'none'
const ready = showingPage ? preloadPage(window.location.pathname).catch(() => {}) : Promise.resolve()

ready.then(() => createRoot(rootEl).render(
  <StrictMode>
    {/* LazyMotion + the `m` component (instead of `motion`) ships only the
        animation features this site uses, keeping framer-motion's weight
        out of the first download. `strict` errors if a full `motion`
        component sneaks back in. */}
    <LazyMotion features={domAnimation} strict>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </LazyMotion>
  </StrictMode>,
))
