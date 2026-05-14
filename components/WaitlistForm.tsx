'use client'

import { useState } from 'react'
import { WAITLIST } from '@/lib/content'

export default function WaitlistForm({ variant = 'dark' }: { variant?: 'dark' | 'light' }) {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) return
    console.log('Waitlist signup:', email)
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className={`p-4 rounded-xl border ${
        variant === 'dark'
          ? 'bg-white/10 border-white/10'
          : 'bg-luma-cream border-luma-gray-200'
      }`}>
        <p className={`font-body text-sm ${variant === 'dark' ? 'text-white' : 'text-luma-black'}`}>
          {WAITLIST.successMessage}
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder={WAITLIST.placeholder}
        required
        className={`flex-1 px-5 py-3.5 rounded-full font-body text-sm transition-all duration-300 focus:outline-none ${
          variant === 'dark'
            ? 'bg-white/10 border border-white/10 text-white placeholder-white/30 focus:border-white/30 focus:bg-white/15'
            : 'bg-white border border-luma-gray-200 text-luma-black placeholder-luma-gray-400 focus:border-luma-red/40 focus:ring-2 focus:ring-luma-red/10'
        }`}
      />
      <button
        type="submit"
        className="px-8 py-3.5 bg-luma-red text-white font-body text-sm tracking-wide uppercase rounded-full hover:bg-luma-red-dark transition-all duration-300 hover:shadow-lg hover:shadow-luma-red/20 whitespace-nowrap active:scale-[0.98]"
      >
        {WAITLIST.button}
      </button>
    </form>
  )
}
