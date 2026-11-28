import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import './brand/mcuratorTheme.css'
import { brand } from './brand'
import App from './App.tsx'
import { ApiProvider } from './context/ApiProvider.tsx'

document.documentElement.dataset.brand = brand.id
if (brand.id === 'mcurator') {
  const meta = document.querySelector('meta[name="theme-color"]')
  if (meta) meta.setAttribute('content', '#3d6b5c')
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ApiProvider>
      <App />
    </ApiProvider>
  </StrictMode>,
)
