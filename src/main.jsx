import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
//import './components/chefClaude/index.css'
//import App from './components/chefClaude/App'
//import App from './components/ui-project/App'
//import LifeCycleMethods from '../React_topics/LifeCycleMethods'
import App from './components/Gallery/App'

createRoot(document.getElementById('root')).render(
  <StrictMode>
   <App />
  </StrictMode>
  
)
// <Pads1 darkMode={true} /> --->for Pads proj