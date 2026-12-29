import { useState } from 'react'
import { Link } from 'react-router-dom'
import Icon from '../components/Icon'

export default function Profile() {
  const [register, setRegister] = useState(false)
  const [sent, setSent] = useState(false)
  return (
    <section className="max-w-md mx-auto">
      <div className="bg-black text-white text-center py-8">
        <span className="inline-grid place-items-center w-16 h-16 rounded-full bg-neutral-700"><Icon name="user" className="w-8 h-8" /></span>
        <p className="mt-3 font-semibold">{register ? 'Create account' : 'Log in'}</p>
      </div>
      <form onSubmit={e => { e.preventDefault(); setSent(true) }} className="px-4 py-5 space-y-3">
        {register && <input required placeholder="Full name" className="w-full border p-3 text-sm" />}
        <input required type="email" placeholder="Email" className="w-full border p-3 text-sm" />
        <input required type="password" minLength="8" placeholder="Password" className="w-full border p-3 text-sm" />
        <button className="w-full bg-black text-white py-3 text-sm">{register ? 'Register' : 'Log in'}</button>
        {sent && <p className="text-sm text-amber-700">Demo only: accounts will work after the backend is added.</p>}
        <button type="button" onClick={() => { setRegister(!register); setSent(false) }} className="w-full text-xs underline">{register ? 'I already have an account' : 'Create an account'}</button>
      </form>
      <ul className="border-t text-sm">
        {[['My Orders'], ['Addresses'], ['Payment Methods'], ['Wishlist', '/wishlist'], ['Settings'], ['Help & Support', '/contact']].map(([l, to]) => (
          <li key={l} className="border-b">{to ? <Link to={to} className="flex justify-between p-4">{l}<span>›</span></Link> : <p className="flex justify-between p-4 text-neutral-400">{l}<span className="text-xs">Coming soon</span></p>}</li>
        ))}
      </ul>
    </section>
  )
}
