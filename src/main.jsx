import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { maybeMigrateFromLegacyOrigin } from './lib/migration.js'

function render() {
  createRoot(document.getElementById('root')).render(
    <StrictMode>
      <App />
    </StrictMode>,
  )
}

// On the new origin's first visit, pull saved data from the old origin before
// rendering so useProfiles picks it up on mount. A no-op everywhere else, and
// it always resolves — render happens regardless of the outcome.
maybeMigrateFromLegacyOrigin().then(render, render)
