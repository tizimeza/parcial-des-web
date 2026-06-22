import { Link } from 'react-router-dom'
import { Container, Typography, Button, Box } from '@mui/material'
import SentimentDissatisfiedIcon from '@mui/icons-material/SentimentDissatisfied'

/*
 * NotFound.jsx — Página 404.
 * Se muestra cuando la URL no coincide con ninguna ruta definida (path="*").
 */
export default function NotFound() {
  return (
    <Container maxWidth="sm" sx={{ py: 10, textAlign: 'center' }}>
      <SentimentDissatisfiedIcon sx={{ fontSize: 100, color: 'primary.main', mb: 2 }} />
      <Typography variant="h2" component="h1" gutterBottom>
        404
      </Typography>
      <Typography variant="h5" gutterBottom>
        Página no encontrada
      </Typography>
      <Typography color="text.secondary" sx={{ mb: 4 }}>
        La página que buscás no existe o fue movida.
      </Typography>
      <Box>
        <Button variant="contained" size="large" component={Link} to="/">
          Volver al inicio
        </Button>
      </Box>
    </Container>
  )
}
