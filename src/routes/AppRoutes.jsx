import { Routes, Route } from 'react-router-dom'

import Layout from '../components/Layout.jsx'
import Home from '../pages/Home.jsx'
import Products from '../pages/Products.jsx'
import ProductDetail from '../pages/ProductDetail.jsx'
import Login from '../pages/Login.jsx'
import Register from '../pages/Register.jsx'
import Cart from '../pages/Cart.jsx'
import Profile from '../pages/Profile.jsx'
import Contact from '../pages/Contact.jsx'
import NotFound from '../pages/NotFound.jsx'

/*
 * AppRoutes.jsx — Definición central de TODAS las rutas (React Router v6).
 * La ruta padre usa <Layout /> (Navbar + Footer) y las páginas se renderizan
 * dentro de su <Outlet />. Así el header y footer son comunes a todas las vistas.
 *
 * Incluye:
 *  - Rutas normales (/, /productos, /carrito, etc.).
 *  - Ruta con parámetro dinámico (/producto/:id).
 *  - Ruta comodín (path="*") para la página 404.
 */
export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="productos" element={<Products />} />
        <Route path="producto/:id" element={<ProductDetail />} />
        <Route path="login" element={<Login />} />
        <Route path="registro" element={<Register />} />
        <Route path="carrito" element={<Cart />} />
        <Route path="perfil" element={<Profile />} />
        <Route path="contacto" element={<Contact />} />
        {/* Ruta 404: cualquier path no reconocido */}
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
