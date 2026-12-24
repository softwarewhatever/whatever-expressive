import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { M3eProvider } from 'whatever-expressive-core'
import './index.css'
import App from './App.tsx'
import { Toaster } from '@/components/expressiveness/sonner'
import appIcons from './icon-data.app'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <M3eProvider
      primary="#6750A4"
      variant="expressive"
      persist="m3-theme"
      icons={appIcons}
    >
      <App />
      <Toaster />
    </M3eProvider>
  </StrictMode>,
)
