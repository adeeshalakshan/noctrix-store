import mongoose from 'mongoose'

const text = { type: String, required: true, trim: true, maxlength: 200 }
const optional = { type: String, trim: true, maxlength: 200 }

const orderSchema = new mongoose.Schema({
  items: [{ _id: false, product: mongoose.Schema.Types.ObjectId, name: String, colour: String, size: String, qty: Number, price: Number }],
  customer: {
    email: text, phone: text, firstName: text, lastName: text,
    address: text, apartment: optional, city: text, district: text, postalCode: optional,
  },
  method: { type: String, required: true, enum: ['cod', 'bank'] },
  subtotal: Number,
  discount: Number,
  total: Number,
  status: { type: String, enum: ['New', 'Confirmed', 'Sent', 'Delivered', 'Cancelled'], default: 'New' },
}, { timestamps: true })

export default mongoose.model('Order', orderSchema)