/*
 * authService.js — Capa de servicios para AUTENTICACIÓN y USUARIOS.
 * Usa Fetch API contra la Platzi Fake Store API.
 *  - registerUser: crea un usuario (POST /users).
 *  - loginUser: hace login y devuelve el token (POST /auth/login).
 *  - getProfile: obtiene el perfil del usuario logueado usando el token (GET /auth/profile).
 */
import { BASE_URL } from './api.js'

/*
 * registerUser — Registra un nuevo usuario.
 * La API exige un campo "avatar" (URL de imagen), por eso enviamos uno por defecto.
 */
export async function registerUser({ name, email, password }) {
  const res = await fetch(`${BASE_URL}/users`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      name,
      email,
      password,
      avatar: 'https://i.pravatar.cc/150',
    }),
  })

  if (!res.ok) {
    // La API devuelve un mensaje útil cuando, por ejemplo, el email ya existe.
    const data = await res.json().catch(() => ({}))
    const msg = Array.isArray(data?.message) ? data.message.join(', ') : data?.message
    throw new Error(msg || 'No se pudo registrar el usuario')
  }
  return res.json()
}

/*
 * loginUser — Inicia sesión. Devuelve { access_token, refresh_token }.
 */
export async function loginUser({ email, password }) {
  const res = await fetch(`${BASE_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  })
  if (!res.ok) throw new Error('Email o contraseña incorrectos')
  return res.json()
}

/*
 * getProfile — Obtiene los datos del usuario autenticado a partir de su access_token.
 */
export async function getProfile(token) {
  const res = await fetch(`${BASE_URL}/auth/profile`, {
    headers: { Authorization: `Bearer ${token}` },
  })
  if (!res.ok) throw new Error('No se pudo obtener el perfil')
  return res.json()
}
