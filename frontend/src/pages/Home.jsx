import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { PRODUCTS, CATEGORIES, rs, BRAND, soldOut } from '../data/store'
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa6'
import heroVideo from '../assets/hero.mp4'
import journey from '../assets/journey.jpg'
import built from '../assets/built.jpg'
import xmark from '../assets/xmark.png'

const TAGS = ['Not made for everyone', 'Made for the night', 'Wear your own way']

// Optional collection photos: col-tees, col-hoodies, col-pants, col-accessories
const covers = import.meta.glob('../assets/col-*.{jpg,png,webp}', { eager: true, import: 'default' })

// Uses the collection photo if there is one, otherwise a product photo from that category
const coverFor = category => {
  const name = '../assets/col-' + category.toLowerCase() + '.'
  const own = Object.keys(covers).find(path => path.startsWith(name))
  return own ? covers[own] : PRODUCTS.find(p => p.category === category)?.image
}

// The list is drawn twice, so the loop has no gap
function TagLine({ tags = TAGS, reverse }) {
  return (
    <div className="overflow-hidden py-10 md:py-16" aria-label={tags.join(', ')}>
      <div className="marquee flex" aria-hidden="true" style={{ animationDirection: reverse ? 'reverse' : 'normal' }}>
        {[...tags, ...tags, ...tags, ...tags].map((tag, i) => (
          <span key={i} className="flex items-center gap-8 md:gap-16 pr-8 md:pr-16 whitespace-nowrap font-heading font-bold uppercase text-4xl md:text-8xl">
            {tag}<img src={xmark} alt="" className="h-[0.9em] w-auto" />
          </span>
        ))}
      </div>
    </div>
  )
}

function Arrival({ p }) {
  const images = p.images || [p.image]
  const [i, setI] = useState(0)
  const touchX = useRef(0)
  const move = step => setI((i + step + images.length) % images.length)
  const swipe = e => {
    const distance = e.changedTouches[0].clientX - touchX.current
    if (images.length > 1 && Math.abs(distance) > 50) move(distance < 0 ? 1 : -1)
  }
  const arrow = 'hidden md:block absolute top-1/2 -translate-y-1/2 p-3 text-2xl opacity-0 group-hover:opacity-100 focus:opacity-100 transition'

  return (
    <div className="group">
      <div className="relative">
        <Link to={'/product/' + p.id}>
          <img src={images[i]} alt={p.name} onTouchStart={e => (touchX.current = e.touches[0].clientX)} onTouchEnd={swipe}
            className="w-full aspect-[4/5] object-contain mix-blend-multiply touch-pan-y" />
        </Link>
        {soldOut(p) && <span className="absolute top-2 left-2 bg-red-600 text-white text-xs font-bold uppercase px-2 py-1">Sold out</span>}
        {images.length > 1 && (
          <>
            <button onClick={() => move(-1)} aria-label="Previous photo" className={arrow + ' left-0'}><FaChevronLeft /></button>
            <button onClick={() => move(1)} aria-label="Next photo" className={arrow + ' right-0'}><FaChevronRight /></button>
          </>
        )}
      </div>
      <Link to={'/product/' + p.id} className="block px-1 pt-3 uppercase">
        <h3 className="font-bold text-sm md:text-lg">{p.name}</h3>
        <p className="mt-1 text-xs md:text-base">
          <span className={p.oldPrice ? 'text-red-600' : 'text-neutral-700'}>{rs(p.price)}</span>
          {p.oldPrice && <s className="ml-2 text-neutral-400">{rs(p.oldPrice)}</s>}
        </p>
      </Link>
    </div>
  )
}

export default function Home() {
  return (
    <>
      <section className="relative h-screen bg-neutral-600 text-white overflow-hidden">
        {/* muted and playsInline are required for autoplay */}
        <video
          src={heroVideo}
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover object-[center_20%]"
        />
        <div className="absolute inset-0 bg-black/35" />
        <h1 className="sr-only">{BRAND}</h1>
        <div className="absolute left-4 md:left-8 bottom-10 md:bottom-12">
          <h2 className="text-2xl md:text-[32px] font-bold uppercase">New drop out now!</h2>
          <Link to="/shop" className="inline-flex items-center gap-4 mt-5 border border-white px-6 py-4 font-bold uppercase hover:bg-white hover:text-black transition">Shop all <span className="text-xl">⟶</span></Link>
        </div>
      </section>

      <section className="px-3 md:px-8 py-5 md:py-8">
        <h2 className="text-2xl md:text-[32px] font-bold uppercase">New Arrivals<span className="text-xs md:text-sm font-normal text-neutral-500">/{PRODUCTS.length}</span></h2>
        <p className="mt-2 text-[15px] md:text-base">Available online across Sri Lanka.</p>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-3 gap-y-[35px] mt-6">{PRODUCTS.map(p => <Arrival key={p.id} p={p} />)}</div>
      </section>

      <TagLine />

      <section className="px-3 md:px-8 py-5 md:py-8">
        <h2 className="text-2xl md:text-[32px] font-bold uppercase">Collections</h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mt-6">
          {CATEGORIES.map(c => (
            <Link key={c} to={'/shop?cat=' + c} className="group relative block aspect-[4/5] bg-neutral-100 text-white overflow-hidden">
              <img src={coverFor(c)} alt="" className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
              <span className="absolute bottom-4 left-4 font-bold uppercase">{c} →</span>
            </Link>
          ))}
        </div>
      </section>

      <TagLine tags={['Limited drops', 'Move different', 'After dark']} reverse />

      <section className="grid md:grid-cols-2">
        {[journey, built].map((src, i) => (
          <Link key={i} to="/collections" className="block aspect-[4/5] overflow-hidden"><img src={src} alt={'Lookbook ' + (i + 1)} className="w-full h-full object-cover" /></Link>
        ))}
      </section>
    </>
  )
}