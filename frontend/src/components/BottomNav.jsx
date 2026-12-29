import { Link } from 'react-router-dom'
import Icon from './Icon'
import { useStore } from '../context/Store'

export default function BottomNav() {
  const { count, wishlist } = useStore()
  const items = [['Shop', 'shop', '/shop'], ['Search', 'search'], ['Account', 'user', '/profile'], ['Wishlist', 'heart', '/wishlist', wishlist.length], ['Cart', 'bag', '/cart', count]]

  return (
    <nav className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-white shadow-[0_-2px_10px_rgba(0,0,0,0.08)] grid grid-cols-5">
      {items.map(([label, icon, to, n]) => {
        const body = (
          <>
            <span className="relative">
              <Icon name={icon} className="w-6 h-6" />
              {n !== undefined && <span className="absolute -top-2 -right-3 bg-red-600 text-white text-[10px] rounded-full min-w-4 h-4 grid place-items-center px-1">{n}</span>}
            </span>
            {label}
          </>
        )
        const cls = 'flex flex-col items-center gap-1 py-3 text-xs font-semibold'
        return to
          ? <Link key={label} to={to} className={cls}>{body}</Link>
          : <button key={label} onClick={() => window.dispatchEvent(new Event('open-search'))} className={cls}>{body}</button>
      })}
    </nav>
  )
}