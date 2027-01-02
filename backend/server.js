import dns from 'node:dns'
dns.setServers(['8.8.8.8', '1.1.1.1'])
import { timingSafeEqual } from 'node:crypto'
import express from 'express'
import mongoose from 'mongoose'
import Product from './models/Product.js'
import orders from './routes/orders.js'
import adminOrders from './routes/adminOrders.js'

const { PORT = 5000, MONGODB_URI, ADMIN_KEY } = process.env
if (!MONGODB_URI || !ADMIN_KEY || ADMIN_KEY.length < 8) {
  console.error('Add MONGODB_URI and ADMIN_KEY (8 characters or more) to backend/.env')
  process.exit(1)
}

const app = express()
app.use(express.json())
app.use('/api/orders', orders)

// Only requests that send the admin password may change anything
const requireAdmin = (req, res, next) => {
  const given = Buffer.from(req.get('x-admin-key') || '')
  const real = Buffer.from(ADMIN_KEY)
  if (given.length === real.length && timingSafeEqual(given, real)) return next()
  res.status(401).json({ message: 'Wrong admin password' })
}

// Only these fields can be saved
const fields = ({ name, category, price, oldPrice, detail, colours } = {}) => ({ name, category, price, oldPrice, detail, colours })
const notFound = res => res.status(404).json({ message: 'Product not found' })

app.get('/', (req, res) => res.json({ message: 'Welcome to NOCTRIX API' }))
app.get('/api/products', async (req, res) => res.json(await Product.find().sort('_id')))
app.get('/api/admin/check', requireAdmin, (req, res) => res.json({ ok: true }))
app.use('/api/admin/orders', requireAdmin, adminOrders)

app.post('/api/products', requireAdmin, async (req, res) => {
  res.status(201).json(await Product.create(fields(req.body)))
})
app.put('/api/products/:id', requireAdmin, async (req, res) => {
  const product = await Product.findById(req.params.id)
  if (!product) return notFound(res)
  product.set(fields(req.body))
  res.json(await product.save())
})
// Changes the stock of one size, used by the inventory page
app.patch('/api/products/:id/stock', requireAdmin, async (req, res) => {
  const { colour, size, stock } = req.body || {}
  if (!Number.isInteger(stock) || stock < 0) return res.status(400).json({ message: 'Stock must be 0 or more' })
  const product = await Product.findById(req.params.id)
  const found = product?.colours.find(c => c.name === colour)
  if (!found || !found.stock.has(String(size))) return notFound(res)
  found.stock.set(String(size), stock)
  await product.save()
  res.json({ ok: true })
})
app.delete('/api/products/:id', requireAdmin, async (req, res) => {
  if (!await Product.findByIdAndDelete(req.params.id)) return notFound(res)
  res.json({ ok: true })
})

app.use((error, req, res, next) => {
  const bad = ['ValidationError', 'CastError'].includes(error.name)
  if (!bad) console.error(error)
  res.status(bad ? 400 : 500).json({ message: bad ? error.message : 'Server error' })
})

try {
  await mongoose.connect(MONGODB_URI)
  console.log('MongoDB connected')
  app.listen(PORT, () => console.log(`NOCTRIX API running on port ${PORT}`))
} catch (error) {
  console.error('MongoDB connection failed:', error.message)
  process.exit(1)
}