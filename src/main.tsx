import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import { BusGoProvider } from './context/BusGoContext'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BusGoProvider>
      <App />
    </BusGoProvider>
  </React.StrictMode>,
)
