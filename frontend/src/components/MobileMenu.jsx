import { Link } from 'react-router-dom'
import Icon from './Icon'

// Add or remove menu links here
const MENU = [
  ['Home', '/'],
  ['Catalog', '/shop'],
  ['Lookbook', '/collections'],
  ['Contact', '/contact'],
  ['Account', '/profile'],
]

export default function MobileMenu({ onClose }) {
  return (
    <div className="fixed inset-0 z-50 bg-white text-black flex flex-col overflow-y-auto">
      <button onClick={onClose} aria-label="Close" className="self-start p-7"><Icon name="close" className="w-9 h-9" /></button>
      <nav className="flex-1 flex flex-col items-center justify-center gap-6 pb-24 text-2xl font-bold uppercase">
        {MENU.map(([name, to]) => <Link key={name} to={to} onClick={onClose}>{name}</Link>)}
      </nav>
    </div>
  )
}