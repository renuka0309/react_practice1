import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
//import './components/chefClaude/index.css'
//import App from './components/chefClaude/App'
import Pads1 from './components/useState/Pads1'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Pads1 />
  </StrictMode>
  
)
