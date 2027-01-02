// Change your shop details here
export const BRAND = 'NOCTRIX'
export const PHONE = '07X XXX XXXX'
export const EMAIL = 'your@email.com'
export const ADDRESS = 'Your shop address, Sri Lanka'
export const COUPON = { code: 'SAVE10', rate: 0.1 }
export const FREE_SHIPPING_OVER = 10000
export const RETURN_DAYS = 7

export const CATEGORIES = ['Tees', 'Hoodies', 'Pants', 'Accessories']

// Finds tee, tee2, tee3 (jpg, png or webp) in src/assets. Missing files are skipped.
const files = import.meta.glob('../assets/*.{jpg,png,webp}', { eager: true, import: 'default' })
const find = file => ['jpg', 'png', 'webp'].map(type => files[`../assets/${file}.${type}`]).find(Boolean)
const photos = name => {
  const images = [name, name + '2', name + '3'].map(find).filter(Boolean)
  return { image: images[0], images }
}

const sizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL']
// Sample products, used only when the API is not running.
// Products with the same group are colour options of each other.
export let PRODUCTS = [
  { id: 1, name: 'Essential Tee', category: 'Tees', price: 3990, color: 'Black', detail: '240 GSM', ...photos('tee'), sizes, isNew: true },
  { id: 2, name: 'Signature Tee', category: 'Tees', price: 3990, color: 'White', detail: '240 GSM', ...photos('whitetee'), sizes },
  { id: 3, name: 'Core Hoodie', category: 'Hoodies', price: 8990, color: 'Black', detail: '420 GSM', ...photos('hoodie'), sizes },
  { id: 4, name: 'Cargo Pants', category: 'Pants', price: 7990, color: 'Black', detail: 'Ripstop', ...photos('cargo'), sizes },
  { id: 5, name: 'Zip Hoodie', category: 'Hoodies', group: 'ziphoodie', price: 9990, color: 'Black', detail: '420 GSM', ...photos('ziphoodieblack'), sizes },
  { id: 8, name: 'Zip Hoodie', category: 'Hoodies', group: 'ziphoodie', price: 9990, color: 'Grey', detail: '420 GSM', ...photos('ziphoodiegrey'), sizes },
  { id: 6, name: 'Long Sleeve Tee', category: 'Tees', price: 4990, color: 'Blue', detail: '240 GSM', ...photos('longsleeve'), sizes },
  { id: 7, name: 'Signature Cap', category: 'Accessories', price: 2990, color: 'Black', detail: 'Twill', ...photos('cap'), sizes: ['One Size'] },
]

export const rs = n => 'LKR ' + Math.round(n).toLocaleString('en-LK')

// The sample products have no stock numbers, so they always count as available
export const stockOf = (p, size) => (p.stock ? p.stock[size] ?? 0 : Infinity)
export const soldOut = p => !p.sizes.some(s => stockOf(p, s) > 0)

// Replaces the sample list with the products in the database.
// If the API is not running, the sample list above stays.
export async function loadProducts() {
  try {
    const res = await fetch('/api/products', { signal: AbortSignal.timeout(4000) })
    if (!res.ok) return
    const list = (await res.json()).flatMap(p => p.colours.map(c => {
      const images = c.images.map(x => (x.startsWith('https://') ? x : find(x))).filter(Boolean)
      return {
        id: `${p._id}-${c.name}`,
        group: p.colours.length > 1 ? p._id : undefined,
        name: p.name, category: p.category, price: p.price, oldPrice: p.oldPrice, detail: p.detail,
        color: c.name, sizes: Object.keys(c.stock || {}), stock: c.stock || {}, image: images[0], images,
      }
    }))
    if (list.length) PRODUCTS = list
  } catch { /* keep the sample list */ }
}