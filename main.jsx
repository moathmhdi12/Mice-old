import React from 'react'
import ReactDOM from 'react-dom/client'
import App from '@/App.jsx'
import '@/index.css'
import { initializePerformanceOptimizations } from '@/lib/performanceOptimizations'
import { initializeNetworkOptimizations } from '@/lib/networkOptimization'
import { setupBrowserCompatibility, addLegacyBrowserFallbacks } from '@/lib/browserCompatibility'

// Initialize all optimizations
setupBrowserCompatibility()
addLegacyBrowserFallbacks()
initializePerformanceOptimizations()
initializeNetworkOptimizations()

// Preconnect to critical external resources
const preconnect = document.createElement('link')
preconnect.rel = 'preconnect'
preconnect.href = 'https://images.unsplash.com'
document.head.appendChild(preconnect)

const preconnectGFonts = document.createElement('link')
preconnectGFonts.rel = 'preconnect'
preconnectGFonts.href = 'https://fonts.googleapis.com'
document.head.appendChild(preconnectGFonts)

const root = ReactDOM.createRoot(document.getElementById('root'))

root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)