import { Link } from 'react-router-dom'
import {
  Card,
  CardMedia,
  CardContent,
  CardActions,
  Typography,
  Button,
} from '@mui/material'

import { sanitizarImagen } from '../services/api.js'

/*
 * ProductCard.jsx — Tarjeta de producto reutilizable (Material UI).
 * Muestra imagen, nombre, precio, categoría y un botón "Ver detalle".
 * Recibe el producto por props.
 */
export default function ProductCard({ product }) {
  const imagen = sanitizarImagen(product.images)

  return (
    <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      {/* CardMedia: imagen del producto */}
      <CardMedia
        component="img"
        height="200"
        image={imagen}
        alt={product.title}
        sx={{ objectFit: 'cover', bgcolor: '#eee' }}
      />

      <CardContent sx={{ flexGrow: 1 }}>
        {/* Nombre (en una sola línea, con "..." si es muy largo) */}
        <Typography variant="h6" component="h3" noWrap title={product.title}>
          {product.title}
        </Typography>
        <Typography variant="subtitle1" sx={{ mt: 0.5 }}>
          ${product.price}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Categoría: {product.category?.name || 'Sin categoría'}
        </Typography>
      </CardContent>

      <CardActions sx={{ p: 2, pt: 0 }}>
        {/* Botón "Ver detalle": navega a /producto/:id con React Router */}
        <Button
          component={Link}
          to={`/producto/${product.id}`}
          variant="contained"
          fullWidth
        >
          Ver detalle
        </Button>
      </CardActions>
    </Card>
  )
}
