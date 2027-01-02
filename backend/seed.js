import dns from 'node:dns'
dns.setServers(['8.8.8.8', '1.1.1.1'])

import mongoose from 'mongoose'
import Product from './models/Product.js'

// Sample stock: 10 of each size. Change it to your real stock later.
const stock = (sizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL']) => Object.fromEntries(sizes.map(s => [s, 10]))
const colour = (name, images, sizes) => ({ name, images, stock: stock(sizes) })

// images = photo names in frontend/src/assets
const products = [
  { name: 'Essential Tee', category: 'Tees', price: 3990, detail: '240 GSM', colours: [colour('Black', ['tee', 'tee2'])] },
  { name: 'Signature Tee', category: 'Tees', price: 3990, detail: '240 GSM', colours: [colour('White', ['whitetee', 'whitetee2'])] },
  { name: 'Core Hoodie', category: 'Hoodies', price: 8990, detail: '420 GSM', colours: [colour('Black', ['hoodie'])] },
  { name: 'Cargo Pants', category: 'Pants', price: 7990, detail: 'Ripstop', colours: [colour('Black', ['cargo', 'cargo2', 'cargo3'])] },
  { name: 'Zip Hoodie', category: 'Hoodies', price: 9990, detail: '420 GSM', colours: [
    colour('Black', ['ziphoodieblack', 'ziphoodieblack2']),
    colour('Grey', ['ziphoodiegrey', 'ziphoodiegrey2']),
  ] },
  { name: 'Long Sleeve Tee', category: 'Tees', price: 4990, detail: '240 GSM', colours: [colour('Blue', ['longsleeve'])] },
  { name: 'Signature Cap', category: 'Accessories', price: 2990, detail: 'Twill', colours: [colour('Black', ['cap'], ['One Size'])] },
]

try {
  await mongoose.connect(process.env.MONGODB_URI)
  const count = await Product.countDocuments()
  if (count) console.log(`Nothing added: the database already has ${count} products`)
  else console.log(`Added ${(await Product.insertMany(products)).length} products`)
} catch (error) {
  console.error('Failed:', error.message)
  process.exitCode = 1
} finally {
  await mongoose.disconnect()
}