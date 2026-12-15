import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
// Figtree is bundled with the site (P0-1): no request to Google Fonts.
import '@fontsource/figtree/400.css'
import '@fontsource/figtree/600.css'
import '@fontsource/figtree/700.css'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode><App /></React.StrictMode>,
)
