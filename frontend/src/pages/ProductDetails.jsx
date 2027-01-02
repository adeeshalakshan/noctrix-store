import { useEffect, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { PRODUCTS, rs, FREE_SHIPPING_OVER, RETURN_DAYS, stockOf, soldOut } from '../data/store'
import { useStore } from '../context/Store'
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa6'
import { PaymentIcon } from 'react-svg-credit-card-payment-icons'

const CARDS = ['Visa', 'Mastercard', 'Amex']

export default function ProductDetails() {
  const { id } = useParams()
  const product = PRODUCTS.find(p => String(p.id) === id)
  return product ? <Detail key={id} p={product} /> : <p className="p-10 text-center">Product not found.</p>
}

function Detail({ p }) {
  const { add } = useStore()
  const images = p.images || [p.image]
  const [i, setI] = useState(0)
  const [size, setSize] = useState(p.sizes.find(s => stockOf(p, s) > 0) || p.sizes[0])
  const [qty, setQty] = useState(1)
  const [sticky, setSticky] = useState(false)
  const [ratios, setRatios] = useState({}) // width / height of each photo, for the phone slider
  const button = useRef(null)
  const touchX = useRef(0)
  const move = step => setI((i + step + images.length) % images.length)
  const colours = p.group ? PRODUCTS.filter(x => x.group === p.group) : [p]
  const swipe = e => {
    const distance = e.changedTouches[0].clientX - touchX.current
    if (images.length > 1 && Math.abs(distance) > 50) move(distance < 0 ? 1 : -1)
  }
  const left = stockOf(p, size) // pieces left in the selected size
  const pickSize = s => { setSize(s); setQty(1) }
  const addToCart = () => { for (let n = 0; n < qty; n++) add(p.id, size) }
  const related = PRODUCTS.filter(x => x.id !== p.id)
    .sort((a, b) => (b.category === p.category) - (a.category === p.category)).slice(0, 6)

  // Show the bottom bar after the main button scrolls off the top
  useEffect(() => {
    const check = () => setSticky(button.current.getBoundingClientRect().bottom < 104)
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
      {/* Computer: photos scroll up and down, the two sides stay in place. Phone: one column, swipe photos */}
      <section className="flex flex-col lg:grid lg:grid-cols-[1fr_1.3fr_1fr] 2xl:grid-cols-[1fr_1.8fr_1fr] lg:items-start lg:gap-x-8 lg:px-8 2xl:px-14 text-center">
        <div className="lg:col-start-2 lg:row-start-1">
          <div className="lg:hidden">
            <div className="overflow-hidden transition-[height] duration-300 touch-pan-y" style={{ height: `min(calc(100vw / ${ratios[i] || 0.8}), 50vh)` }}
              onTouchStart={e => (touchX.current = e.touches[0].clientX)} onTouchEnd={swipe}>
              <div className="flex h-full transition-transform duration-300" style={{ transform: `translateX(-${i * 100}%)` }}>
                {images.map((src, n) => (
                  <img key={src} src={src} alt={p.name + ' photo ' + (n + 1)} className="w-full h-full shrink-0 object-contain mix-blend-multiply"
                    onLoad={e => {
                      const ratio = e.target.naturalWidth / e.target.naturalHeight
                      setRatios(old => ({ ...old, [n]: ratio }))
                    }} />
                ))}
              </div>
            </div>
            {images.length > 1 && (
              <div className="flex justify-center items-center gap-6 py-4">
                <button onClick={() => move(-1)} aria-label="Previous photo" className="text-3xl">←</button>
                <div className="flex gap-2">{images.map((_, n) => <button key={n} onClick={() => setI(n)} aria-label={'Photo ' + (n + 1)} className={'w-3 h-3 rounded-full border border-black ' + (n === i ? 'bg-black' : '')} />)}</div>
                <button onClick={() => move(1)} aria-label="Next photo" className="text-3xl">→</button>
              </div>
            )}
          </div>
          <div className="hidden lg:block">
            {images.map((src, n) => <img key={n} src={src} alt={p.name + ' photo ' + (n + 1)} className="w-full h-[calc(100vh-104px)] py-4 object-contain mix-blend-multiply" />)}
          </div>
        </div>

        <div className="contents lg:flex lg:flex-col lg:col-start-1 lg:row-start-1 lg:sticky lg:top-[104px] lg:h-[calc(100vh-104px)] lg:overflow-y-auto lg:[justify-content:safe_center]">
          <div className="px-5 lg:px-0">
            <h1 className="text-3xl lg:text-4xl font-bold uppercase mt-4">{p.name}</h1>
            <p className="mt-3 text-xl">
              <span className={p.oldPrice ? 'text-red-600' : ''}>{rs(p.price)}</span>
              {p.oldPrice && <s className="ml-3 text-neutral-500">{rs(p.oldPrice)}</s>}
            </p>
          </div>
          <div className="order-last lg:order-none shrink-0 mx-5 lg:mx-0 mt-8 border border-black text-left divide-y divide-black">
            {info.map(([title, text]) => (
              <details key={title} name="product-info" className="group">
                <summary className="flex justify-between items-center px-4 py-4 text-lg cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                  {title}<span className="text-3xl font-light leading-none group-open:rotate-45 transition">+</span>
                </summary>
                <p className="px-4 pb-5 text-neutral-600">{text}</p>
              </details>
            ))}
          </div>
        </div>

        <div className="px-5 lg:px-0 lg:flex lg:flex-col lg:col-start-3 lg:row-start-1 lg:sticky lg:top-[104px] lg:h-[calc(100vh-104px)] lg:overflow-y-auto lg:[justify-content:safe_center]">
          <div className="mt-6">
            <p className="text-lg">
              <span className="font-bold">Color:</span>
              <span className="ml-2 text-neutral-600">{p.color}</span>
            </p>
            <div className="flex flex-wrap justify-center gap-3 mt-3">
              {colours.map(x => (
                <Link key={x.id} to={'/product/' + x.id} replace title={x.color} aria-label={x.color}
                  className={'w-16 h-[76px] bg-neutral-100 border-2 ' + (x.id === p.id ? 'border-black' : 'border-transparent hover:border-neutral-400')}>
                  <img src={x.image} alt="" className="w-full h-full object-contain mix-blend-multiply" />
                </Link>
              ))}
            </div>
          </div>
          <div className="flex flex-wrap justify-center gap-2 mt-6">
            {p.sizes.map(s => <button key={s} onClick={() => pickSize(s)} disabled={!stockOf(p, s)} className={'min-w-10 h-10 px-2 border text-lg font-bold disabled:text-neutral-300 disabled:line-through disabled:bg-transparent disabled:border-transparent ' + (s === size ? 'border-black bg-black text-white' : 'border-transparent hover:border-black')}>{s}</button>)}
          </div>
          <div ref={button} className="flex lg:flex-col 2xl:flex-row gap-3 mt-5">
            <div className="flex items-center justify-center h-14 shrink-0 border border-black">
              <button onClick={() => setQty(qty - 1)} disabled={qty === 1} aria-label="Less" className="px-4 h-full disabled:text-neutral-300">−</button>
              <span className="w-6">{qty}</span>
              <button onClick={() => setQty(qty + 1)} disabled={qty >= left} aria-label="More" className="px-4 h-full disabled:text-neutral-300">+</button>
            </div>
            <button onClick={addToCart} disabled={!left} className="flex-1 lg:flex-none 2xl:flex-1 h-14 bg-black text-white font-bold uppercase px-2 disabled:bg-neutral-400">{left ? `Add to cart — ${rs(p.price * qty)}` : 'Sold out'}</button>
          </div>
          <div className="flex justify-center gap-4 mt-7 text-4xl">
            {CARDS.map(type => <PaymentIcon key={type} type={type} format="flatRounded" width={48} />)}
          </div>
        </div>
      </section>

      <section className="mt-20 text-left">
        <h2 className="px-4 md:px-8 text-3xl font-bold uppercase">Related</h2>
        <div className="flex gap-4 md:gap-6 overflow-x-auto snap-x scroll-px-4 md:scroll-px-8 mt-8 px-4 md:px-8 pb-2">
          {related.map(x => <RelatedCard key={x.id} p={x} />)}
        </div>
      </section>

      {sticky && (
        <div className="fixed inset-x-0 bottom-0 z-[35] bg-white border-t border-black flex items-center gap-3 px-3 py-3 md:px-8">
          <img src={images[0]} alt="" className="w-12 h-14 object-contain mix-blend-multiply" />
          <div className="hidden md:block mr-auto uppercase">
            <p className="font-bold">{p.name}</p>
            <p>{rs(p.price)}</p>
          </div>
          <select value={size} onChange={e => pickSize(e.target.value)} aria-label="Size" className="h-12 border border-black bg-white px-3 font-bold">
            {p.sizes.map(s => <option key={s} value={s} disabled={!stockOf(p, s)}>{s}</option>)}
          </select>
          <button onClick={addToCart} disabled={!left} className="flex-1 md:flex-none md:px-16 h-12 bg-black text-white font-bold uppercase disabled:bg-neutral-400">{left ? 'Add to cart' : 'Sold out'}</button>
        </div>
      )}
    </>
  )
}

function RelatedCard({ p }) {
  const images = p.images || [p.image]
  const [i, setI] = useState(0)
  const move = step => setI((i + step + images.length) % images.length)
  const arrow = 'absolute top-1/2 -translate-y-1/2 p-2 text-2xl opacity-100 md:opacity-0 md:group-hover:opacity-100 md:focus:opacity-100 transition'

  return (
    <div className="group snap-start shrink-0 w-[calc(50%-8px)] md:w-[calc(25%-18px)]">
      <div className="relative">
        <Link to={'/product/' + p.id}>
          <img src={images[i]} alt={p.name} className="w-full aspect-[4/5] object-contain mix-blend-multiply" />
        </Link>
        {soldOut(p) && <span className="absolute top-2 left-2 bg-red-600 text-white text-xs font-bold uppercase px-2 py-1">Sold out</span>}
        {images.length > 1 && (
          <>
            <button onClick={() => move(-1)} aria-label="Previous photo" className={arrow + ' left-0'}><FaChevronLeft /></button>
            <button onClick={() => move(1)} aria-label="Next photo" className={arrow + ' right-0'}><FaChevronRight /></button>
          </>
        )}
      </div>
      <Link to={'/product/' + p.id} className="block mt-4">
        <p className="font-bold uppercase text-sm md:text-xl">{p.name}</p>
        <p className="mt-1 text-sm md:text-lg">
          <span className={p.oldPrice ? 'text-red-600' : ''}>{rs(p.price)}</span>
          {p.oldPrice && <s className="ml-3 text-neutral-400">{rs(p.oldPrice)}</s>}
        </p>
      </Link>
    </div>
  )
}