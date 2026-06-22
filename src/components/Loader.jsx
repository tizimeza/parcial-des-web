import { Box, CircularProgress, Typography } from '@mui/material'

/*
 * Loader.jsx — Indicador de carga reutilizable.
 * Usa CircularProgress de Material UI. Se muestra mientras se piden datos a la API.
 */
export default function Loader({ mensaje = 'Cargando...' }) {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 2,
        py: 8,
      }}
    >
      <CircularProgress color="primary" />
      <Typography color="text.secondary">{mensaje}</Typography>
    </Box>
  )
}
