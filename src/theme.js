import { createTheme } from '@mui/material/styles'

/*
 * theme.js — Tema personalizado de Material UI.
 * Look clásico de MUI: azul primario, tipografía Roboto por defecto.
 * Se inyecta en main.jsx mediante <ThemeProvider theme={theme}>.
 */
const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#1976d2', // azul Material UI
    },
    secondary: {
      main: '#9c27b0',
    },
    background: {
      default: '#f5f5f5',
    },
  },
  typography: {
    fontFamily: "'Roboto', sans-serif",
  },
})

export default theme
