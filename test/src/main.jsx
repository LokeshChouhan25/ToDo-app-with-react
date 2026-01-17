import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
// import App from './App.jsx'
// import {App} from './list.jsx'
import {App} from './useefect.jsx'
// import {App} from './api.jsx'
// import {App} from './upercase.jsx'
// import {App} from './quotapi.jsx'
//  import {App} from './task.jsx'
// import {App} from './agecalculat.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
