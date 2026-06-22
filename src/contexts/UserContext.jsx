import { createContext, useState, useEffect } from 'react'
import { loginUser, registerUser, getProfile } from '../services/authService.js'

/*
 * UserContext.jsx — Context global del USUARIO.
 * Expone: usuario, login, logout, registro y estado de carga.
 * Cualquier componente puede consumirlo con useUser() (ver hooks/useUser.js)
 * o con useContext(UserContext).
 *
 * Persistimos el token en localStorage para que la sesión sobreviva a recargas (requisito: simular login).
 */
export const UserContext = createContext()

export function UserProvider({ children }) {
  // useState: estado del usuario logueado (null = no logueado)
  const [usuario, setUsuario] = useState(null)
  const [loading, setLoading] = useState(false)

  // useEffect: al montar la app, si hay token guardado intentamos recuperar el perfil.
  useEffect(() => {
    const token = localStorage.getItem('token')
    if (!token) return

    setLoading(true)
    getProfile(token)
      .then((perfil) => setUsuario(perfil))
      .catch(() => localStorage.removeItem('token')) // token inválido/expirado
      .finally(() => setLoading(false))
  }, [])

  /*
   * login — Autentica al usuario: pide token, lo guarda y carga el perfil.
   * Lanza error si las credenciales son incorrectas (lo captura el componente Login).
   */
  async function login(email, password) {
    setLoading(true)
    try {
      const { access_token } = await loginUser({ email, password })
      localStorage.setItem('token', access_token)
      const perfil = await getProfile(access_token)
      setUsuario(perfil)
      return perfil
    } finally {
      setLoading(false)
    }
  }

  /*
   * registro — Crea el usuario en la API y luego lo deja logueado automáticamente.
   */
  async function registro({ name, email, password }) {
    setLoading(true)
    try {
      await registerUser({ name, email, password })
      // Tras registrarse, iniciamos sesión con las mismas credenciales.
      return await login(email, password)
    } finally {
      setLoading(false)
    }
  }

  /*
   * logout — Cierra sesión: limpia el estado y el token guardado.
   */
  function logout() {
    setUsuario(null)
    localStorage.removeItem('token')
  }

  return (
    <UserContext.Provider value={{ usuario, loading, login, registro, logout }}>
      {children}
    </UserContext.Provider>
  )
}
