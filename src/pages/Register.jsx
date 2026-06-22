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
 * Register.jsx — Página de registro de usuarios (ruta "/registro").
 * Formulario con nombre, email, password y confirmación + validaciones básicas.
 * Usa useUser().registro, que crea el usuario en la API (Fetch) y lo deja logueado.
 */
export default function Register() {
  const { registro } = useUser()
  const navigate = useNavigate()

  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    confirm: '',
  })
  const [errores, setErrores] = useState({})
  const [errorApi, setErrorApi] = useState('')
  const [cargando, setCargando] = useState(false)

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  // Validaciones básicas del formulario de registro
  function validar() {
    const nuevos = {}
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (!form.name.trim()) nuevos.name = 'El nombre es obligatorio'
    if (!form.email) nuevos.email = 'El email es obligatorio'
    else if (!emailRegex.test(form.email)) nuevos.email = 'Email inválido'
    if (!form.password) nuevos.password = 'La contraseña es obligatoria'
    else if (form.password.length < 4) nuevos.password = 'Mínimo 4 caracteres'
    if (form.confirm !== form.password) nuevos.confirm = 'Las contraseñas no coinciden'

    setErrores(nuevos)
    return Object.keys(nuevos).length === 0
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setErrorApi('')
    if (!validar()) return

    setCargando(true)
    try {
      await registro({
        name: form.name,
        email: form.email,
        password: form.password,
      })
      navigate('/perfil') // registro OK → al perfil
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
          Crear cuenta
        </Typography>

        {errorApi && <Alert severity="error" sx={{ mb: 2 }}>{errorApi}</Alert>}

        <Box component="form" onSubmit={handleSubmit} noValidate>
          <TextField
            fullWidth
            label="Nombre"
            name="name"
            margin="normal"
            value={form.name}
            onChange={handleChange}
            error={Boolean(errores.name)}
            helperText={errores.name}
          />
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
          <TextField
            fullWidth
            label="Confirmar contraseña"
            name="confirm"
            type="password"
            margin="normal"
            value={form.confirm}
            onChange={handleChange}
            error={Boolean(errores.confirm)}
            helperText={errores.confirm}
          />
          <Button
            type="submit"
            variant="contained"
            size="large"
            fullWidth
            disabled={cargando}
            sx={{ mt: 3 }}
          >
            {cargando ? <CircularProgress size={24} color="inherit" /> : 'Registrarme'}
          </Button>
        </Box>

        <Typography align="center" sx={{ mt: 3 }}>
          ¿Ya tenés cuenta?{' '}
          <Link to="/login" style={{ color: '#5b21b6', fontWeight: 600 }}>
            Iniciá sesión
          </Link>
        </Typography>
      </Paper>
    </Container>
  )
}
