import { useEffect, useState } from 'react'
import { rs } from '../data/store'

export default function AdminDashboard({ api }) {
  const [data, setData] = useState(null)
  const [message, setMessage] = useState('')

  useEffect(() => { api('/api/admin/orders/stats').then(setData).catch(e => setMessage(e.message)) }, [])

  if (message) return <p role="alert" className="text-red-600">{message}</p>
  if (!data) return <p>Loading…</p>

  const highest = Math.max(1, ...data.days.map(d => d.total))
  const cards = [['Sales', rs(data.sales)], ['Delivered', rs(data.delivered)], ['Orders', data.orders], ['Items sold', data.items]]

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-2 gap-3">
        {cards.map(([label, value]) => (
          <div key={label} className="border border-neutral-300 rounded-xl p-4">
            <p className="text-sm text-neutral-500">{label}</p>
            <p className="text-xl font-bold">{value}</p>
          </div>
        ))}
      </div>

      <section>
        <h2 className="font-bold uppercase mb-3">Last 7 days</h2>
        <div className="space-y-2 text-sm">
          {data.days.map(d => (
            <div key={d.date} className="flex items-center gap-3">
              <span className="w-12 shrink-0">{d.date.slice(5)}</span>
              <span className="flex-1 bg-neutral-100 rounded"><span className="block h-4 bg-black rounded" style={{ width: `${(d.total / highest) * 100}%` }} /></span>
              <span className="w-24 shrink-0 text-right">{rs(d.total)}</span>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="font-bold uppercase mb-3">Best sellers</h2>
        {!data.top.length ? <p>No sales yet.</p> : data.top.map(([name, qty]) => (
          <p key={name} className="flex justify-between py-1 border-b border-neutral-100"><span>{name}</span><b>{qty}</b></p>
        ))}
      </section>

      <section>
        <h2 className="font-bold uppercase mb-3">Order status</h2>
        <div className="flex flex-wrap gap-2 text-sm">
          {Object.entries(data.status).map(([name, n]) => <span key={name} className="border border-neutral-300 rounded-full px-3 py-1">{name}: <b>{n}</b></span>)}
        </div>
      </section>
    </div>
  )
}
