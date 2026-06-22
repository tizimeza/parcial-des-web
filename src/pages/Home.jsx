import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { Box, Container, Typography, Grid, Alert, Button } from '@mui/material'

import { useProducts } from '../hooks/useProducts.js'
import ProductCard from '../components/ProductCard.jsx'
import Loader from '../components/Loader.jsx'

/*
 * Home.jsx — Página de inicio (ruta "/").
 * Contiene:
 *  - Sección destacada (hero) con el nombre del e-commerce.
 *  - 8 productos aleatorios obtenidos de la API con fetch (useProducts).
 * El Navbar y el Footer vienen del Layout.
 */
export default function Home() {
  // Pedimos un lote de productos a la API y luego elegimos 8 al azar.
  const { products, loading, error } = useProducts({ limit: 20 })

  // useMemo: barajamos y tomamos 8 solo cuando cambian los productos
  // (así no cambian de orden en cada render).
  const destacados = useMemo(() => {
    const copia = [...products]
    copia.sort(() => Math.random() - 0.5)
    return copia.slice(0, 8)
  }, [products])

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      {/* Sección destacada (hero) */}
      <Box
        sx={{
          bgcolor: '#2196f3',
          color: 'white',
          borderRadius: 2,
          py: { xs: 6, md: 9 },
          px: 2,
          textAlign: 'center',
          mb: 5,
        }}
      >
        <Typography variant="h2" component="h1" gutterBottom>
          Bienvenido a Fake Store
        </Typography>
        <Typography variant="h6" sx={{ fontWeight: 400, mb: 3 }}>
          Encuentra los mejores productos educativos.
        </Typography>
        {/* Botón de bienvenida: invita a explorar el catálogo */}
        <Button
          variant="contained"
          color="secondary"
          size="large"
          component={Link}
          to="/productos"
        >
          Comenzar a comprar
        </Button>
      </Box>

      {/* Productos destacados (8 aleatorios desde la API) */}
      <Typography variant="h4" component="h2" gutterBottom>
        Productos Destacados
      </Typography>

      {loading && <Loader mensaje="Cargando productos destacados..." />}
      {error && <Alert severity="error">{error}</Alert>}

      {!loading && !error && (
        <Grid container spacing={3}>
          {destacados.map((product) => (
            <Grid item key={product.id} xs={12} sm={6} md={3} lg={2.4}>
              <ProductCard product={product} />
            </Grid>
          ))}
        </Grid>
      )}
    </Container>
  )
}
