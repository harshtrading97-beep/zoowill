import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/index.css'
import { CurrencyProvider } from './components/layout/CurrencySelector.jsx'
import SiteIntro from './components/layout/SiteIntro.jsx'
import LanguageProvider from './locales/LanguageProvider.jsx'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <LanguageProvider><CurrencyProvider><App /></CurrencyProvider></LanguageProvider>
    <SiteIntro />
  </StrictMode>,
)
