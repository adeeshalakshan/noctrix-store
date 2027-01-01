
import { useState } from 'react'

export default function Profile() {
  const [email, setEmail] = useState('')
  const [offers, setOffers] = useState(false)
  const [message, setMessage] = useState('')

  const handleGoogle = () => {
    setMessage('Google authentication needs to be connected.')
  }

  const handleEmail = (e) => {
    e.preventDefault()

    if (!email) return

    setMessage('Email authentication needs to be connected.')
  }

  return (
    <main className="min-h-screen bg-white text-black">

      {/* Brand */}
      <header className="pt-12 text-center">
        <h1 className="text-2xl font-bold tracking-[0.18em]">
          NOCTRIX
        </h1>
      </header>

      {/* Login Content */}
      <section className="w-full max-w-[475px] mx-auto px-5
        pt-40 sm:pt-48">

        <h2 className="text-[27px] font-semibold tracking-tight">
          Sign in
        </h2>

        <p className="text-neutral-500 mt-1 mb-7 text-base">
          Sign in or create an account
        </p>

        {/* Google Button */}
        <button
          type="button"
          onClick={handleGoogle}
          className="relative w-full h-[62px] rounded-[15px]
          bg-[#5430e9] hover:bg-[#4524cf]
          text-white font-semibold text-[17px]
          flex items-center justify-center gap-3
          transition-all duration-200"
        >
          <svg viewBox="0 0 48 48" className="w-5 h-5">
            <path fill="#fff"
              d="M43.6 24.5c0-1.4-.1-2.8-.4-4.1H24v7.8h11a9.4 9.4 0 0 1-4.1 6.2v5.1h6.6c3.9-3.6 6.1-8.8 6.1-15z"/>
            <path fill="#fff"
              d="M24 44c5.5 0 10.1-1.8 13.5-4.9l-6.6-5.1c-1.8 1.2-4.1 2-6.9 2-5.3 0-9.8-3.6-11.4-8.4H5.8v5.3A20 20 0 0 0 24 44z"/>
            <path fill="#fff"
              d="M12.6 27.6a12 12 0 0 1 0-7.2v-5.3H5.8a20 20 0 0 0 0 17.8z"/>
            <path fill="#fff"
              d="M24 12c3 0 5.7 1 7.8 3.1l5.8-5.8A19.5 19.5 0 0 0 24 4 20 20 0 0 0 5.8 15.1l6.8 5.3C14.2 15.6 18.7 12 24 12z"/>
          </svg>

          Continue with Google
        </button>

        {/* Divider */}
        <div className="flex items-center gap-5 my-6">
          <div className="flex-1 border-t border-neutral-200" />
          <span className="text-neutral-500 text-sm">or</span>
          <div className="flex-1 border-t border-neutral-200" />
        </div>

        {/* Email Form */}
        <form onSubmit={handleEmail}>

          <div className="relative border border-neutral-300
            rounded-[15px] h-[65px] px-4
            focus-within:border-blue-500
            focus-within:ring-[3px] focus-within:ring-blue-100
            transition-all">

            <label className="block text-sm text-neutral-500 pt-2">
              Email
            </label>

            <input
              type="email"
              required
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="w-full bg-transparent outline-none
              text-[15px] pr-12"
            />

            <button
              type="submit"
              aria-label="Continue with email"
              className="absolute right-2 top-2.5 w-[43px] h-[43px]
              bg-[#07529f] hover:bg-[#064580]
              rounded-[11px] text-white
              flex items-center justify-center
              transition"
            >
              <svg viewBox="0 0 24 24" fill="none"
                stroke="currentColor" strokeWidth="2"
                className="w-6 h-6">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </button>
          </div>

          {/* Offers Checkbox */}
          <label className="flex items-center gap-3 mt-5
            text-[15px] cursor-pointer">
            <input
              type="checkbox"
              checked={offers}
              onChange={e => setOffers(e.target.checked)}
              className="w-[22px] h-[22px] accent-black"
            />
            Email me with news and offers
          </label>

          {message && (
            <p className="text-sm text-neutral-500 mt-4">
              {message}
            </p>
          )}

        </form>

        {/* Terms */}
        <p className="text-center text-sm text-neutral-500 mt-8 pb-10">
          By continuing, you agree to our{' '}
          <a href="/terms" className="underline underline-offset-2">
            Terms of service
          </a>
        </p>

      </section>
    </main>
  )
}