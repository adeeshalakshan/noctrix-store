import { useEffect, useState } from 'react'
import { CATEGORIES, rs, loadProducts } from '../data/store'
import AdminOrders from '../components/AdminOrders'
import AdminDashboard from '../components/AdminDashboard'
import AdminInventory from '../components/AdminInventory'

const FIELD = 'w-full border border-neutral-300 rounded-lg px-3 py-2'
const BUTTON = 'rounded-lg bg-black text-white px-5 py-2 font-semibold'
const SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL']
const newColour = () => ({ name: '', images: '', stock: {} })
const newProduct = () => ({ name: '', category: CATEGORIES[0], price: '', oldPrice: '', detail: '', colours: [newColour()] })

export default function Admin() {
  const [key, setKey] = useState(() => sessionStorage.getItem('nx-admin') || '')
  const [products, setProducts] = useState(null) // null = not signed in
  const [form, setForm] = useState(null)         // null = showing the list
  const [message, setMessage] = useState('')
  const [tab, setTab] = useState('dashboard')

  // Calls the API with the admin password
  const api = async (url, method = 'GET', body, password = key) => {
    const res = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json', 'x-admin-key': password },
      body: body && JSON.stringify(body),
    })
    const data = await res.json().catch(() => null)
    if (!res.ok || data === null) throw new Error(data?.message || 'The API is not running')
    return data
  }

  // Runs an action and shows the error if it fails
  const run = async action => {
    setMessage('')
    try { await action() } catch (error) { setMessage(error.message) }
  }

  const signIn = password => run(async () => {
    await api('/api/admin/check', 'GET', undefined, password)
    sessionStorage.setItem('nx-admin', password)
    setKey(password)
    setProducts(await api('/api/products'))
  })
  useEffect(() => { if (key) signIn(key) }, [])

  const refresh = async () => {
    setProducts(await api('/api/products'))
    await loadProducts() // updates the shop pages too
  }

  const edit = p => setForm({
    ...p, oldPrice: p.oldPrice || '', detail: p.detail || '',
    colours: p.colours.map(c => ({ name: c.name, images: c.images.join(', '), stock: c.stock || {} })),
  })

  const save = e => {
    e.preventDefault()
    const colours = form.colours.map(c => ({
      name: c.name.trim(),
      images: c.images.split(',').map(x => x.trim()).filter(Boolean),
      // An empty box means this size is not sold
      stock: Object.fromEntries((form.category === 'Accessories' ? ['One Size'] : SIZES)
        .filter(s => c.stock[s] !== undefined && c.stock[s] !== '').map(s => [s, Number(c.stock[s])])),
    }))
    if (colours.some(c => !Object.keys(c.stock).length)) return setMessage('Give stock for at least one size in every colour')
    const body = { ...form, price: Number(form.price), oldPrice: form.oldPrice ? Number(form.oldPrice) : null, colours }
    run(async () => {
      await api(form._id ? '/api/products/' + form._id : '/api/products', form._id ? 'PUT' : 'POST', body)
      await refresh()
      setForm(null)
    })
  }

  const remove = p => window.confirm(`Delete ${p.name}? This cannot be undone.`) && run(async () => {
    await api('/api/products/' + p._id, 'DELETE')
    await refresh()
  })

  const set = (field, value) => setForm({ ...form, [field]: value })
  const setColour = (n, change) => set('colours', form.colours.map((c, i) => (i === n ? { ...c, ...change } : c)))
  const error = message && <p role="alert" className="my-4 text-red-600">{message}</p>

  if (!products) return (
    <form onSubmit={e => { e.preventDefault(); signIn(new FormData(e.target).get('password')) }} className="max-w-sm mx-auto px-5 py-20">
      <h1 className="text-3xl font-bold uppercase">Admin</h1>
      <input name="password" type="password" required placeholder="Admin password" aria-label="Admin password" className={FIELD + ' mt-6'} />
      <button className={BUTTON + ' w-full mt-3'}>Sign in</button>
      {error}
    </form>
  )

  if (form) return (
    <form onSubmit={save} className="max-w-2xl mx-auto px-5 py-8 space-y-4">
      <h1 className="text-2xl font-bold uppercase">{form._id ? 'Edit product' : 'Add product'}</h1>
      <label className="block">Name<input required value={form.name} onChange={e => set('name', e.target.value)} className={FIELD} /></label>
      <label className="block">Category
        <select value={form.category} onChange={e => set('category', e.target.value)} className={FIELD + ' bg-white'}>
          {CATEGORIES.map(c => <option key={c}>{c}</option>)}
        </select>
      </label>
      <div className="grid grid-cols-2 gap-3">
        <label>Price (LKR)<input required type="number" min="0" value={form.price} onChange={e => set('price', e.target.value)} className={FIELD} /></label>
        <label>Old price (for a sale)<input type="number" min="0" value={form.oldPrice} onChange={e => set('oldPrice', e.target.value)} className={FIELD} /></label>
      </div>
      <label className="block">Detail (material, weight)<input value={form.detail} onChange={e => set('detail', e.target.value)} className={FIELD} /></label>

      {form.colours.map((c, n) => (
        <fieldset key={n} className="border border-neutral-300 rounded-xl p-4 space-y-3">
          <legend className="px-2 font-bold">Colour {n + 1}</legend>
          <label className="block">Colour name<input required value={c.name} onChange={e => setColour(n, { name: e.target.value })} className={FIELD} /></label>
          <label className="block">Photos (names in assets, or https links, with commas)
            <input value={c.images} onChange={e => setColour(n, { images: e.target.value })} placeholder="tee, tee2" className={FIELD} />
          </label>
          <p>Stock</p>
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
            {(form.category === 'Accessories' ? ['One Size'] : SIZES).map(s => (
              <label key={s} className="text-sm">{s}
                <input type="number" min="0" value={c.stock[s] ?? ''} onChange={e => setColour(n, { stock: { ...c.stock, [s]: e.target.value } })} className={FIELD} />
              </label>
            ))}
          </div>
          {form.colours.length > 1 && <button type="button" onClick={() => set('colours', form.colours.filter((_, i) => i !== n))} className="text-red-600 underline">Remove colour</button>}
        </fieldset>
      ))}
      <button type="button" onClick={() => set('colours', [...form.colours, newColour()])} className="underline font-semibold">+ Add colour</button>

      {error}
      <div className="flex gap-3">
        <button className={BUTTON}>Save product</button>
        <button type="button" onClick={() => { setForm(null); setMessage('') }} className="px-5 py-2">Cancel</button>
      </div>
    </form>
  )

  const tabs = (
    <div className="flex gap-5 mb-6 border-b border-neutral-200 overflow-x-auto">
      {['dashboard', 'products', 'inventory', 'orders'].map(t => (
        <button key={t} onClick={() => { setTab(t); setMessage('') }} className={'pb-2 uppercase font-semibold border-b-2 ' + (tab === t ? 'border-black' : 'border-transparent text-neutral-500')}>{t}</button>
      ))}
    </div>
  )

  if (tab !== 'products') return (
    <div className="max-w-2xl mx-auto px-5 py-8">
      {tabs}
      {tab === 'dashboard' && <AdminDashboard api={api} />}
      {tab === 'inventory' && <AdminInventory api={api} products={products} onStockChange={refresh} />}
      {tab === 'orders' && <AdminOrders api={api} onStockChange={refresh} />}
    </div>
  )

  return (
    <div className="max-w-2xl mx-auto px-5 py-8">
      {tabs}
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold uppercase">Products ({products.length})</h1>
        <button onClick={() => { setForm(newProduct()); setMessage('') }} className={BUTTON}>Add product</button>
      </div>
      {error}
      <ul className="mt-6 divide-y divide-neutral-200">
        {products.map(p => (
          <li key={p._id} className="flex items-center justify-between gap-3 py-3">
            <div>
              <p className="font-bold">{p.name}</p>
              <p className="text-sm text-neutral-500">{p.category} · {rs(p.price)} · {p.colours.map(c => c.name).join(', ')}</p>
            </div>
            <div className="flex gap-4 shrink-0">
              <button onClick={() => { edit(p); setMessage('') }} className="underline">Edit</button>
              <button onClick={() => remove(p)} className="underline text-red-600">Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}