import { Link } from 'react-router-dom'
import {
  Container,
  Paper,
  Typography,
  Box,
  Avatar,
  Button,
  Divider,
  Grid,
  Alert,
} from '@mui/material'
import EmailIcon from '@mui/icons-material/Email'
import BadgeIcon from '@mui/icons-material/Badge'
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart'

import { useUser } from '../hooks/useUser.js'
import { useCart } from '../hooks/useCart.js'

/*
 * Profile.jsx — Página de perfil (ruta "/perfil").
 * Muestra nombre, email y cantidad de productos en el carrito.
 * Si el usuario NO está logueado, muestra el mensaje correspondiente.
 */
export default function Profile() {
  const { usuario, logout } = useUser()
  const { cantidadTotal } = useCart()

  // Caso: usuario no logueado
  if (!usuario) {
    return (
      <Container maxWidth="sm" sx={{ py: 8 }}>
        <Alert severity="warning" sx={{ mb: 3 }}>
          Debés iniciar sesión para ver tu perfil.
        </Alert>
        <Button variant="contained" component={Link} to="/login">
          Ir a iniciar sesión
        </Button>
      </Container>
    )
  }

  return (
    <Container maxWidth="sm" sx={{ py: 6 }}>
      <Paper elevation={3} sx={{ p: 4, textAlign: 'center' }}>
        <Avatar
          src={usuario.avatar}
          alt={usuario.name}
          sx={{ width: 100, height: 100, mx: 'auto', mb: 2 }}
        />
        <Typography variant="h4" component="h1">
          {usuario.name}
        </Typography>
        <Typography color="text.secondary">{usuario.role || 'Cliente'}</Typography>

        <Divider sx={{ my: 3 }} />

        {/* Datos del usuario */}
        <Grid container spacing={2} sx={{ textAlign: 'left' }}>
          <Grid item xs={12}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
              <BadgeIcon color="primary" />
              <Box>
                <Typography variant="caption" color="text.secondary">Nombre</Typography>
                <Typography>{usuario.name}</Typography>
              </Box>
            </Box>
          </Grid>
          <Grid item xs={12}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
              <EmailIcon color="primary" />
              <Box>
                <Typography variant="caption" color="text.secondary">Email</Typography>
                <Typography>{usuario.email}</Typography>
              </Box>
            </Box>
          </Grid>
          <Grid item xs={12}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
              <ShoppingCartIcon color="primary" />
              <Box>
                <Typography variant="caption" color="text.secondary">
                  Productos en el carrito
                </Typography>
                <Typography>{cantidadTotal}</Typography>
              </Box>
            </Box>
          </Grid>
        </Grid>

        <Divider sx={{ my: 3 }} />

        <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center' }}>
          <Button variant="outlined" component={Link} to="/carrito">
            Ver carrito
          </Button>
          <Button variant="contained" color="error" onClick={logout}>
            Cerrar sesión
          </Button>
        </Box>
      </Paper>
    </Container>
  )
}
