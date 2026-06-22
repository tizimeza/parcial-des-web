import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  IconButton,
  Badge,
  Container,
  Menu,
  MenuItem,
} from '@mui/material'
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart'
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown'

import logo from '../assets/logo.svg' // logo desde la carpeta assets
import { useCart } from '../hooks/useCart.js'
import { useUser } from '../hooks/useUser.js'
import { useCategories } from '../hooks/useCategories.js'

/*
 * Navbar.jsx — Barra de navegación superior (AppBar + Toolbar de Material UI).
 * Contiene:
 *  - Logo y nombre del e-commerce (link al Home).
 *  - Links a Home, Productos y Contacto.
 *  - Menú desplegable de Categorías (useCategories) que filtra los productos.
 *  - Si NO hay sesión: botones Login y Registro.
 *  - Si HAY sesión: saludo "Hola, {nombre}" (link al perfil) y botón Salir.
 *  - Ícono de carrito con Badge mostrando la cantidad (useCart).
 */
export default function Navbar() {
  const { cantidadTotal } = useCart()
  const { usuario, logout } = useUser()
  const { categories } = useCategories()
  const navigate = useNavigate()

  // useState: controla la apertura del menú de categorías
  const [anchorCat, setAnchorCat] = useState(null)

  function irACategoria(id) {
    setAnchorCat(null)
    navigate(`/productos?categoria=${id}`)
  }

  function cerrarSesion() {
    logout()
    navigate('/')
  }

  return (
    <AppBar position="sticky">
      <Container maxWidth="lg">
        <Toolbar disableGutters sx={{ gap: 1, flexWrap: 'wrap' }}>
          {/* Logo + nombre */}
          <Box
            component="img"
            src={logo}
            alt="Fake Store"
            sx={{ width: 32, height: 32, mr: 1 }}
          />
          <Typography
            variant="h6"
            component={Link}
            to="/"
            sx={{ fontWeight: 500, color: 'inherit' }}
          >
            Fake Store
          </Typography>

          {/* Espaciador: empuja el resto de los links a la derecha */}
          <Box sx={{ flexGrow: 1 }} />

          {/* Links principales */}
          <Button color="inherit" component={NavLink} to="/">
            Home
          </Button>
          <Button color="inherit" component={NavLink} to="/productos">
            Productos
          </Button>

          {/* Menú de categorías */}
          <Button
            color="inherit"
            endIcon={<KeyboardArrowDownIcon />}
            onClick={(e) => setAnchorCat(e.currentTarget)}
          >
            Categorías
          </Button>
          <Menu anchorEl={anchorCat} open={Boolean(anchorCat)} onClose={() => setAnchorCat(null)}>
            {categories.map((cat) => (
              <MenuItem key={cat.id} onClick={() => irACategoria(cat.id)}>
                {cat.name}
              </MenuItem>
            ))}
          </Menu>

          <Button color="inherit" component={NavLink} to="/contacto">
            Contacto
          </Button>

          {/* Sesión: según si el usuario está logueado o no */}
          {usuario ? (
            <>
              <Button color="inherit" component={Link} to="/perfil">
                Hola, {usuario.name}
              </Button>
              <Button color="inherit" onClick={cerrarSesion}>
                Salir
              </Button>
            </>
          ) : (
            <>
              <Button color="inherit" component={NavLink} to="/login">
                Login
              </Button>
              <Button color="inherit" component={NavLink} to="/registro">
                Registro
              </Button>
            </>
          )}

          {/* Carrito con badge de cantidad */}
          <IconButton color="inherit" component={Link} to="/carrito" aria-label="carrito">
            <Badge badgeContent={cantidadTotal} color="error">
              <ShoppingCartIcon />
            </Badge>
          </IconButton>
        </Toolbar>
      </Container>
    </AppBar>
  )
}
