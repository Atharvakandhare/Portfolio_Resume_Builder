import React from 'react'

import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import { PortfolioProvider } from './context/PortfolioContext.jsx'
import ErrorBoundary from './components/ui/ErrorBoundary.jsx'
import { HelmetProvider } from 'react-helmet-async'

import { ThemeProvider } from './context/ThemeContext.jsx'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ErrorBoundary>
      <HelmetProvider>
        <ThemeProvider>
          <PortfolioProvider>
            <App />
          </PortfolioProvider>
        </ThemeProvider>
      </HelmetProvider>
    </ErrorBoundary>
  </React.StrictMode>,
)
