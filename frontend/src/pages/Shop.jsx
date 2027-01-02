import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { PRODUCTS, CATEGORIES, rs, soldOut } from '../data/store'
import { useStore } from '../context/Store'

export default function Shop({ wishlistOnly }) {
  const [params, setParams] = useSearchParams()
  const [sort, setSort] = useState('featured')
  const { wishlist } = useStore()
  const cat = params.get('cat') || ''
  const q = (params.get('q') || '').toLowerCase()
  const list = PRODUCTS.filter(p => (!wishlistOnly || wishlist.includes(p.id)) && (!cat || p.category === cat) && p.name.toLowerCase().includes(q))
  if (sort !== 'featured') list.sort((a, b) => (sort === 'low' ? a.price - b.price : b.price - a.price))

  return (
    <section className="pt-8 min-h-[70vh]">
      <div className="px-4 md:px-8">
        <h1 className="text-3xl md:text-5xl font-bold uppercase">
          {wishlistOnly ? 'Wishlist' : cat || 'Catalog'} <span className="text-base font-normal text-neutral-500">/{list.length}</span>
        </h1>

        {!wishlistOnly && (
          <div className="flex items-center justify-between gap-4 mt-6 font-bold uppercase">
            <div className="flex gap-5 overflow-x-auto whitespace-nowrap">
              {['', ...CATEGORIES].map(c => (
                <button key={c} onClick={() => setParams(c ? { cat: c } : {})} className={'uppercase font-bold pb-1 border-b-2 ' + (c === cat ? 'border-black' : 'border-transparent text-neutral-500')}>{c || 'All'}</button>
              ))}
            </div>
            <select aria-label="Sort" value={sort} onChange={e => setSort(e.target.value)} className="shrink-0 w-20 md:w-auto bg-white font-bold uppercase">
              <option value="featured">Sort</option>
              <option value="low">Price: low to high</option>
              <option value="high">Price: high to low</option>
            </select>
          </div>
        )}
      </div>

      {list.length ? (
        <div className="grid grid-cols-2 lg:grid-cols-4 mt-6 gap-y-10">
          {list.map(p => (
            <Link key={p.id} to={'/product/' + p.id} className="group block">
              <div className="relative overflow-hidden">
                <img src={p.image} alt={p.name} className="w-full aspect-[3/4] object-contain mix-blend-multiply group-hover:scale-105 transition duration-500" />
                {soldOut(p) && <span className="absolute top-2 left-2 bg-red-600 text-white text-xs font-bold uppercase px-2 py-1">Sold out</span>}
              </div>
              <div className="px-4 md:px-8 py-3 uppercase">
                <h2 className="font-bold">{p.name}</h2>
                <p>
                  <span className={p.oldPrice ? 'text-red-600' : ''}>{rs(p.price)}</span>
                  {p.oldPrice && <s className="ml-2 text-neutral-500">{rs(p.oldPrice)}</s>}
                </p>
              </div>
            </Link>
          ))}
        </div>
      ) : <p className="py-24 text-center text-neutral-500">No products here yet. <Link to="/shop" className="underline text-black">View catalog</Link></p>}
    </section>
  )
}