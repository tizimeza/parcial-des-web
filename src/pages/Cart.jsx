import { Link } from 'react-router-dom'
import {
  Container,
  Typography,
  Box,
  Paper,
  Button,
  IconButton,
  Divider,
  Grid,
  Alert,
} from '@mui/material'
import DeleteIcon from '@mui/icons-material/Delete'
import AddIcon from '@mui/icons-material/Add'
import RemoveIcon from '@mui/icons-material/Remove'
import RemoveShoppingCartIcon from '@mui/icons-material/RemoveShoppingCart'

import { useCart } from '../hooks/useCart.js'
import { sanitizarImagen } from '../services/api.js'

/*
 * Cart.jsx — Página del carrito (ruta "/carrito").
 * Muestra los productos agregados con su cantidad y subtotal,
 * el total general, y permite cambiar cantidades, eliminar y vaciar.
 * Toda la lógica vive en el CartContext (consumido vía useCart).
 */
export default function Cart() {
  const { carrito, eliminarProducto, cambiarCantidad, vaciarCarrito, total } = useCart()

  // Carrito vacío
  if (carrito.length === 0) {
    return (
      <Container maxWidth="md" sx={{ py: 8, textAlign: 'center' }}>
        <RemoveShoppingCartIcon sx={{ fontSize: 80, color: 'text.disabled', mb: 2 }} />
        <Typography variant="h5" gutterBottom>
          Tu carrito está vacío
        </Typography>
        <Typography color="text.secondary" sx={{ mb: 3 }}>
          ¡Agregá productos para empezar a comprar!
        </Typography>
        <Button variant="contained" component={Link} to="/productos">
          Ver productos
        </Button>
      </Container>
    )
  }

  return (
    <Container maxWidth="lg" sx={{ py: 5 }}>
      <Typography variant="h4" component="h1" gutterBottom>
        Tu carrito
      </Typography>

      <Grid container spacing={4}>
        {/* Lista de productos */}
        <Grid item xs={12} md={8}>
          {carrito.map((item) => (
            <Paper key={item.id} sx={{ p: 2, mb: 2, display: 'flex', gap: 2, alignItems: 'center' }}>
              <Box
                component="img"
                src={sanitizarImagen(item.images)}
                alt={item.title}
                sx={{ width: 90, height: 90, objectFit: 'cover', borderRadius: 2 }}
              />
              <Box sx={{ flexGrow: 1 }}>
                <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                  {item.title}
                </Typography>
                <Typography color="primary" sx={{ fontWeight: 700 }}>
                  ${item.price}
                </Typography>

                {/* Control de cantidad */}
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 1 }}>
                  <IconButton
                    size="small"
                    onClick={() => cambiarCantidad(item.id, item.cantidad - 1)}
                    disabled={item.cantidad <= 1}
                  >
                    <RemoveIcon fontSize="small" />
                  </IconButton>
                  <Typography sx={{ minWidth: 24, textAlign: 'center' }}>
                    {item.cantidad}
                  </Typography>
                  <IconButton
                    size="small"
                    onClick={() => cambiarCantidad(item.id, item.cantidad + 1)}
                  >
                    <AddIcon fontSize="small" />
                  </IconButton>
                </Box>
              </Box>

              {/* Subtotal por producto */}
              <Box sx={{ textAlign: 'right' }}>
                <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
                  ${(item.price * item.cantidad).toFixed(2)}
                </Typography>
                <IconButton color="error" onClick={() => eliminarProducto(item.id)}>
                  <DeleteIcon />
                </IconButton>
              </Box>
            </Paper>
          ))}

          <Button
            color="error"
            variant="outlined"
            startIcon={<DeleteIcon />}
            onClick={vaciarCarrito}
            sx={{ mt: 1 }}
          >
            Vaciar carrito
          </Button>
        </Grid>

        {/* Resumen / total */}
        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 3, position: 'sticky', top: 90 }}>
            <Typography variant="h6" gutterBottom>
              Resumen de compra
            </Typography>
            <Divider sx={{ my: 2 }} />
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
              <Typography color="text.secondary">Productos</Typography>
              <Typography>{carrito.length}</Typography>
            </Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
              <Typography variant="h6">Total</Typography>
              <Typography variant="h6" color="primary" sx={{ fontWeight: 700 }}>
                ${total.toFixed(2)}
              </Typography>
            </Box>
            <Button variant="contained" size="large" fullWidth>
              Finalizar compra
            </Button>
            <Alert severity="info" sx={{ mt: 2 }}>
              Compra simulada con fines educativos.
            </Alert>
          </Paper>
        </Grid>
      </Grid>
    </Container>
  )
}
