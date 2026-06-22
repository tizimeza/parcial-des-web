import { useState } from 'react'
import {
  Container,
  Paper,
  Typography,
  TextField,
  Button,
  Box,
  Alert,
} from '@mui/material'
import SendIcon from '@mui/icons-material/Send'

/*
 * Contact.jsx — Página de contacto (ruta "/contacto").
 * Formulario con nombre, email, asunto y mensaje + validaciones básicas.
 * Al enviar correctamente muestra un mensaje de éxito (no se envía a ningún backend).
 */
export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', asunto: '', mensaje: '' })
  const [errores, setErrores] = useState({})
  const [enviado, setEnviado] = useState(false)

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
    setEnviado(false)
  }

  function validar() {
    const nuevos = {}
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!form.name.trim()) nuevos.name = 'Ingresá tu nombre'
    if (!form.email) nuevos.email = 'Ingresá tu email'
    else if (!emailRegex.test(form.email)) nuevos.email = 'Email inválido'
    if (!form.asunto.trim()) nuevos.asunto = 'Ingresá un asunto'
    if (!form.mensaje.trim()) nuevos.mensaje = 'Escribí tu mensaje'
    setErrores(nuevos)
    return Object.keys(nuevos).length === 0
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (!validar()) return
    // Simulamos el envío: limpiamos el formulario y mostramos el aviso.
    setEnviado(true)
    setForm({ name: '', email: '', asunto: '', mensaje: '' })
  }

  return (
    <Container maxWidth="sm" sx={{ py: 6 }}>
      <Paper elevation={3} sx={{ p: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom align="center">
          Contacto
        </Typography>
        <Typography color="text.secondary" align="center" sx={{ mb: 3 }}>
          ¿Tenés alguna consulta? Escribinos y te responderemos a la brevedad.
        </Typography>

        {enviado && (
          <Alert severity="success" sx={{ mb: 2 }}>
            ¡Mensaje enviado con éxito! Gracias por contactarnos.
          </Alert>
        )}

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
            label="Asunto"
            name="asunto"
            margin="normal"
            value={form.asunto}
            onChange={handleChange}
            error={Boolean(errores.asunto)}
            helperText={errores.asunto}
          />
          <TextField
            fullWidth
            label="Mensaje"
            name="mensaje"
            margin="normal"
            multiline
            rows={4}
            value={form.mensaje}
            onChange={handleChange}
            error={Boolean(errores.mensaje)}
            helperText={errores.mensaje}
          />
          <Button
            type="submit"
            variant="contained"
            size="large"
            fullWidth
            startIcon={<SendIcon />}
            sx={{ mt: 3 }}
          >
            Enviar mensaje
          </Button>
        </Box>
      </Paper>
    </Container>
  )
}
