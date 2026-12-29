import tee from '../assets/tee.jpg'
import whitetee from '../assets/whitetee.jpg'
import hoodie from '../assets/hoodie.jpg'
import ziphoodie from '../assets/ziphoodie.jpg'
import cargo from '../assets/cargo.jpg'
import longsleeve from '../assets/longsleeve.jpg'
import cap from '../assets/cap.jpg'

// Change your shop details here
export const BRAND = 'NOCTRIX'
export const PHONE = '07X XXX XXXX'
export const EMAIL = 'your@email.com'
export const ADDRESS = 'Your shop address, Sri Lanka'
export const COUPON = { code: 'WELCOME10', rate: 0.1 }
export const FREE_SHIPPING_OVER = 10000
export const RETURN_DAYS = 7

export const CATEGORIES = ['Tees', 'Hoodies', 'Pants', 'Accessories']

const sizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL']
// Sample products. Later these come from MongoDB.
export const PRODUCTS = [
  { id: 1, name: 'Essential Tee', category: 'Tees', price: 3990, color: 'Black', detail: '240 GSM', image: tee, sizes, isNew: true },
  { id: 2, name: 'Signature Tee', category: 'Tees', price: 3990, color: 'White', detail: '240 GSM', image: whitetee, sizes },
  { id: 3, name: 'Core Hoodie', category: 'Hoodies', price: 8990, color: 'Black', detail: '420 GSM', image: hoodie, sizes },
  { id: 4, name: 'Cargo Pants', category: 'Pants', price: 7990, color: 'Black', detail: 'Ripstop', image: cargo, sizes },
  { id: 5, name: 'Zip Hoodie', category: 'Hoodies', price: 9990, color: 'Washed Black', detail: '420 GSM', image: ziphoodie, sizes },
  { id: 6, name: 'Long Sleeve Tee', category: 'Tees', price: 4990, color: 'Black', detail: '240 GSM', image: longsleeve, sizes },
  { id: 7, name: 'Signature Cap', category: 'Accessories', price: 2990, color: 'Black', detail: 'Twill', image: cap, sizes: ['One Size'] },
]

export const rs = n => 'LKR ' + Math.round(n).toLocaleString('en-LK')
