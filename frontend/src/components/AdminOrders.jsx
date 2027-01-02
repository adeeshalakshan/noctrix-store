import { useEffect, useState } from 'react'
import { rs } from '../data/store'

const STATUSES = ['New', 'Confirmed', 'Sent', 'Delivered', 'Cancelled']
const METHODS = { cod: 'Cash on Delivery', bank: 'Bank Transfer' }

export default function AdminOrders({ api, onStockChange }) {
  const [orders, setOrders] = useState(null) // null = loading
  const [message, setMessage] = useState('')

  const load = async () => {
    setMessage('')
    try { setOrders(await api('/api/admin/orders')) } catch (error) { setMessage(error.message) }
  }
  useEffect(() => { load() }, [])

  const change = async (order, status) => {
    if (status === 'Cancelled' && !window.confirm('Cancel this order? The items go back into stock.')) return
    setMessage('')
    try {
      await api('/api/admin/orders/' + order._id, 'PATCH', { status })
      await load()
      if (status === 'Cancelled') await onStockChange()
    } catch (error) { setMessage(error.message) }
  }

  return (
    <>
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold uppercase">Orders {orders && `(${orders.length})`}</h1>
        <button onClick={load} className="underline">Refresh</button>
      </div>
      {message && <p role="alert" className="my-4 text-red-600">{message}</p>}
      {!orders ? !message && <p className="mt-6">Loading…</p> : !orders.length ? <p className="mt-6">No orders yet.</p> : (
        <ul className="mt-6 space-y-4">
          {orders.map(o => {
            const c = o.customer
            return (
              <li key={o._id} className="border border-neutral-300 rounded-xl p-4 space-y-3">
                <div className="flex justify-between gap-3">
                  <div>
                    <p className="font-bold">#{o._id.slice(-6).toUpperCase()}</p>
                    <p className="text-sm text-neutral-500">{new Date(o.createdAt).toLocaleString()}</p>
                  </div>
                  <select value={o.status} disabled={o.status === 'Cancelled'} onChange={e => change(o, e.target.value)} aria-label="Order status" className="border border-neutral-300 rounded-lg px-3 py-2 bg-white self-start">
                    {STATUSES.map(s => <option key={s}>{s}</option>)}
                  </select>
                </div>
                <div className="text-sm">
                  <p className="font-semibold">{c.firstName} {c.lastName}</p>
                  <p><a href={'tel:' + c.phone} className="underline">{c.phone}</a> · {c.email}</p>
                  <p>{[c.address, c.apartment, c.city, c.district, c.postalCode].filter(Boolean).join(', ')}</p>
                </div>
                <ul className="text-sm border-t border-neutral-200 pt-3">
                  {o.items.map((i, n) => (
                    <li key={n} className="flex justify-between gap-3">
                      <span>{i.qty} × {i.name} ({i.colour}, {i.size})</span><span>{rs(i.price * i.qty)}</span>
                    </li>
                  ))}
                </ul>
                <p className="flex justify-between border-t border-neutral-200 pt-3">
                  <span>{METHODS[o.method]}{!!o.discount && ` · discount ${rs(o.discount)}`}</span><b>{rs(o.total)}</b>
                </p>
              </li>
            )
          })}
        </ul>
      )}
    </>
  )
}