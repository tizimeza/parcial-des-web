import { useContext } from 'react'
import { CartContext } from '../contexts/CartContext.jsx'

/*
 * useCart — Custom Hook de conveniencia para consumir el CartContext.
 * Evita repetir useContext(CartContext) en cada componente y valida
 * que se use dentro del CartProvider.
 */
export function useCart() {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error('useCart debe usarse dentro de un <CartProvider>')
  }
  return context
}
