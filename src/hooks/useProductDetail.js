import { useState, useEffect } from 'react'
import { getProductById } from '../services/api.js'

/*
 * useProductDetail — Custom Hook para obtener el detalle de un producto por id.
 * Responsabilidades: obtener detalle, loading y error.
 * Vuelve a pedir los datos cada vez que cambia el id (parámetro dinámico de la ruta).
 */
export function useProductDetail(id) {
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let ignore = false

    setLoading(true)
    setError(null)

    getProductById(id)
      .then((data) => {
        if (!ignore) setProduct(data)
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
  }, [id])

  return { product, loading, error }
}
