import express from 'express'
import mongoose from 'mongoose'
import Product from '../models/Product.js'
import Order from '../models/Order.js'

const COUPON = { code: 'SAVE10', rate: 0.1 } // same as the frontend

class OrderError extends Error {}
const router = express.Router()

// Prices and stock always come from the database, never from the browser
router.post('/', async (req, res) => {
  const { items, customer, method, coupon } = req.body || {}
  if (method === 'card') return res.status(400).json({ message: 'Card payment is coming soon. Choose another method.' })
  if (!Array.isArray(items) || !items.length || items.length > 20) return res.status(400).json({ message: 'Your cart is empty' })

  let order
  try {
    // A transaction: the stock and the order are saved together, or not at all
    await mongoose.connection.transaction(async session => {
      const lines = []
      for (const { id, size, qty } of items) {
        const [productId, ...rest] = String(id).split('-')
        const colourName = rest.join('-')
        const product = mongoose.isValidObjectId(productId) && await Product.findById(productId).session(session)
        const colour = product && product.colours.find(c => c.name === colourName)
        if (!colour || !Number.isInteger(qty) || qty < 1 || qty > 10) {
          throw new OrderError('An item in your cart is not available. Remove it and add it again.')
        }
        const left = colour.stock.get(String(size)) ?? 0
        if (left < qty) throw new OrderError(`Only ${left} left: ${product.name}, ${colourName}, ${size}`)
        colour.stock.set(String(size), left - qty)
        await product.save({ session })
        lines.push({ product: product._id, name: product.name, colour: colourName, size, qty, price: product.price })
      }
      const subtotal = lines.reduce((sum, l) => sum + l.price * l.qty, 0)
      const discount = coupon === COUPON.code ? Math.round(subtotal * COUPON.rate) : 0
      ;[order] = await Order.create([{ items: lines, customer, method, subtotal, discount, total: subtotal - discount }], { session })
    })
  } catch (error) {
    if (error instanceof OrderError) return res.status(400).json({ message: error.message })
    throw error
  }
  res.status(201).json({ number: String(order._id).slice(-6).toUpperCase(), total: order.total })
})

export default router