import { useState } from 'react'
import { Link } from 'react-router-dom'
import { FaLocationDot, FaRegEnvelope } from 'react-icons/fa6'
import { PRODUCTS } from '../data/store'

const CARD = 'rounded-2xl border border-neutral-200 shadow-sm'
const SMALL = 'rounded-xl border border-neutral-200 px-4 py-2 font-semibold'
const FIELD = 'w-full border border-neutral-300 rounded-xl px-3 py-2'
const EMPTY = { name: '', address: '', city: '', phone: '' }

// Demo account page. The data stays in this browser until the backend is added.
export default function Account({ user, onChange, onSignOut }) {
  const [tab, setTab] = useState('Orders')
  const [editEmail, setEditEmail] = useState(false)
  const [editAddress, setEditAddress] = useState(false)
  const addresses = user.addresses || []

  const saveEmail = e => {
    e.preventDefault()
    onChange({ ...user, email: new FormData(e.target).get('email') })
    setEditEmail(false)
  }
  const addAddress = e => {
    e.preventDefault()
    onChange({ ...user, addresses: [...addresses, Object.fromEntries(new FormData(e.target))] })
    setEditAddress(false)
  }
  const removeAddress = n => onChange({ ...user, addresses: addresses.filter((_, i) => i !== n) })

  return (
    /* Computer: tabs on the left, content in the middle. Phone: tabs on top. */
    <section className="max-w-[1500px] mx-auto px-5 py-8 lg:py-14 min-h-[85vh] lg:grid lg:grid-cols-[minmax(160px,408px)_minmax(0,800px)] lg:content-start">
      <div className="flex lg:flex-col lg:items-start gap-5 lg:gap-2 text-2xl font-semibold mb-7 lg:mb-0">
        {['Orders', 'Profile'].map(t => <button key={t} onClick={() => setTab(t)} className={t === tab ? '' : 'text-neutral-400'}>{t}</button>)}
      </div>

      <div className="min-w-0">
      {tab === 'Orders' ? (
        <div className={CARD + ' overflow-hidden'}>
          <div className="flex items-start justify-between gap-4 p-6 lg:p-10">
            <div className="text-2xl font-semibold">
              <p>Welcome</p>
              <p className="text-neutral-500">Ready to shop?</p>
            </div>
            <Link to="/shop" className="shrink-0 rounded-xl bg-black text-white px-4 py-2.5 font-semibold">Shop now</Link>
          </div>
          <div className="flex gap-4 overflow-x-auto px-6 lg:px-10 pt-2 pb-8">
            {PRODUCTS.filter(p => p.image).map((p, n) => (
              <Link key={p.id} to={'/product/' + p.id} className={'shrink-0 w-36 h-36 rounded-xl bg-neutral-100 ' + (n % 2 ? 'rotate-2' : '-rotate-2')}>
                <img src={p.image} alt={p.name} className="w-full h-full object-contain mix-blend-multiply" />
              </Link>
            ))}
          </div>
        </div>
      ) : (
        <>
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold">Contact</h2>
            <button onClick={() => setEditEmail(!editEmail)} className={SMALL}>{editEmail ? 'Cancel' : 'Edit'}</button>
          </div>
          {editEmail ? (
            <form onSubmit={saveEmail} className="flex gap-2 mt-3">
              <input name="email" type="email" required defaultValue={user.email} aria-label="Email" className={FIELD} />
              <button className="rounded-xl bg-black text-white px-5">Save</button>
            </form>
          ) : (
            <p className={CARD + ' flex justify-between gap-4 mt-3 p-5'}><span className="text-neutral-500">Email</span><span className="break-all">{user.email}</span></p>
          )}

          <div className="flex items-center justify-between mt-8">
            <h2 className="text-xl font-semibold">Addresses</h2>
            <button onClick={() => setEditAddress(!editAddress)} className={SMALL}>{editAddress ? 'Cancel' : 'Add'}</button>
          </div>
          <div className={CARD + ' mt-3 p-5 space-y-4'}>
            {!addresses.length && (
              <p className="flex items-center gap-5 text-neutral-500">
                <span className="grid place-items-center w-12 h-12 rounded-xl bg-neutral-100 text-black"><FaLocationDot /></span>
                No addresses added
              </p>
            )}
            {addresses.map((a, n) => (
              <div key={n} className="flex justify-between gap-4">
                <p>{a.name}<br />{a.address}, {a.city}<br />{a.phone}</p>
                <button onClick={() => removeAddress(n)} className="self-start underline text-red-600">Remove</button>
              </div>
            ))}
          </div>
          {editAddress && (
            <form onSubmit={addAddress} className="mt-3 space-y-2">
              {Object.keys(EMPTY).map(key => <input key={key} name={key} required placeholder={key[0].toUpperCase() + key.slice(1)} aria-label={key} className={FIELD} />)}
              <button className="w-full rounded-xl bg-black text-white py-3">Save address</button>
            </form>
          )}

          <h2 className="text-xl font-semibold mt-8">Marketing preferences</h2>
          <label className={CARD + ' flex items-center justify-between mt-3 p-5 cursor-pointer'}>
            <span className="flex items-center gap-3"><FaRegEnvelope className="text-xl text-neutral-500" />Email</span>
            <input type="checkbox" role="switch" checked={!!user.news} onChange={e => onChange({ ...user, news: e.target.checked })} className="sr-only peer" />
            <span className="relative w-12 h-7 rounded-full bg-neutral-300 peer-checked:bg-black peer-focus-visible:ring-2 after:absolute after:top-1 after:left-1 after:w-5 after:h-5 after:rounded-full after:bg-white after:transition peer-checked:after:translate-x-5" />
          </label>

          <button onClick={onSignOut} className="w-full lg:w-auto mt-8 rounded-xl border border-neutral-200 px-6 py-3 font-semibold">Sign out</button>
        </>
      )}
      </div>

      <p className="mt-16 lg:col-span-2 lg:self-end text-sm text-neutral-400">Demo account: saved only in this browser.</p>
    </section>
  )
}