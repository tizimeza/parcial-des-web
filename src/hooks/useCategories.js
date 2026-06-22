import { useState, useEffect } from 'react'
import { getCategories } from '../services/api.js'

/*
 * useCategories — Custom Hook para obtener las categorías.
 * Responsabilidad: obtener categorías (con loading y error).
 * Se usa en el Navbar y en el filtro de la página de Productos.
 */
export function useCategories() {
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let ignore = false

    getCategories()
      .then((data) => {
        // La API a veces devuelve categorías repetidas o con nombres raros;
        // tomamos las primeras válidas para un menú prolijo.
        if (!ignore) setCategories(Array.isArray(data) ? data.slice(0, 8) : [])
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
  }, [])

  return { categories, loading, error }
}
