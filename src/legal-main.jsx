import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import LegalPage from './components/LegalPage.jsx'
import './index.css'
import './App.css'

const root = document.getElementById('root')
if (!root) throw new Error('Legal page root element was not found.')

createRoot(root).render(
  <StrictMode>
    <LegalPage page={root.dataset.legalPage} />
  </StrictMode>,
)
