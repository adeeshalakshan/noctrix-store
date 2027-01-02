import express from 'express'
import mongoose from 'mongoose'
import Product from '../models/Product.js'
import Order from '../models/Order.js'

// server.js puts the admin password check in front of these routes
const router = express.Router()

router.get('/', async (req, res) => {
  res.json(await Order.find().sort('-createdAt').limit(100))
})

router.patch('/:id', async (req, res) => {
  const { status } = req.body || {}
  if (!Order.schema.path('status').enumValues.includes(status)) return res.status(400).json({ message: 'Unknown status' })

  let problem
  await mongoose.connection.transaction(async session => {
    problem = undefined
    const order = await Order.findById(req.params.id).session(session)
    if (!order) return void (problem = [404, 'Order not found'])
    if (order.status === 'Cancelled') return void (problem = [400, 'A cancelled order cannot be changed'])
    // A cancelled order puts its items back into stock
    if (status === 'Cancelled') {
      for (const { product: id, colour: colourName, size, qty } of order.items) {
        const product = await Product.findById(id).session(session)
        const colour = product?.colours.find(c => c.name === colourName)
        if (!colour) continue // the product or colour was deleted
        colour.stock.set(size, (colour.stock.get(size) ?? 0) + qty)
        await product.save({ session })
      }
    }
    order.status = status
    await order.save({ session })
  })
  if (problem) return res.status(problem[0]).json({ message: problem[1] })
  res.json({ ok: true })
})

export default router