import { useState } from 'react'
import { Link } from 'react-router-dom'
import { PRODUCTS, rs, BRAND } from '../data/store'
import hero from '../assets/hero.jpg'
import journey from '../assets/journey.jpg'
import built from '../assets/built.jpg'
import heroVideo from '../assets/hero.mp4'

function Arrival({ p }) {
  const images = p.images || [p.image]
  const [i, setI] = useState(0)
  const move = step => setI((i + step + images.length) % images.length)
  return (
    <div>
      <div className="relative">
        <Link to={'/product/' + p.id}><img src={images[i]} alt={p.name} className="w-full aspect-[3/4] object-contain mix-blend-multiply" /></Link>
        {images.length > 1 && (
          <>
            <button onClick={() => move(-1)} aria-label="Previous photo" className="absolute left-2 top-1/2 text-4xl">‹</button>
            <button onClick={() => move(1)} aria-label="Next photo" className="absolute right-2 top-1/2 text-4xl">›</button>
          </>
        )}
      </div>
      <Link to={'/product/' + p.id} className="block px-4 md:px-8 py-3 uppercase">
        <h3 className="font-bold">{p.name}</h3>
        <p>{rs(p.price)}</p>
      </Link>
    </div>
  )
}

export default function Home() {
  return (
    <>
      <section className="relative h-screen bg-neutral-600 text-white overflow-hidden">
        <img src={hero} alt="" className="w-full h-full object-cover object-[center_20%] opacity-80" />
        <h1 className="sr-only">{BRAND}</h1>
        <div className="absolute left-4 md:left-8 bottom-24 md:bottom-20">
          <p className="text-2xl md:text-4xl font-bold uppercase">New drop out now!</p>
          <Link to="/shop" className="inline-flex items-center gap-4 mt-6 border border-white px-5 py-4 font-bold uppercase hover:bg-white hover:text-black transition">Shop all <span className="text-xl">⟶</span></Link>
        </div>
      </section>

      <section className="pt-12">
        <div className="px-4 md:px-8">
          <h2 className="text-3xl md:text-5xl font-bold uppercase">New Arrivals <span className="text-base font-normal text-neutral-500">/{PRODUCTS.length}</span></h2>
          <p className="mt-3 md:text-xl">Available online across Sri Lanka.</p>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 mt-6 gap-y-8">{PRODUCTS.map(p => <Arrival key={p.id} p={p} />)}</div>
      </section>

      <section className="grid md:grid-cols-2 mt-20">
        {[journey, built].map((src, i) => (
          <Link key={i} to="/collections" className="block aspect-[4/5] overflow-hidden"><img src={src} alt={'Lookbook ' + (i + 1)} className="w-full h-full object-cover" /></Link>
        ))}
      </section>
    </>
  )
}