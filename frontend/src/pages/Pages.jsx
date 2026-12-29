import { Link } from 'react-router-dom'
import journey from '../assets/journey.jpg'
import hero from '../assets/hero.jpg'
import built from '../assets/built.jpg'
import { CATEGORIES, PHONE, EMAIL, ADDRESS } from '../data/store'

export function About() {
  return (
    <section className="bg-black text-white">
      <div className="max-w-5xl mx-auto px-4 py-16 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <p className="text-[11px] tracking-[0.35em] uppercase text-neutral-400">About us</p>
          <h1 className="text-3xl uppercase tracking-[0.15em] mt-3">More than<br />just clothes.</h1>
          <p className="text-sm text-neutral-300 mt-5">NOCTRIX is a premium streetwear brand for people who move different. Timeless pieces with a focus on quality, minimal design and a darker aesthetic.</p>
          <Link to="/shop" className="inline-block border mt-6 px-6 py-3 text-xs uppercase">Shop the pieces →</Link>
        </div>
        <img src={journey} alt="" className="w-full aspect-[4/3] object-cover" />
      </div>
    </section>
  )
}

export function Collections() {
  const images = [built, hero, journey, hero]
  return (
    <section className="max-w-6xl mx-auto px-4 mt-8">
      <h1 className="text-2xl font-semibold uppercase tracking-widest">Collections</h1>
      <div className="grid sm:grid-cols-2 gap-3 mt-5">
        {CATEGORIES.map((c, i) => (
          <Link key={c} to={'/shop?cat=' + c} className="relative h-56 bg-black text-white overflow-hidden">
            <img src={images[i]} alt="" className="w-full h-full object-cover opacity-60" />
            <span className="absolute bottom-4 left-4 uppercase tracking-[0.2em]">{c} →</span>
          </Link>
        ))}
      </div>
    </section>
  )
}

export function Contact() {
  return (
    <section className="max-w-md mx-auto px-4 py-16 text-center">
      <h1 className="text-2xl font-semibold uppercase tracking-widest">Contact</h1>
      <p className="mt-6">{PHONE}</p><p>{EMAIL}</p><p className="text-neutral-500">{ADDRESS}</p>
    </section>
  )
}
