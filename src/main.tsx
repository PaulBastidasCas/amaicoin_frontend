import '@fontsource-variable/atkinson-hyperlegible-next'
import '@fontsource-variable/pixelify-sans'
import './ui/base.css'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { App } from './app/App'
import { start } from './session/store'

void start()

const raiz = document.getElementById('root')
if (!raiz) throw new Error('A index.html le falta #root')
createRoot(raiz).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
