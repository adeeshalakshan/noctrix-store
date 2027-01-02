import { useEffect } from 'react'
import { Routes, Route, Link, useLocation } from 'react-router-dom'
import { FaRegCircleUser } from 'react-icons/fa6'
import { BRAND } from './data/store'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import CartDrawer from './components/CartDrawer'
import Home from './pages/Home'
import Shop from './pages/Shop'
import ProductDetails from './pages/ProductDetails'
import Cart from './pages/Cart'
import Checkout from './pages/Checkout'
import Profile from './pages/Profile'
import Policy from './pages/Policy'
import Admin from './pages/Admin'
import { About, Collections, Contact } from './pages/Pages'

export default function App() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  // Account and admin pages have a small header, without the shop navbar and footer
  const plain = pathname === '/profile' || pathname === '/admin'
  return (
    <>
      {plain ? (
        <header className="max-w-[1500px] mx-auto px-5 pt-8 flex items-center justify-between">
          <Link to="/" className="text-2xl font-bold uppercase">{BRAND}</Link>
          <FaRegCircleUser className="text-3xl text-neutral-500" aria-hidden="true" />
        </header>
      ) : <Navbar />}
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/wishlist" element={<Shop wishlistOnly />} />
          <Route path="/product/:id" element={<ProductDetails />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/collections" element={<Collections />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/policy/:page" element={<Policy />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      {!plain && <Footer />}
      <CartDrawer />
    </>
  )
}