import mongoose from 'mongoose'

// One product holds all of its colours
const colourSchema = new mongoose.Schema({
  name: { type: String, required: true },
  images: [String],
  stock: { type: Map, of: { type: Number, min: 0 } }, // { S: 5, M: 8 }
}, { _id: false })

const productSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  category: { type: String, required: true, enum: ['Tees', 'Hoodies', 'Pants', 'Accessories'] },
  price: { type: Number, required: true, min: 0 },
  oldPrice: { type: Number, min: 0 },
  detail: String,
    colours: {
    type: [colourSchema],
    validate: [v => v.length > 0 && new Set(v.map(c => c.name)).size === v.length, 'Add at least one colour, each with a different name'],
  },
}, { timestamps: true })

export default mongoose.model('Product', productSchema)