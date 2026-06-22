/*
 * api.js — Capa de servicios para PRODUCTOS y CATEGORÍAS.
 * Centraliza todas las llamadas con Fetch API nativa a la Platzi Fake Store API.
 * Mantener las llamadas aquí separa la lógica de red de los componentes (separación de responsabilidades).
 *
 * Documentación API: https://fakeapi.platzi.com/  (base real: https://api.escuelajs.co/api/v1)
 */
export const BASE_URL = 'https://api.escuelajs.co/api/v1'

/*
 * Helper para sanear las imágenes que devuelve la API.
 * A veces los productos traen URLs mal formateadas (ej: ["http://..."]).
 * Devolvemos una imagen válida o un placeholder.
 */
export function sanitizarImagen(images) {
  const placeholder = 'https://placehold.co/600x400?text=Sin+imagen'
  if (!images || images.length === 0) return placeholder

  let url = images[0]
  // Quitamos corchetes y comillas que a veces vienen en el string
  if (typeof url === 'string') {
    url = url.replace(/[\[\]"]/g, '').trim()
  }
  const esValida = typeof url === 'string' && url.startsWith('http')
  return esValida ? url : placeholder
}

/*
 * getProducts — Obtiene productos con soporte de paginado, búsqueda y filtro por categoría.
 * Todos los parámetros son opcionales; construimos el query string dinámicamente.
 *   - offset, limit: paginado.
 *   - title: búsqueda por nombre.
 *   - categoryId: filtro por categoría.
 */
export async function getProducts({ offset = 0, limit = 12, title = '', categoryId = '' } = {}) {
  const params = new URLSearchParams()
  params.append('offset', offset)
  params.append('limit', limit)
  if (title) params.append('title', title)
  if (categoryId) params.append('categoryId', categoryId)

  const res = await fetch(`${BASE_URL}/products?${params.toString()}`)
  if (!res.ok) throw new Error('No se pudieron obtener los productos')
  return res.json()
}

/*
 * getProductById — Obtiene el detalle de un producto por su id.
 */
export async function getProductById(id) {
  const res = await fetch(`${BASE_URL}/products/${id}`)
  if (!res.ok) throw new Error('No se pudo obtener el producto')
  return res.json()
}

/*
 * getCategories — Obtiene el listado de categorías.
 */
export async function getCategories() {
  const res = await fetch(`${BASE_URL}/categories`)
  if (!res.ok) throw new Error('No se pudieron obtener las categorías')
  return res.json()
}
