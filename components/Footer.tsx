import Link from 'next/link'
import { SITE, FOOTER, NAV } from '@/lib/content'

export default function Footer() {
  return (
    <footer className="bg-luma-black text-white">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Top section */}
        <div className="py-16 md:py-20 grid md:grid-cols-3 gap-12">
          {/* Brand */}
          <div>
            <div className="flex flex-col">
              <span className="font-display text-2xl font-bold tracking-tight text-white leading-none">
                LUMA
              </span>
              <span className="font-body text-[8px] tracking-[0.3em] uppercase text-white/30 font-medium mt-1">
                Hydration
              </span>
            </div>
            <p className="font-display text-lg italic text-white/30 mt-4">
              {FOOTER.tagline}
            </p>
          </div>

          {/* Links */}
          <div className="flex flex-col gap-3">
            <span className="font-body text-[11px] tracking-[0.2em] uppercase text-white/30 mb-2">
              Navigate
            </span>
            {FOOTER.links.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="font-body text-sm text-white/50 hover:text-white transition-colors w-fit"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Social */}
          <div className="flex flex-col gap-3">
            <span className="font-body text-[11px] tracking-[0.2em] uppercase text-white/30 mb-2">
              Follow
            </span>
            {FOOTER.socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                className="font-body text-sm text-white/50 hover:text-white transition-colors w-fit"
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/10" />

        {/* Bottom section */}
        <div className="py-8 flex flex-col md:flex-row justify-between gap-6">
          <p className="font-body text-[11px] text-white/20 leading-relaxed max-w-xl">
            {FOOTER.disclaimer}
          </p>
          <p className="font-body text-[11px] text-white/20 whitespace-nowrap">
            &copy; {new Date().getFullYear()} {SITE.name}
          </p>
        </div>
      </div>
    </footer>
  )
}
