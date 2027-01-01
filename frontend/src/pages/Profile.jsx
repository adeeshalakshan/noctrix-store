import { useState } from 'react'
import { Link } from 'react-router-dom'
import { FcGoogle } from 'react-icons/fc'
import Account from './Account'

const KEY = 'noctrix-demo-user'
const loadUser = () => { try { return JSON.parse(localStorage.getItem(KEY)) } catch { return null } }

// Step 2: six boxes for the code. One invisible input sits on top,
// so typing, Backspace and paste work without extra code.
function CodeStep({ email, onChange, onDone }) {
  const [code, setCode] = useState('')
  const [focus, setFocus] = useState(true)
  const active = Math.min(code.length, 5)

  return (
    <section className="max-w-lg mx-auto px-5 py-16 md:py-24 min-h-[75vh]">
      <h1 className="text-3xl font-bold">Enter code</h1>
      <p className="mt-2 text-neutral-500 break-all">
        For {email}
        <button type="button" onClick={onChange} className="ml-4 text-black underline">Change</button>
      </p>

      <div className="relative grid grid-cols-6 gap-2 md:gap-3 mt-6">
        {[0, 1, 2, 3, 4, 5].map(n => (
          <div key={n} className={'h-16 md:h-20 grid place-items-center rounded-xl border text-2xl font-bold ' + (focus && n === active ? 'border-black border-2' : 'border-neutral-300')}>{code[n]}</div>
        ))}
        <input autoFocus value={code} onChange={e => {
            const digits = e.target.value.replace(/\D/g, '').slice(0, 6)
            setCode(digits)
            if (digits.length === 6) onDone()
          }}
          onFocus={() => setFocus(true)} onBlur={() => setFocus(false)}
          inputMode="numeric" autoComplete="one-time-code" aria-label="6 digit code"
          className="absolute inset-0 w-full h-full opacity-0" />
      </div>

      <p role="status" className="mt-4 text-center text-amber-700">
        Demo: no email is sent. Type any 6 numbers.
      </p>
    </section>
  )
}

export default function Profile() {
  const [email, setEmail] = useState('')
  const [note, setNote] = useState('')
  const [step, setStep] = useState('email')
  const [news, setNews] = useState(false)
  const [user, setUser] = useState(loadUser)
  const save = next => {
    setUser(next)
    try {
      if (next) localStorage.setItem(KEY, JSON.stringify(next))
      else localStorage.removeItem(KEY)
    } catch { /* storage is blocked: keep it in memory */ }
  }
  // Sign in needs the backend. Until then we only tell the visitor.
  const soon = () => setNote('Google sign in is coming soon.')

  if (user) return <Account user={user} onChange={save} onSignOut={() => { save(null); setStep('email') }} />
  if (step === 'code') return <CodeStep email={email} onChange={() => setStep('email')} onDone={() => save({ email, news, addresses: [] })} />

  return (
    <section className="max-w-lg mx-auto px-5 py-16 md:py-24 min-h-[75vh]">
      <h1 className="text-3xl font-bold">Sign in</h1>
      <p className="mt-2 text-neutral-500">Sign in or create an account</p>

      <button type="button" onClick={soon} className="mt-6 w-full h-14 flex items-center justify-center gap-3 rounded-xl bg-black text-white text-lg font-semibold">
        <span className="grid place-items-center w-7 h-7 rounded-full bg-white"><FcGoogle /></span>
        Continue with Google
      </button>

      <div className="flex items-center gap-4 my-6 text-neutral-500 before:h-px before:flex-1 before:bg-neutral-200 after:h-px after:flex-1 after:bg-neutral-200">or</div>

      <form onSubmit={e => { e.preventDefault(); setStep('code') }}>
        <div className="flex items-center gap-2 rounded-xl border border-neutral-300 p-1.5 focus-within:border-black">
          <input type="email" required value={email} onChange={e => setEmail(e.target.value)} placeholder="Email" aria-label="Email" className="flex-1 min-w-0 px-3 py-2 text-lg outline-none" />
          <button aria-label="Continue" className="w-11 h-11 shrink-0 rounded-lg bg-black text-white text-xl">→</button>
        </div>
        <label className="flex items-center gap-3 mt-4 cursor-pointer">
          <input type="checkbox" checked={news} onChange={e => setNews(e.target.checked)} className="w-5 h-5 accent-black" />
          Email me with news and offers
        </label>
      </form>

      {note && <p role="status" className="mt-4 text-center text-amber-700">{note}</p>}

      <div className="flex justify-center gap-6 mt-10 text-sm underline underline-offset-4 text-neutral-500">
        <Link to="/wishlist">Wishlist</Link>
        <Link to="/contact">Help & Support</Link>
      </div>
    </section>
  )
}