import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { ThemeProvider, CssBaseline } from '@mui/material'

import App from './App.jsx'
import theme from './theme.js'
import { UserProvider } from './contexts/UserContext.jsx'
import { CartProvider } from './contexts/CartContext.jsx'
import './index.css'

/*
 * main.jsx — Punto de entrada de la aplicación.
 * Aquí "envolvemos" toda la app con los Providers necesarios:
 *  - BrowserRouter: habilita React Router (navegación por URL).
 *  - ThemeProvider + CssBaseline: aplican el tema y un reset de estilos de MUI.
 *  - UserProvider y CartProvider: nuestros Context (usuario y carrito) globales.
 * El orden importa: cualquier componente dentro tendrá acceso a estos contextos.
 */
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <UserProvider>
          <CartProvider>
            <App />
          </CartProvider>
        </UserProvider>
      </ThemeProvider>
    </BrowserRouter>
  </React.StrictMode>,
)
