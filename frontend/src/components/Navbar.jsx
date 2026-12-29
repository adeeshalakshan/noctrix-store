import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import Icon from './Icon'
import MobileMenu from './MobileMenu'
import { BRAND } from '../data/store'
import { useStore } from '../context/Store'

const LINKS = [['/', 'Home'], ['/shop', 'Catalog'], ['/collections', 'Lookbook'], ['/contact', 'Contact']]

// Current scroll position and window size
function useScreen() {
  const read = () => ({ y: window.scrollY, w: window.innerWidth, h: window.innerHeight })
  const [screen, setScreen] = useState(read)
  useEffect(() => {
    const update = () => setScreen(read())
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => { window.removeEventListener('scroll', update); window.removeEventListener('resize', update) }
  }, [])
  return screen
}

export default function Navbar() {
  const { count } = useStore()
  const { pathname } = useLocation()
  const { y, w, h } = useScreen()
  const [menu, setMenu] = useState(false)
  const [find, setFind] = useState(false)
  const [q, setQ] = useState('')
  const go = useNavigate()
  const search = e => { e.preventDefault(); go('/shop?q=' + encodeURIComponent(q)); setFind(false) }

  useEffect(() => {
    const open = () => setFind(true)
    window.addEventListener('open-search', open)
    return () => window.removeEventListener('open-search', open)
  }, [])

  const home = pathname === '/'
  // 0 = big name in the middle of the hero, 1 = small name in the navbar
  const t = home ? Math.min(y / (h * 0.5), 1) : 1
  const big = Math.min(w * 0.17, 300)
  const small = w < 768 ? 22 : 30
  const scale = 1 + (small / big - 1) * t
  const top = h * 0.5 + (32 - h * 0.5) * t
  const clear = home && y < h - 70 && !find

  return (
    <>
      <header className={(home ? 'fixed inset-x-0' : 'sticky') + ' top-0 z-30 transition-colors duration-300 ' + (clear ? 'text-white' : 'bg-white text-black')}>
        <div className="h-16 px-4 md:px-8 flex items-center justify-between text-sm md:text-lg font-bold uppercase">
          <button className="md:hidden" onClick={() => setMenu(true)} aria-label="Menu"><Icon name="menu" className="w-6 h-6" /></button>
          <nav className="hidden md:flex gap-5">{LINKS.map(([to, l]) => <Link key={to} to={to}>{l}</Link>)}</nav>
          <div className="flex gap-5">
            <button className="hidden lg:block uppercase font-bold" onClick={() => setFind(!find)}>Search</button>
            <Link to="/profile" className="hidden md:block">Account</Link>
            <Link to="/cart">Cart ({count})</Link>
          </div>
        </div>

        <Link to="/" className="fixed left-1/2 z-10 font-brand font-extrabold leading-none tracking-[-0.06em] whitespace-nowrap"
          style={{ top, fontSize: big, transform: `translate(-50%, -50%) scale(${scale})` }}>
          {BRAND}
        </Link>

        {find && <form onSubmit={search} className="max-w-3xl mx-auto px-4 pb-3"><input autoFocus value={q} onChange={e => setQ(e.target.value)} placeholder="Search products, then press Enter" className="w-full border px-3 py-2 text-base" /></form>}
      </header>
      {menu && <MobileMenu onClose={() => setMenu(false)} />}
    </>
  )
}