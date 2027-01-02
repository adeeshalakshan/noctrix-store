import { useState } from 'react'

const LOW = 3
const ORDER = ['XS', 'S', 'M', 'L', 'XL', 'XXL', 'One Size']

export default function AdminInventory({ api, products, onStockChange }) {
  const [lowOnly, setLowOnly] = useState(false)
  const [message, setMessage] = useState('')

  const rows = products.flatMap(p => p.colours.flatMap(c =>
    Object.entries(c.stock || {})
      .sort((a, b) => ORDER.indexOf(a[0]) - ORDER.indexOf(b[0]))
      .map(([size, stock]) => ({ id: p._id, name: p.name, colour: c.name, size, stock }))))
  const low = rows.filter(r => r.stock <= LOW)

  const save = async (row, value) => {
    const stock = Number(value)
    if (value === '' || stock === row.stock) return
    setMessage('')
    try {
      await api(`/api/products/${row.id}/stock`, 'PATCH', { colour: row.colour, size: row.size, stock })
      await onStockChange()
      setMessage(`Saved: ${row.name}, ${row.colour}, ${row.size} = ${stock}`)
    } catch (error) { setMessage(error.message) }
  }

  return (
    <>
      <div className="flex justify-between items-center gap-3">
        <h1 className="text-2xl font-bold uppercase">Inventory</h1>
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" checked={lowOnly} onChange={e => setLowOnly(e.target.checked)} className="accent-black" />
          Low stock only ({low.length})
        </label>
      </div>
      <p className="text-sm text-neutral-500 mt-2">Type a new number, then press Enter or click outside the box.</p>
      {message && <p role="status" className="mt-3 text-sm">{message}</p>}
      <ul className="mt-4 divide-y divide-neutral-200">
        {(lowOnly ? low : rows).map(r => (
          <li key={r.id + r.colour + r.size} className="flex items-center justify-between gap-3 py-2">
            <div>
              <p className="font-semibold">{r.name}</p>
              <p className="text-sm text-neutral-500">{r.colour} · {r.size}</p>
            </div>
            <div className="flex items-center gap-3">
              {r.stock <= LOW && <span className="text-sm text-red-600">{r.stock ? 'Low' : 'Sold out'}</span>}
              <input key={r.stock} type="number" min="0" defaultValue={r.stock} aria-label={`Stock ${r.name} ${r.colour} ${r.size}`}
                onBlur={e => save(r, e.target.value)} onKeyDown={e => e.key === 'Enter' && e.target.blur()}
                className="w-20 border border-neutral-300 rounded-lg px-3 py-1" />
            </div>
          </li>
        ))}
      </ul>
    </>
  )
}