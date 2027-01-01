import { Link } from 'react-router-dom'
import journey from '../assets/journey.jpg'
import hero from '../assets/hero2.jpg'
import built from '../assets/built.jpg'
import { EMAIL } from '../data/store'

export function About() {
  return (
    <section className="bg-black text-white">
      <div className="max-w-5xl mx-auto px-4 py-16 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <p className="text-[11px] tracking-[0.35em] uppercase text-neutral-400">About us</p>
          <h1 className="text-3xl uppercase tracking-[0.15em] mt-3">More than<br />just clothes.</h1>
          <p className="text-sm text-neutral-300 mt-5">NOCTRIX is a premium streetwear brand for people who move different. Timeless pieces with a focus on quality, minimal design and a darker aesthetic.</p>
          <Link to="/shop" className="inline-block border mt-6 px-6 py-3 text-xs uppercase">Shop the pieces →</Link>
        </div>
        <img src={journey} alt="" className="w-full aspect-[4/3] object-cover" />
      </div>
    </section>
  )
}

// Lookbook page
export function Collections() {
  return (
    <section className="px-3 md:px-8 py-8">
      <h1 className="text-2xl md:text-[32px] font-bold uppercase">Lookbook</h1>
      <div className="grid md:grid-cols-2 gap-3 mt-6">
        {[journey, built, hero].map((src, i) => <img key={i} src={src} alt={'Lookbook ' + (i + 1)} className="w-full aspect-[4/5] object-cover last:md:col-span-2 last:md:aspect-[16/9]" />)}
      </div>
    </section>
  )
}

const FAQS = [
  ['How do I place an order?', 'Pick your size, add the item to your cart and press Checkout. Fill in your delivery details to finish the order.'],
  ['Can I change or cancel an order?', 'Contact us as soon as possible. We can change or cancel an order only before it is dispatched.'],
  ['Is my payment secure?', 'Online card payments go through the PayHere secure gateway. We do not store your card details.'],
]

const FIELD = 'w-full border border-black px-4 py-3 text-lg placeholder:text-neutral-500'

export function Contact() {
  // Both forms open the visitor's email app. Later the backend will handle them.
  const send = e => {
    e.preventDefault()
    const { name, phone, email, message } = Object.fromEntries(new FormData(e.target))
    const body = `${message}\n\nName: ${name}\nPhone: ${phone}\nEmail: ${email}`
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent('Message from ' + name)}&body=${encodeURIComponent(body)}`
  }

  const subscribe = e => {
    e.preventDefault()
    const address = new FormData(e.target).get('subscriber')
    window.location.href = `mailto:${EMAIL}?subject=Subscribe&body=${encodeURIComponent('Please add me to the list: ' + address)}`
  }

  return (
    <>
      <section className="max-w-md mx-auto px-5 py-12">
        <h1 className="text-4xl font-bold uppercase text-center">Contact</h1>
        <form onSubmit={send} className="mt-10 space-y-5">
          <input name="name" required placeholder="Name" aria-label="Name" className={FIELD} />
          <input name="phone" type="tel" placeholder="Phone Number" aria-label="Phone Number" className={FIELD} />
          <input name="email" type="email" required placeholder="Email" aria-label="Email" className={FIELD} />
          <textarea name="message" required rows="8" placeholder="Message" aria-label="Message" className={FIELD} />
          <button className="w-full bg-black text-white py-4 text-lg font-bold uppercase">Send</button>
        </form>
      </section>

      <section className="max-w-5xl mx-auto px-5 py-10">
        {FAQS.map(([question, answer]) => (
          <details key={question} name="faq" className="group border-b border-black">
            <summary className="flex justify-between items-center gap-4 py-6 font-bold uppercase text-lg md:text-2xl cursor-pointer list-none [&::-webkit-details-marker]:hidden">
              {question}<span className="text-3xl font-light leading-none group-open:rotate-45 transition">+</span>
            </summary>
            <p className="pb-6 text-neutral-600">{answer}</p>
          </details>
        ))}
      </section>

      <section className="px-5 py-20 md:py-28 text-center">
        <h2 className="text-3xl md:text-6xl font-bold uppercase">Everybody can't have limited items..</h2>
        <p className="max-w-2xl mx-auto mt-5 uppercase md:text-xl">Join our email list to find out about the new drop and never miss it again</p>
        <form onSubmit={subscribe} className="max-w-xl mx-auto mt-10 flex">
          <input name="subscriber" type="email" required placeholder="Your Email" aria-label="Your Email" className="flex-1 min-w-0 border border-black px-3 py-3 text-lg" />
          <button className="bg-black text-white px-6 font-bold uppercase">Subscribe</button>
        </form>
      </section>
    </>
  )
}