import { useEffect, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { PRODUCTS, rs, FREE_SHIPPING_OVER, RETURN_DAYS } from '../data/store'
import { useStore } from '../context/Store'

export default function ProductDetails() {
  const { id } = useParams()
  const product = PRODUCTS.find(p => p.id === Number(id))
  return product ? <Detail key={id} p={product} /> : <p className="p-10 text-center">Product not found.</p>
}

function Detail({ p }) {
  const { add } = useStore()
  const images = p.images || [p.image]
  const [i, setI] = useState(0)
  const [size, setSize] = useState(p.sizes[0])
  const [qty, setQty] = useState(1)
  const [sticky, setSticky] = useState(false)
  const button = useRef(null)
  const move = step => setI((i + step + images.length) % images.length)
  const addToCart = () => { for (let n = 0; n < qty; n++) add(p.id, size) }
  const related = PRODUCTS.filter(x => x.id !== p.id)
    .sort((a, b) => (b.category === p.category) - (a.category === p.category)).slice(0, 6)

  // Show the bottom bar after the main button scrolls off the top
  useEffect(() => {
    const check = () => setSticky(button.current.getBoundingClientRect().bottom < 64)
    check()
    window.addEventListener('scroll', check, { passive: true })
    return () => window.removeEventListener('scroll', check)
  }, [])

  const info = [
    ['Product Details', `${p.color}, ${p.detail}.`],
    ['Size Chart', 'Add your real measurements here.'],
    ['Shipping & Return', `Free delivery over ${rs(FREE_SHIPPING_OVER)}. Returns within ${RETURN_DAYS} days.`],
  ]

  return (
    <>
      <section className="max-w-6xl mx-auto md:grid md:grid-cols-2 gap-10 md:px-8 md:pt-6">
        {/* Photos */}
        <div className="md:sticky md:top-20 self-start">
          <img src={images[i]} alt={p.name} className="w-full aspect-[4/5] object-contain mix-blend-multiply" />
          {images.length > 1 && (
            <div className="flex justify-center items-center gap-6 py-4">
              <button onClick={() => move(-1)} aria-label="Previous photo" className="text-3xl">←</button>
              <div className="flex gap-2">{images.map((_, n) => <button key={n} onClick={() => setI(n)} aria-label={'Photo ' + (n + 1)} className={'w-3 h-3 rounded-full border border-black ' + (n === i ? 'bg-black' : '')} />)}</div>
              <button onClick={() => move(1)} aria-label="Next photo" className="text-3xl">→</button>
            </div>
          )}
        </div>

        {/* Details */}
        <div className="px-5 md:px-0 text-center">
          <h1 className="text-3xl font-bold uppercase mt-4">{p.name}</h1>
          <p className="mt-3 text-xl">
            <span className={p.oldPrice ? 'text-red-600' : ''}>{rs(p.price)}</span>
            {p.oldPrice && <s className="ml-3 text-neutral-500">{rs(p.oldPrice)}</s>}
          </p>

          <div className="flex flex-wrap justify-center gap-3 mt-6">
            {p.sizes.map(s => <button key={s} onClick={() => setSize(s)} className={'min-w-11 h-11 px-3 border text-lg font-bold ' + (s === size ? 'border-black' : 'border-transparent')}>{s}</button>)}
          </div>

          <div ref={button} className="flex gap-3 mt-6">
            <div className="flex items-center border border-black">
              <button onClick={() => setQty(qty - 1)} disabled={qty === 1} aria-label="Less" className="px-4 py-4 disabled:text-neutral-300">−</button>
              <span className="w-6">{qty}</span>
              <button onClick={() => setQty(qty + 1)} aria-label="More" className="px-4 py-4">+</button>
            </div>
            <button onClick={addToCart} className="flex-1 bg-black text-white font-bold uppercase text-base md:text-lg px-2">Add to cart — {rs(p.price * qty)}</button>
          </div>

          <div className="flex flex-wrap justify-center gap-4 mt-8 text-xs font-bold">
            {['VISA', 'Mastercard', 'AMEX'].map(c => <span key={c} className="border border-neutral-300 rounded px-4 py-2">{c}</span>)}
          </div>

          <div className="mt-8 border border-black text-left divide-y divide-black">
            {info.map(([title, text]) => (
              <details key={title} className="group">
                <summary className="flex justify-between items-center px-4 py-5 text-lg cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                  {title}<span className="text-3xl font-light leading-none group-open:rotate-45 transition">+</span>
                </summary>
                <p className="px-4 pb-5 text-neutral-600">{text}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto mt-20">
        <h2 className="px-5 md:px-8 text-3xl font-bold uppercase">Related</h2>
        <div className="flex gap-3 overflow-x-auto snap-x scroll-px-5 md:scroll-px-8 mt-6 px-5 md:px-8">
          {related.map(x => (
            <Link key={x.id} to={'/product/' + x.id} className="snap-start shrink-0 w-[45%] md:w-[23%] uppercase">
              <img src={x.image} alt={x.name} className="w-full aspect-[3/4] object-contain mix-blend-multiply" />
              <p className="font-bold mt-2">{x.name}</p><p>{rs(x.price)}</p>
            </Link>
          ))}
        </div>
      </section>

      {sticky && <button onClick={addToCart} className="fixed inset-x-0 bottom-0 z-[35] bg-black text-white py-5 text-lg font-bold uppercase">Add to cart</button>}
    </>
  )
}