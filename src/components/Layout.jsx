import { Box } from '@mui/material'
import { Outlet } from 'react-router-dom'

import Navbar from './Navbar.jsx'
import Footer from './Footer.jsx'

/*
 * Layout.jsx — Estructura común a todas las páginas.
 * Renderiza el Navbar arriba, el contenido de cada ruta en el medio
 * (mediante <Outlet /> de React Router) y el Footer abajo.
 * El uso de flex + minHeight 100vh fija el footer al fondo aunque haya poco contenido.
 */
export default function Layout() {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Navbar />
      <Box component="main" sx={{ flexGrow: 1 }}>
        <Outlet />
      </Box>
      <Footer />
    </Box>
  )
}
