import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  Container,
  Paper,
  Typography,
  TextField,
  Button,
  Box,
  Alert,
  CircularProgress,
} from '@mui/material'

import { useUser } from '../hooks/useUser.js'

/*
 * Login.jsx — Página de inicio de sesión (ruta "/login").
 * Formulario con email y password + validaciones básicas.
 * Usa useUser().login que internamente llama a la API (Fetch).
 *
 * Cuenta de prueba de la Platzi API: john@mail.com / changeme
 */
export default function Login() {
  const { login } = useUser()
  const navigate = useNavigate()

  // useState para los campos del formulario y los mensajes de error
  const [form, setForm] = useState({ email: '', password: '' })
  const [errores, setErrores] = useState({})
  const [errorApi, setErrorApi] = useState('')
  const [cargando, setCargando] = useState(false)

  // Actualiza el campo correspondiente del formulario
  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  // Validaciones básicas: email con formato válido y password no vacía
  function validar() {
    const nuevos = {}
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!form.email) nuevos.email = 'El email es obligatorio'
    else if (!emailRegex.test(form.email)) nuevos.email = 'Email inválido'
    if (!form.password) nuevos.password = 'La contraseña es obligatoria'
    setErrores(nuevos)
    return Object.keys(nuevos).length === 0
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setErrorApi('')
    if (!validar()) return

    setCargando(true)
    try {
      await login(form.email, form.password)
      navigate('/perfil') // login OK → vamos al perfil
    } catch (err) {
      setErrorApi(err.message)
    } finally {
      setCargando(false)
    }
  }

  return (
    <Container maxWidth="sm" sx={{ py: 8 }}>
      <Paper elevation={3} sx={{ p: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom align="center">
          Iniciar sesión
        </Typography>
        <Typography color="text.secondary" align="center" sx={{ mb: 3 }}>
          Probá con: <b>john@mail.com</b> / <b>changeme</b>
        </Typography>

        {errorApi && <Alert severity="error" sx={{ mb: 2 }}>{errorApi}</Alert>}

        <Box component="form" onSubmit={handleSubmit} noValidate>
          <TextField
            fullWidth
            label="Email"
            name="email"
            type="email"
            margin="normal"
            value={form.email}
            onChange={handleChange}
            error={Boolean(errores.email)}
            helperText={errores.email}
          />
          <TextField
            fullWidth
            label="Contraseña"
            name="password"
            type="password"
            margin="normal"
            value={form.password}
            onChange={handleChange}
            error={Boolean(errores.password)}
            helperText={errores.password}
          />
          <Button
            type="submit"
            variant="contained"
            size="large"
            fullWidth
            disabled={cargando}
            sx={{ mt: 3 }}
          >
            {cargando ? <CircularProgress size={24} color="inherit" /> : 'Ingresar'}
          </Button>
        </Box>

        <Typography align="center" sx={{ mt: 3 }}>
          ¿No tenés cuenta?{' '}
          <Link to="/registro" style={{ color: '#5b21b6', fontWeight: 600 }}>
            Registrate
          </Link>
        </Typography>
      </Paper>
    </Container>
  )
}
