import { Link } from 'react-router-dom'
import Icon from './Icon'
import { rs, BRAND } from '../data/store'
import { useStore } from '../context/Store'

export default function ProductCard({ product: p }) {
  const { add, wishlist, toggleWish } = useStore()
  const liked = wishlist.includes(p.id)
  return (
    <div className="group">
      <div className="relative aspect-[5/7] rounded-xl overflow-hidden bg-neutral-200">
        <Link to={'/product/' + p.id} className="block w-full h-full">
          <img src={p.image} alt={p.name} className="w-full h-full object-cover object-top group-hover:scale-105 transition duration-500" />
        </Link>
        <button onClick={() => toggleWish(p.id)} aria-label="Wishlist" className="absolute top-2 right-2 bg-white rounded-full p-2 lg:opacity-0 group-hover:opacity-100 focus:opacity-100 transition">
          <Icon name="heart" className={'w-4 h-4 ' + (liked ? 'fill-black' : '')} />
        </button>
        <div className="absolute inset-x-2 bottom-2 bg-white/95 rounded-lg p-2 hidden lg:flex flex-wrap justify-center gap-1 opacity-0 group-hover:opacity-100 focus-within:opacity-100 transition">
          <span className="w-full text-center text-[10px] uppercase tracking-widest">Quick add</span>
          {p.sizes.map(s => <button key={s} onClick={() => add(p.id, s)} className="border border-neutral-300 rounded text-[11px] px-2 py-1 hover:bg-black hover:text-white">{s}</button>)}
        </div>
      </div>
      <Link to={'/product/' + p.id} className="block mt-4">
        <h3 className="text-sm md:text-base font-semibold leading-snug">{BRAND} {p.name} - {p.color}</h3>
        <p className="mt-2 text-sm md:text-base">{rs(p.price)}</p>
      </Link>
    </div>
  )
}