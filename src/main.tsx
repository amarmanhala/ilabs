import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { lazy, Suspense } from 'react'

const preview = /^\/card\/?$/.test(location.pathname)
const App = preview ? lazy(() => import('./PaymentCard')) : lazy(() => import('./App'))
if (preview) document.title = 'Payment card'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Suspense fallback={null}>
      {preview ? <main className="card-preview" data-card-stage><App /></main> : <App />}
    </Suspense>
  </StrictMode>,
)
