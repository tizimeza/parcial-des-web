import { useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import {
  Container,
  Grid,
  Box,
  Typography,
  Button,
  Chip,
  Alert,
  Snackbar,
  Divider,
} from '@mui/material'
import AddShoppingCartIcon from '@mui/icons-material/AddShoppingCart'
import ArrowBackIcon from '@mui/icons-material/ArrowBack'

import { useProductDetail } from '../hooks/useProductDetail.js'
import { useCart } from '../hooks/useCart.js'
import { sanitizarImagen } from '../services/api.js'
import Loader from '../components/Loader.jsx'

/*
 * ProductDetail.jsx — Detalle de un producto (ruta "/producto/:id").
 * Usa useParams() para leer el :id de la URL (parámetro dinámico de React Router)
 * y el custom hook useProductDetail para traer los datos.
 * Permite agregar el producto al carrito.
 */
export default function ProductDetail() {
  const { id } = useParams() // parámetro dinámico de la ruta
  const navigate = useNavigate()
  const { product, loading, error } = useProductDetail(id)
  const { agregarProducto } = useCart()

  // useState para mostrar el aviso "agregado al carrito"
  const [aviso, setAviso] = useState(false)

  function handleAgregar() {
    agregarProducto(product)
    setAviso(true)
  }

  if (loading) return <Loader mensaje="Cargando producto..." />

  if (error || !product) {
    return (
      <Container sx={{ py: 5 }}>
        <Alert severity="error" sx={{ mb: 2 }}>
          {error || 'Producto no encontrado'}
        </Alert>
        <Button startIcon={<ArrowBackIcon />} component={Link} to="/productos">
          Volver a productos
        </Button>
      </Container>
    )
  }

  const imagen = sanitizarImagen(product.images)

  return (
    <Container maxWidth="lg" sx={{ py: 5 }}>
      <Button startIcon={<ArrowBackIcon />} onClick={() => navigate(-1)} sx={{ mb: 3 }}>
        Volver
      </Button>

      <Grid container spacing={5}>
        {/* Imagen grande */}
        <Grid item xs={12} md={6}>
          <Box
            component="img"
            src={imagen}
            alt={product.title}
            sx={{
              width: '100%',
              borderRadius: 3,
              boxShadow: 3,
              objectFit: 'cover',
              maxHeight: 480,
            }}
          />
        </Grid>

        {/* Información */}
        <Grid item xs={12} md={6}>
          {product.category?.name && (
            <Chip label={product.category.name} color="secondary" sx={{ mb: 2 }} />
          )}
          <Typography variant="h4" component="h1" gutterBottom>
            {product.title}
          </Typography>
          <Typography variant="h3" color="primary" sx={{ fontWeight: 700, my: 2 }}>
            ${product.price}
          </Typography>

          <Divider sx={{ my: 2 }} />

          <Typography variant="subtitle1" gutterBottom sx={{ fontWeight: 600 }}>
            Descripción
          </Typography>
          <Typography color="text.secondary" sx={{ mb: 4 }}>
            {product.description}
          </Typography>

          <Button
            variant="contained"
            size="large"
            startIcon={<AddShoppingCartIcon />}
            onClick={handleAgregar}
          >
            Agregar al carrito
          </Button>
        </Grid>
      </Grid>

      {/* Aviso temporal de "agregado" */}
      <Snackbar
        open={aviso}
        autoHideDuration={2500}
        onClose={() => setAviso(false)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert severity="success" onClose={() => setAviso(false)}>
          ¡Producto agregado al carrito!
        </Alert>
      </Snackbar>
    </Container>
  )
}
