import { Link } from 'react-router-dom'
import { rs } from '../data/store'
import { useStore } from '../context/Store'

export default function Cart() {
  const { lines, subtotal, setQty } = useStore()
  return (
    <section className="max-w-md mx-auto px-5 py-6 min-h-[75vh] flex flex-col">
      <h1 className="text-3xl font-bold uppercase">Your Cart</h1>

      <div className="flex-1">
        {!lines.length && <p className="py-8 text-neutral-500">Your cart is empty. <Link to="/shop" className="underline text-black">View catalog</Link></p>}
        {lines.map(({ id, size, qty, product: p }) => (
          <div key={id + size} className="flex gap-6 py-5">
            <Link to={'/product/' + id}><img src={p.image} alt={p.name} className="w-28 aspect-[4/5] object-contain mix-blend-multiply" /></Link>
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
        <div className="pt-5">
          <p className="text-center text-xl font-bold uppercase mb-5">Total: {rs(subtotal)}</p>
          <Link to="/checkout" className="block bg-black text-white text-center py-4 text-lg font-bold uppercase">Checkout</Link>
        </div>
      )}
    </section>
  )
}