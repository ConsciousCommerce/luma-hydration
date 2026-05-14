'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { NAV } from '@/lib/content'

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 nav-blur transition-all duration-500 ${
        scrolled
          ? 'scrolled bg-white/95 border-b border-luma-gray-200/60'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link href="/" className="relative z-10">
            <div className="flex flex-col">
              <span
                className={`font-display text-xl md:text-2xl font-bold tracking-tight leading-none transition-colors duration-500 ${
                  scrolled ? 'text-luma-red' : 'text-luma-red'
                }`}
              >
                LUMA
              </span>
              <span
                className={`font-body text-[7px] md:text-[8px] tracking-[0.3em] uppercase font-medium mt-px transition-colors duration-500 ${
                  scrolled ? 'text-luma-gray-400' : 'text-luma-gray-400'
                }`}
              >
                Hydration
              </span>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-10">
            {NAV.links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`font-body text-[13px] tracking-wide uppercase transition-colors duration-300 ${
                  scrolled
                    ? 'text-luma-gray-500 hover:text-luma-black'
                    : 'text-luma-gray-500 hover:text-luma-black'
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href={NAV.cta.href}
              className="font-body text-[13px] tracking-wide uppercase px-6 py-2.5 bg-luma-red text-white rounded-full hover:bg-luma-red-dark transition-all duration-300 hover:shadow-lg hover:shadow-luma-red/20"
            >
              {NAV.cta.label}
            </Link>
          </nav>

          {/* Mobile hamburger */}
          <button
            className="md:hidden relative z-10 p-2 -mr-2"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Menu"
          >
            <div className="w-6 flex flex-col gap-1.5">
              <span
                className={`h-[1.5px] rounded-full transition-all duration-300 ${
                  menuOpen
                    ? 'rotate-45 translate-y-[4.5px] bg-luma-black'
                    : scrolled ? 'bg-luma-black' : 'bg-luma-black'
                }`}
              />
              <span
                className={`h-[1.5px] rounded-full transition-all duration-300 ${
                  menuOpen ? 'opacity-0' : scrolled ? 'bg-luma-black' : 'bg-luma-black'
                }`}
              />
              <span
                className={`h-[1.5px] rounded-full transition-all duration-300 ${
                  menuOpen
                    ? '-rotate-45 -translate-y-[4.5px] bg-luma-black'
                    : scrolled ? 'bg-luma-black' : 'bg-luma-black'
                }`}
              />
            </div>
          </button>
        </div>
      </div>

      {/* Mobile menu overlay */}
      <div
        className={`md:hidden fixed inset-0 bg-white z-40 transition-all duration-500 ${
          menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <nav className="flex flex-col items-center justify-center h-full gap-8">
          {NAV.links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="font-display text-3xl text-luma-black hover:text-luma-red transition-colors"
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href={NAV.cta.href}
            className="mt-4 font-body text-sm tracking-wide uppercase px-8 py-3.5 bg-luma-red text-white rounded-full hover:bg-luma-red-dark transition-all"
            onClick={() => setMenuOpen(false)}
          >
            {NAV.cta.label}
          </Link>
        </nav>
      </div>
    </header>
  )
}
