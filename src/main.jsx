import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { consumeMigrationHash } from './lib/migration.js'

// If we arrived from the old site's "we've moved" link, import the saved data
// it handed over in the URL fragment before rendering, so useProfiles picks it
// up on mount. Synchronous no-op when there's no payload.
consumeMigrationHash()

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
