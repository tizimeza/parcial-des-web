import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import {
  Container,
  Typography,
  Grid,
  TextField,
  MenuItem,
  Box,
  Button,
  Alert,
  InputAdornment,
} from '@mui/material'
import SearchIcon from '@mui/icons-material/Search'
import NavigateBeforeIcon from '@mui/icons-material/NavigateBefore'
import NavigateNextIcon from '@mui/icons-material/NavigateNext'

import { useProducts } from '../hooks/useProducts.js'
import { useCategories } from '../hooks/useCategories.js'
import ProductCard from '../components/ProductCard.jsx'
import Loader from '../components/Loader.jsx'

const LIMIT = 12 // productos por página

/*
 * Products.jsx — Página de listado de productos (ruta "/productos").
 * Incluye:
 *  - Buscador por nombre (useState + debounce con useEffect).
 *  - Filtro por categoría (useCategories), sincronizado con la URL (?categoria=ID).
 *  - Paginado (offset/limit) con botones Anterior/Siguiente.
 *  - Grid de Cards (ProductCard).
 */
export default function Products() {
  // searchParams permite leer/escribir la query string de la URL.
  const [searchParams, setSearchParams] = useSearchParams()
  const categoriaUrl = searchParams.get('categoria') || ''

  const { categories } = useCategories()

  // Estados del buscador y filtros
  const [busqueda, setBusqueda] = useState('') // lo que escribe el usuario
  const [busquedaDebounce, setBusquedaDebounce] = useState('') // valor "estabilizado"
  const [categoria, setCategoria] = useState(categoriaUrl)
  const [page, setPage] = useState(1)

  // Si llega una categoría por la URL (desde el Navbar), la aplicamos.
  useEffect(() => {
    setCategoria(categoriaUrl)
    setPage(1)
  }, [categoriaUrl])

  /*
   * Debounce: esperamos 500ms desde la última tecla antes de buscar,
   * para no llamar a la API en cada pulsación.
   */
  useEffect(() => {
    const timer = setTimeout(() => {
      setBusquedaDebounce(busqueda)
      setPage(1)
    }, 500)
    return () => clearTimeout(timer)
  }, [busqueda])

  // Custom Hook que trae los productos según filtros y paginado.
  const { products, loading, error } = useProducts({
    offset: (page - 1) * LIMIT,
    limit: LIMIT,
    title: busquedaDebounce,
    categoryId: categoria,
  })

  function cambiarCategoria(valor) {
    setCategoria(valor)
    setPage(1)
    // Reflejamos el filtro en la URL para que sea compartible.
    if (valor) setSearchParams({ categoria: valor })
    else setSearchParams({})
  }

  return (
    <Container maxWidth="lg" sx={{ py: 5 }}>
      <Typography variant="h4" component="h1" gutterBottom>
        Nuestros productos
      </Typography>

      {/* Controles: buscador + filtro de categoría */}
      <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', mb: 4 }}>
        <TextField
          label="Buscar por nombre"
          variant="outlined"
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
          sx={{ flexGrow: 1, minWidth: 220 }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon />
              </InputAdornment>
            ),
          }}
        />
        <TextField
          select
          label="Categoría"
          value={categoria}
          onChange={(e) => cambiarCategoria(e.target.value)}
          sx={{ minWidth: 220 }}
        >
          <MenuItem value="">Todas las categorías</MenuItem>
          {categories.map((cat) => (
            <MenuItem key={cat.id} value={cat.id}>
              {cat.name}
            </MenuItem>
          ))}
        </TextField>
      </Box>

      {/* Estados de carga / error */}
      {loading && <Loader mensaje="Cargando productos..." />}
      {error && <Alert severity="error">{error}</Alert>}

      {/* Sin resultados */}
      {!loading && !error && products.length === 0 && (
        <Alert severity="info">No se encontraron productos con esos criterios.</Alert>
      )}

      {/* Grid de productos */}
      {!loading && !error && products.length > 0 && (
        <>
          <Grid container spacing={3}>
            {products.map((product) => (
              <Grid item key={product.id} xs={12} sm={6} md={3} lg={2.4}>
                <ProductCard product={product} />
              </Grid>
            ))}
          </Grid>

          {/* Paginado simple: Anterior / Siguiente */}
          <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 2, mt: 5 }}>
            <Button
              variant="outlined"
              startIcon={<NavigateBeforeIcon />}
              disabled={page === 1}
              onClick={() => setPage((p) => p - 1)}
            >
              Anterior
            </Button>
            <Typography>Página {page}</Typography>
            <Button
              variant="outlined"
              endIcon={<NavigateNextIcon />}
              // Si vinieron menos productos que el límite, no hay página siguiente.
              disabled={products.length < LIMIT}
              onClick={() => setPage((p) => p + 1)}
            >
              Siguiente
            </Button>
          </Box>
        </>
      )}
    </Container>
  )
}
