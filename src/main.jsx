import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './styles/global.css' // global styles yang berlaku di seluruh aplikasi

// Mount aplikasi React ke elemen dengan id `root` di index.html
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)
