import { useState } from 'react'
import { FaInstagram, FaYoutube, FaTiktok } from 'react-icons/fa6'
import { PaymentIcon } from 'react-svg-credit-card-payment-icons'
import { BRAND } from '../data/store'
import wordmarkDark from '../assets/wordmark-dark.png'
import { Link } from 'react-router-dom'

const POLICIES = ['Terms', 'Shipping', 'Refund', 'Privacy']
// Paste your page links between the quotes
const SOCIAL = [['Instagram', FaInstagram, ''], ['YouTube', FaYoutube, ''], ['TikTok', FaTiktok, '']]
const CARDS = ['Visa', 'Mastercard', 'Amex']

export default function Footer() {
  const [done, setDone] = useState(false)
  return (
    <footer className="bg-white text-black pt-16 md:pt-24 pb-4 overflow-hidden">
      <div className="text-center px-6">
        <h2 className="text-4xl md:text-6xl font-bold uppercase leading-[1.2]">Not made for everyone.</h2>
        <p className="mt-6 text-lg md:text-xl uppercase leading-snug max-w-xl mx-auto">Join our email list to find out about the new drop and never miss it again</p>
        {done ? <p className="mt-12">Thanks! (Demo only: emails are not saved yet.)</p> : (
          <form onSubmit={e => { e.preventDefault(); setDone(true) }} className="flex max-w-xl mx-auto mt-12 border border-black">
            <input required type="email" placeholder="Your Email" className="min-w-0 flex-1 px-3 h-14 text-lg outline-none" />
            <button className="bg-black text-white px-6 font-bold uppercase">Subscribe</button>
          </form>
        )}
      </div>

      <div className="mt-24 md:mt-28 px-6 md:px-8 flex flex-col md:flex-row items-center md:justify-between gap-10">
        <ul className="flex flex-col md:flex-row items-center gap-3 md:gap-4 text-2xl md:text-3xl font-bold uppercase">{POLICIES.map(x => <li key={x}><Link to={'/policy/' + x.toLowerCase()}>{x}</Link></li>)}</ul>
        <div className="flex gap-7 text-3xl">
          {SOCIAL.map(([name, Logo, url]) => url
            ? <a key={name} href={url} target="_blank" rel="noreferrer" aria-label={name}><Logo /></a>
            : <span key={name} role="img" aria-label={name}><Logo /></span>)}
        </div>
      </div>

      <div className="flex justify-center gap-5 mt-12 text-5xl">
          {CARDS.map(type => <PaymentIcon key={type} type={type} format="flatRounded" width={48} />)}
      </div>

      <img src={wordmarkDark} alt={BRAND} className="block w-[92%] mx-auto mt-12" />      <p className="text-center text-sm mt-3">© {new Date().getFullYear()} {BRAND}</p>
    </footer>
  )
}