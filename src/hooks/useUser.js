import { useContext } from 'react'
import { UserContext } from '../contexts/UserContext.jsx'

/*
 * useUser — Custom Hook de conveniencia para consumir el UserContext.
 * Devuelve { usuario, loading, login, registro, logout }.
 */
export function useUser() {
  const context = useContext(UserContext)
  if (!context) {
    throw new Error('useUser debe usarse dentro de un <UserProvider>')
  }
  return context
}
