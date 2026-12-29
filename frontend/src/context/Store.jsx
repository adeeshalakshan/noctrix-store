import { createContext, useContext, useEffect, useState } from 'react'
import { PRODUCTS } from '../data/store'
const Ctx = createContext()
export const useStore = () => useContext(Ctx)

function usePersist(key, initial) {
  const [v, set] = useState(() => {
    try { return JSON.parse(localStorage.getItem(key)) ?? initial } catch { return initial }
  })
  useEffect(() => { try { localStorage.setItem(key, JSON.stringify(v)) } catch {} }, [key, v])
  return [v, set]
}

export function StoreProvider({ children }) {
  const [cart, setCart] = usePersist('nx-cart', [])
  const [wishlist, setWishlist] = usePersist('nx-wishlist', [])

  const add = (id, size) => setCart(c => c.some(x => x.id === id && x.size === size)
    ? c.map(x => (x.id === id && x.size === size ? { ...x, qty: x.qty + 1 } : x))
    : [...c, { id, size, qty: 1 }])
  const setQty = (id, size, qty) => setCart(c => qty < 1
    ? c.filter(x => !(x.id === id && x.size === size))
    : c.map(x => (x.id === id && x.size === size ? { ...x, qty } : x)))
  const toggleWish = id => setWishlist(w => w.includes(id) ? w.filter(x => x !== id) : [...w, id])

  const lines = cart.map(c => ({ ...c, product: PRODUCTS.find(p => p.id === c.id) })).filter(l => l.product)
  const count = lines.reduce((s, l) => s + l.qty, 0)
  const subtotal = lines.reduce((s, l) => s + l.qty * l.product.price, 0)

  return <Ctx.Provider value={{ lines, count, subtotal, add, setQty, wishlist, toggleWish }}>{children}</Ctx.Provider>
}
