import { createContext, useState, useEffect, useMemo } from 'react'

/*
 * CartContext.jsx — Context global del CARRITO.
 * Expone: carrito, agregarProducto, eliminarProducto, vaciarCarrito,
 * cambiarCantidad, total y cantidadTotal.
 *
 * Persistimos el carrito en localStorage para no perderlo al recargar.
 */
export const CartContext = createContext()

export function CartProvider({ children }) {
  // useState con inicialización perezosa: leemos el carrito guardado una sola vez.
  const [carrito, setCarrito] = useState(() => {
    const guardado = localStorage.getItem('carrito')
    return guardado ? JSON.parse(guardado) : []
  })

  // useEffect: cada vez que cambia el carrito, lo guardamos en localStorage.
  useEffect(() => {
    localStorage.setItem('carrito', JSON.stringify(carrito))
  }, [carrito])

  /*
   * agregarProducto — Agrega un producto al carrito.
   * Si ya existe, solo aumenta su cantidad en 1.
   */
  function agregarProducto(producto) {
    setCarrito((prev) => {
      const existe = prev.find((item) => item.id === producto.id)
      if (existe) {
        return prev.map((item) =>
          item.id === producto.id ? { ...item, cantidad: item.cantidad + 1 } : item,
        )
      }
      return [...prev, { ...producto, cantidad: 1 }]
    })
  }

  /*
   * eliminarProducto — Quita un producto del carrito por su id.
   */
  function eliminarProducto(id) {
    setCarrito((prev) => prev.filter((item) => item.id !== id))
  }

  /*
   * cambiarCantidad — Ajusta la cantidad de un producto (mínimo 1).
   */
  function cambiarCantidad(id, cantidad) {
    if (cantidad < 1) return
    setCarrito((prev) =>
      prev.map((item) => (item.id === id ? { ...item, cantidad } : item)),
    )
  }

  /*
   * vaciarCarrito — Elimina todos los productos.
   */
  function vaciarCarrito() {
    setCarrito([])
  }

  // useMemo: recalculamos total y cantidad solo cuando cambia el carrito.
  const total = useMemo(
    () => carrito.reduce((acc, item) => acc + item.price * item.cantidad, 0),
    [carrito],
  )
  const cantidadTotal = useMemo(
    () => carrito.reduce((acc, item) => acc + item.cantidad, 0),
    [carrito],
  )

  return (
    <CartContext.Provider
      value={{
        carrito,
        agregarProducto,
        eliminarProducto,
        cambiarCantidad,
        vaciarCarrito,
        total,
        cantidadTotal,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}
