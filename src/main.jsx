import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, HashRouter } from 'react-router-dom'
import App from './App.jsx'
import './css/style.css'
import './css/responsive.css'
import './css/shop.css'

const Router = import.meta.env.MODE === 'pages' ? HashRouter : BrowserRouter
document.documentElement.classList.add('js')

createRoot(document.querySelector('#root')).render(
  <StrictMode>
    <Router>
      <App />
    </Router>
  </StrictMode>,
)