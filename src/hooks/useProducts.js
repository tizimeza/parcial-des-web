import { useState, useEffect } from 'react'
import { getProducts } from '../services/api.js'

/*
 * useProducts — Custom Hook para obtener productos.
 * Responsabilidades: obtener productos, manejar loading y error.
 * Reacciona a los filtros (búsqueda, categoría, paginado): cada vez que cambian,
 * vuelve a pedir los datos a la API.
 *
 * Recibe un objeto de filtros y devuelve { products, loading, error }.
 */
export function useProducts({ offset = 0, limit = 12, title = '', categoryId = '' } = {}) {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    // "ignore" evita actualizar el estado si el componente se desmonta
    // o si los filtros cambian antes de que termine la petición (race condition).
    let ignore = false

    setLoading(true)
    setError(null)

    getProducts({ offset, limit, title, categoryId })
      .then((data) => {
        if (!ignore) setProducts(data)
      })
      .catch((err) => {
        if (!ignore) setError(err.message)
      })
      .finally(() => {
        if (!ignore) setLoading(false)
      })

    return () => {
      ignore = true
    }
  }, [offset, limit, title, categoryId])

  return { products, loading, error }
}
