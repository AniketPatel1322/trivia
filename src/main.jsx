import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import ReactLenis from 'lenis/react'
import { BrowserRouter } from 'react-router-dom'

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <StrictMode>
      <ReactLenis root options={{ lerp : 0.1 , duration : 1.5 , smoothWheel : true }}>
        <App />
      </ReactLenis>
    </StrictMode>,
  </BrowserRouter>
)
