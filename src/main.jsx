import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
//import './components/chefClaude/index.css'
//import App from './components/chefClaude/App'
import ComponentApp from '../React_topics/ComponentApp'

createRoot(document.getElementById('root')).render(
  <StrictMode>
   <ComponentApp />
  </StrictMode>
  
)
// <Pads1 darkMode={true} /> --->for Pads proj