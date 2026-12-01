import React from 'react'
import ReactDOM from 'react-dom/client'
import { ThemeProvider } from './useTheme.jsx'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import Privacy from './components/Privacy.jsx'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ThemeProvider>
      <Header base="./" />
      <main id="contenido" tabIndex={-1}>
        <Privacy />
      </main>
      <Footer base="./" />
    </ThemeProvider>
  </React.StrictMode>
)
