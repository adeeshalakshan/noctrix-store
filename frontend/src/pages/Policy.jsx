import { Link, useParams } from 'react-router-dom'
import { BRAND, FREE_SHIPPING_OVER, RETURN_DAYS, rs } from '../data/store'

// Draft text. Change it to match how your shop really works before you go live.
const PAGES = {
  terms: ['Terms of Service', [
    ['Using our site', `By using the ${BRAND} website or placing an order, you agree to these terms.`],
    ['Products and prices', 'All prices are in Sri Lankan Rupees (LKR). Colours can look a little different on your screen. Prices and stock can change without notice.'],
    ['Orders', 'An order is accepted only after we confirm it. If an item is out of stock or a price is wrong, we may cancel the order and return any money you paid.'],
    ['Payments', 'You can pay by card through PayHere or by Cash on Delivery.'],
  ]],
  shipping: ['Shipping Policy', [
    ['Where we deliver', 'We deliver within Sri Lanka.'],
    ['Delivery fee', `Delivery is free for orders of ${rs(FREE_SHIPPING_OVER)} or more. For smaller orders, we confirm the fee with you before we send the parcel.`],
    ['Delivery time', 'We tell you the expected delivery date when we confirm your order.'],
    ['Your address', 'Please check your address and phone number before you place the order.'],
  ]],
  refund: ['Refund Policy', [
    ['Returns', `You can ask for a return or exchange within ${RETURN_DAYS} days of getting your order.`],
    ['Condition', 'Items must be unworn and unwashed, with the tags still on.'],
    ['Wrong or damaged items', 'If we send a wrong or damaged item, we replace it or refund you, and we pay the return delivery.'],
    ['Refunds', 'After we receive and check the item, we refund you by the way you paid, or by bank transfer for Cash on Delivery orders.'],
  ]],
  privacy: ['Privacy Policy', [
    ['What we collect', 'Your name, phone number, email and delivery address when you order or contact us.'],
    ['Why we use it', 'To deliver your order, to reply to you, and to send offers if you ask for them.'],
    ['Who sees it', 'Only the people who need it, such as our delivery partner and payment provider. We do not sell your information. Card details are entered on PayHere and we do not store them.'],
    ['Your choices', 'You can ask us to show, correct or delete your information, and you can stop offer emails at any time.'],
  ]],
}

export default function Policy() {
  const { page } = useParams()
  const [title, sections] = PAGES[page] || PAGES.terms

  return (
    <article className="max-w-2xl mx-auto px-5 py-12 min-h-[70vh]">
      <h1 className="text-3xl md:text-4xl font-bold uppercase text-center">{title}</h1>
      {sections.map(([heading, text]) => (
        <section key={heading} className="mt-8">
          <h2 className="text-lg font-bold uppercase">{heading}</h2>
          <p className="mt-2 text-neutral-600 leading-relaxed">{text}</p>
        </section>
      ))}
      <p className="mt-10">Questions? <Link to="/contact" className="underline">Contact us</Link>.</p>
    </article>
  )
}