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
  const { lines, count, subtotal } = useStore()
  const [summary, setSummary] = useState(true)
  const [method, setMethod] = useState('card')
  const [code, setCode] = useState('')
  const [applied, setApplied] = useState('')
  const [message, setMessage] = useState('')

  const discount = applied === COUPON.code ? subtotal * COUPON.rate : 0
  const total = subtotal - discount
  const apply = () => {
    const value = code.trim().toUpperCase()
    setApplied(value === COUPON.code ? value : '')
    setMessage(value === COUPON.code ? 'Discount applied.' : 'That code is not valid.')
  }
  const [placed, setPlaced] = useState(false)

  return (
    <div className="fixed inset-0 z-[45] bg-white overflow-y-auto">
      <header className="max-w-xl mx-auto flex justify-between items-center px-5 py-6">
        <Link to="/" className="text-2xl font-bold uppercase">{BRAND}</Link>
        <Link to="/cart" aria-label="Back to cart"><Icon name="bag" className="w-7 h-7" /></Link>
      </header>

      {!lines.length ? <p className="text-center py-16">Your cart is empty. <Link to="/shop" className="underline">Go to shop</Link></p> : (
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
                      <div className="flex-1"><p>{p.name}</p><p className="text-sm text-neutral-500">{size}</p></div>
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

          <form onSubmit={e => { e.preventDefault(); setPlaced(true) }} className="max-w-xl mx-auto px-5 py-8 space-y-4">
            <div className="flex justify-between items-center"><h2 className="text-2xl font-bold">Contact</h2><Link to="/profile" className="underline">Sign in</Link></div>
            <input required type="email" autoComplete="email" placeholder="Email" className={field} />
            <input required type="tel" autoComplete="tel" pattern="[0-9+ ]{9,15}" placeholder="Mobile number" className={field} />
            <label className="flex items-center gap-3"><input type="checkbox" className="w-5 h-5 accent-black" />Email me with news and offers</label>

            <h2 className="text-2xl font-bold pt-6">Delivery address</h2>
            <input disabled value="Sri Lanka" aria-label="Country" className={field + ' text-neutral-500'} />
            <div className="grid grid-cols-2 gap-3">
              <input required autoComplete="given-name" placeholder="First name" className={field} />
              <input required autoComplete="family-name" placeholder="Last name" className={field} />
            </div>
            <input required autoComplete="street-address" placeholder="Address" className={field} />
            <input placeholder="Apartment, suite, etc. (optional)" className={field} />
            <input required autoComplete="address-level2" placeholder="City" className={field} />
            <select required defaultValue="" aria-label="District" className={field}>
              <option value="" disabled>District</option>
              {DISTRICTS.map(d => <option key={d}>{d}</option>)}
            </select>
            <input autoComplete="postal-code" placeholder="Postal code (optional)" className={field} />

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

            <button className="w-full h-14 mt-4 bg-black text-white rounded-xl font-bold text-lg">{method === 'card' ? 'Pay now' : 'Place order'}</button>
            {placed && <p role="status" className="text-amber-700">Demo only: no order was sent and no payment was taken. This will work after the backend and PayHere are connected.</p>}
            <p className="text-sm underline pt-4">Terms and policies · {count} item(s)</p>
          </form>
        </>
      )}
    </div>
  )
}