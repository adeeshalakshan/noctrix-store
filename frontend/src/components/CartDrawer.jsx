import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import Icon from './Icon'
import { rs } from '../data/store'
import { useStore } from '../context/Store'

export default function CartDrawer() {
  const { lines, count, subtotal, setQty } = useStore()
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)
  const previous = useRef(count)

  // Open when something is added to the cart
  useEffect(() => {
    if (count > previous.current && pathname !== '/cart' && pathname !== '/checkout') setOpen(true)
    previous.current = count
  }, [count])

  // Close when the page changes, or with the Esc key
  useEffect(() => { setOpen(false) }, [pathname])
  useEffect(() => {
    const esc = e => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', esc)
    return () => window.removeEventListener('keydown', esc)
  }, [])

  if (!open) return null
  return (
    <div className="fixed inset-0 z-50 bg-black/50" onClick={() => setOpen(false)}>
      <aside onClick={e => e.stopPropagation()} role="dialog" aria-label="Your cart" className="ml-auto h-full w-full max-w-md bg-white flex flex-col">
        <div className="flex justify-between items-center px-5 py-6">
          <h2 className="text-3xl font-bold uppercase">Your Cart</h2>
          <button onClick={() => setOpen(false)} aria-label="Close"><Icon name="close" className="w-7 h-7" /></button>
        </div>

        <div className="flex-1 overflow-y-auto px-5">
          {!lines.length && <p className="py-8 text-neutral-500">Your cart is empty.</p>}
          {lines.map(({ id, size, qty, product: p }) => (
            <div key={id + size} className="flex gap-6 py-5">
              <Link to={'/product/' + id} onClick={() => setOpen(false)}><img src={p.image} alt={p.name} className="w-28 aspect-[4/5] object-contain mix-blend-multiply" /></Link>
              <div className="flex-1">
                <p className="text-lg font-bold uppercase leading-snug">{p.name} - {size}</p>
                <p className="mt-2">
                  <span className={p.oldPrice ? 'text-red-600' : ''}>{rs(p.price)}</span>
                  {p.oldPrice && <s className="ml-3 text-neutral-500">{rs(p.oldPrice)}</s>}
                </p>
                <div className="flex items-center gap-4 mt-2">
                  <button onClick={() => setQty(id, size, qty - 1)} disabled={qty === 1} aria-label="Less" className="px-1 disabled:text-neutral-300">−</button>
                  <span>{qty}</span>
                  <button onClick={() => setQty(id, size, qty + 1)} aria-label="More" className="px-1">+</button>
                </div>
                  <button onClick={() => setQty(id, size, 0)} className="mt-3 underline underline-offset-4 text-red-600 hover:text-red-800">Remove</button>
              </div>
            </div>
          ))}
        </div>

        {!!lines.length && (
          <div className="p-5">
            <p className="text-center text-xl font-bold uppercase mb-5">Total: {rs(subtotal)}</p>
            <Link to="/checkout" className="block bg-black text-white text-center py-4 text-lg font-bold uppercase">Checkout</Link>
          </div>
        )}
      </aside>
    </div>
  )
}