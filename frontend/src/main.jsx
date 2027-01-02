import React from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter } from 'react-router-dom'
import App from './App.jsx'
import { loadProducts } from './data/store'
import { StoreProvider } from './context/Store.jsx'
import './index.css'

loadProducts().then(() => createRoot(document.getElementById('root')).render(
  <HashRouter><StoreProvider><App /></StoreProvider></HashRouter>
))