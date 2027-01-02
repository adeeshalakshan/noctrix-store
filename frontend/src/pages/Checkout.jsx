import { useState } from 'react'
import { Link } from 'react-router-dom'
import Icon from '../components/Icon'
import { rs, BRAND, COUPON, FREE_SHIPPING_OVER } from '../data/store'
import { useStore } from '../context/Store'

const DISTRICTS = ['Ampara', 'Anuradhapura', 'Badulla', 'Batticaloa', 'Colombo', 'Galle', 'Gampaha', 'Hambantota', 'Jaffna', 'Kalutara', 'Kandy', 'Kegalle', 'Kilinochchi', 'Kurunegala', 'Mannar', 'Matale', 'Matara', 'Monaragala', 'Mullaitivu', 'Nuwara Eliya', 'Polonnaruwa', 'Puttalam', 'Ratnapura', 'Trincomalee', 'Vavuniya']
const METHODS = [
  ['card', 'Card payment (PayHere)', 'You will enter your card details on PayHere’s secure page.'],
  ['cod', 'Cash on Delivery', 'Pay when your order arrives.'],
  ['bank', 'Bank Transfer', 'We will send the bank details after you order.'],
]
const field = 'w-full h-14 px-3 border border-neutral-300 rounded-xl bg-white outline-none focus:border-black'

export default function Checkout() {
  const { lines, count, subtotal, setQty } = useStore()
  const [summary, setSummary] = useState(true)
  const [method, setMethod] = useState('cod')
  const [code, setCode] = useState('')
  const [applied, setApplied] = useState('')
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const [order, setOrder] = useState(null)

  const discount = applied === COUPON.code ? subtotal * COUPON.rate : 0
  const total = subtotal - discount
  const apply = () => {
    const value = code.trim().toUpperCase()
    setApplied(value === COUPON.code ? value : '')
    setMessage(value === COUPON.code ? 'Discount applied.' : 'That code is not valid.')
  }

  const placeOrder = async e => {
    e.preventDefault()
    setError('')
    if (method === 'card') return setError('Card payment is coming soon. Choose another method.')
    const customer = Object.fromEntries(new FormData(e.target))
    setBusy(true)
    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ items: lines.map(({ id, size, qty }) => ({ id, size, qty })), customer, method, coupon: applied }),
      })
      const data = await res.json().catch(() => null)
      if (!res.ok || !data) return setError(data?.message || 'Orders cannot be sent right now.')
      setOrder(data)
      lines.forEach(l => setQty(l.id, l.size, 0)) // empty the cart
    } catch {
      setError('Orders cannot be sent right now.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="fixed inset-0 z-[45] bg-white overflow-y-auto">
      <header className="max-w-xl mx-auto flex justify-between items-center px-5 py-6">
        <Link to="/" className="text-2xl font-bold uppercase">{BRAND}</Link>
        <Link to="/cart" aria-label="Back to cart"><Icon name="bag" className="w-7 h-7" /></Link>
      </header>

      {order ? (
        <div role="status" className="max-w-xl mx-auto px-5 py-16 text-center">
          <h1 className="text-3xl font-bold uppercase">Thank you!</h1>
          <p className="mt-4">Your order <b>#{order.number}</b> is received.</p>
          <p className="mt-2 text-xl font-bold">{rs(order.total)}</p>
          <Link to="/shop" className="inline-block mt-8 underline">Continue shopping</Link>
        </div>
      ) : !lines.length ? <p className="text-center py-16">Your cart is empty. <Link to="/shop" className="underline">Go to shop</Link></p> : (
        <>
          <section className="bg-neutral-100 py-6">
            <div className="max-w-xl mx-auto px-5">
              <button onClick={() => setSummary(!summary)} aria-expanded={summary} className="w-full flex justify-between items-center">
                <span>Order summary {summary ? '⌃' : '⌄'}</span><b className="text-xl">{rs(total)}</b>
              </button>
              {summary && (
                <div className="mt-6 space-y-5">
                  {lines.map(({ id, size, qty, product: p }) => (
                    <div key={id + size} className="flex items-center gap-4">
                      <div className="relative shrink-0">
                        <img src={p.image} alt={p.name} className="w-20 h-20 object-contain bg-white border border-neutral-200 rounded-xl p-1" />
                        <span className="absolute -top-2 -right-2 bg-black text-white text-sm rounded-lg min-w-6 h-6 grid place-items-center">{qty}</span>
                      </div>
                      <div className="flex-1"><p>{p.name}</p><p className="text-sm text-neutral-500">{p.color} / {size}</p></div>
                      <p>{rs(p.price * qty)}</p>
                    </div>
                  ))}
                  <div className="flex gap-2">
                    <input value={code} onChange={e => setCode(e.target.value)} placeholder="Discount code" className={field + ' min-w-0'} />
                    <button type="button" onClick={apply} className="px-5 border border-neutral-300 rounded-xl bg-white font-bold">Apply</button>
                  </div>
                  {message && <p role="status" className="text-sm">{message}</p>}
                </div>
              )}
              <div className="mt-6 space-y-2">
                {!!discount && <p className="flex justify-between text-green-700"><span>Discount</span><span>−{rs(discount)}</span></p>}
                <p className="flex justify-between text-sm"><span>Delivery</span><span>{subtotal >= FREE_SHIPPING_OVER ? 'Free' : 'Confirmed after order'}</span></p>
                <p className="flex justify-between text-2xl font-bold"><span>Total</span><span>{rs(total)}</span></p>
              </div>
            </div>
          </section>

          <form onSubmit={placeOrder} className="max-w-xl mx-auto px-5 py-8 space-y-4">
            <div className="flex justify-between items-center"><h2 className="text-2xl font-bold">Contact</h2><Link to="/profile" className="underline">Sign in</Link></div>
            <input name="email" required type="email" autoComplete="email" placeholder="Email" className={field} />
            <input name="phone" required type="tel" autoComplete="tel" pattern="[0-9+ ]{9,15}" placeholder="Mobile number" className={field} />
            <label className="flex items-center gap-3"><input type="checkbox" className="w-5 h-5 accent-black" />Email me with news and offers</label>

            <h2 className="text-2xl font-bold pt-6">Delivery address</h2>
            <input disabled value="Sri Lanka" aria-label="Country" className={field + ' text-neutral-500'} />
            <div className="grid grid-cols-2 gap-3">
              <input name="firstName" required autoComplete="given-name" placeholder="First name" className={field} />
              <input name="lastName" required autoComplete="family-name" placeholder="Last name" className={field} />
            </div>
            <input name="address" required autoComplete="street-address" placeholder="Address" className={field} />
            <input name="apartment" placeholder="Apartment, suite, etc. (optional)" className={field} />
            <input name="city" required autoComplete="address-level2" placeholder="City" className={field} />
            <select name="district" required defaultValue="" aria-label="District" className={field}>
              <option value="" disabled>District</option>
              {DISTRICTS.map(d => <option key={d}>{d}</option>)}
            </select>
            <input name="postalCode" autoComplete="postal-code" placeholder="Postal code (optional)" className={field} />

            <h2 className="text-2xl font-bold pt-6">Payment</h2>
            <p className="text-neutral-500">Choose how you want to pay.</p>
            <div className="border border-neutral-300 rounded-xl divide-y divide-neutral-300 overflow-hidden">
              {METHODS.map(([key, label, help]) => (
                <label key={key} className={'flex gap-3 p-4 ' + (method === key ? 'bg-neutral-100' : '')}>
                  <input type="radio" name="method" checked={method === key} onChange={() => setMethod(key)} className="w-5 h-5 accent-black" />
                  <span><b>{label}</b>{method === key && <span className="block text-sm text-neutral-600 mt-1">{help}</span>}</span>
                </label>
              ))}
            </div>

            <button disabled={busy} className="w-full h-14 mt-4 bg-black text-white rounded-xl font-bold text-lg disabled:opacity-50">{busy ? 'Sending…' : 'Place order'}</button>
            {error && <p role="alert" className="text-red-600">{error}</p>}
            <p className="text-sm underline pt-4">Terms and policies · {count} item(s)</p>
          </form>
        </>
      )}
    </div>
  )
}