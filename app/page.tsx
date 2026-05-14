import Image from 'next/image'
import Link from 'next/link'
import ScrollReveal from '@/components/ScrollReveal'
import WaitlistForm from '@/components/WaitlistForm'
import FAQAccordion from '@/components/FAQAccordion'
import {
  HERO, BRAND_INTRO, WHY_IT_WORKS, INGREDIENTS,
  FLAVOURS_SECTION, LIFESTYLE, WAITLIST, IMAGES,
} from '@/lib/content'

const ingredientIcons: Record<string, JSX.Element> = {
  shield: <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" /></svg>,
  zap: <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" /></svg>,
  droplet: <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M12 2.25c0 0-6.75 8.25-6.75 12.75a6.75 6.75 0 0013.5 0C18.75 10.5 12 2.25 12 2.25z" /></svg>,
  cube: <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M21 7.5l-9-5.25L3 7.5m18 0l-9 5.25m9-5.25v9l-9 5.25M3 7.5l9 5.25M3 7.5v9l9 5.25m0-9v9" /></svg>,
}

export default function HomePage() {
  return (
    <main>
      {/* ═══ HERO ═══ */}
      <section className="relative min-h-screen bg-luma-black overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 md:px-10 w-full min-h-screen grid lg:grid-cols-2 items-center gap-8">
          <div className="pt-32 pb-16 lg:py-0 z-10">
            <h1 className="font-display text-display-xl text-white whitespace-pre-line">
              {HERO.headline}
            </h1>
            <p className="font-body text-base md:text-lg text-white/60 mt-6 max-w-lg leading-relaxed font-light whitespace-pre-line">
              {HERO.subheading}
            </p>
            <p className="font-display text-lg md:text-xl italic text-white/40 mt-3">
              {HERO.supportLine}
            </p>
            <div className="flex flex-col sm:flex-row gap-3 mt-8">
              <a
                href={HERO.cta.href}
                className="inline-flex items-center justify-center px-8 py-3.5 bg-luma-red text-white font-body text-sm tracking-wide uppercase rounded-full hover:bg-luma-red-dark transition-all duration-300 hover:shadow-lg hover:shadow-luma-red/30"
              >
                {HERO.cta.label}
              </a>
              <Link
                href={HERO.secondaryCta.href}
                className="inline-flex items-center justify-center px-8 py-3.5 border border-white/20 text-white font-body text-sm tracking-wide uppercase rounded-full hover:bg-white/10 transition-all duration-300"
              >
                {HERO.secondaryCta.label}
              </Link>
            </div>
          </div>
          <div className="relative hidden lg:block h-[85vh]">
            <Image
              src="/images/daily-reset.png"
              alt="LUMA Hydration can"
              fill
              className="object-cover object-bottom"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-b from-luma-black via-transparent to-transparent h-1/3" />
            <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-luma-black to-transparent h-1/4" />
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2">
          <span className="font-body text-[10px] tracking-[0.3em] uppercase text-white/30">Scroll</span>
          <div className="w-px h-10 bg-gradient-to-b from-white/30 to-transparent" />
        </div>
      </section>

      {/* ═══ BRAND INTRO ═══ */}
      <section className="py-section bg-luma-cream">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <ScrollReveal>
              <div className="relative rounded-2xl overflow-hidden img-zoom aspect-[4/5]">
                <Image
                  src={BRAND_INTRO.image}
                  alt="LUMA — Your daily reset"
                  fill
                  className="object-cover"
                />
              </div>
            </ScrollReveal>

            <ScrollReveal delay={1}>
              <span className="font-body text-[11px] tracking-[0.25em] uppercase text-luma-gray-400">
                {BRAND_INTRO.label}
              </span>
              <h2 className="font-display text-display-lg mt-4 whitespace-pre-line">
                {BRAND_INTRO.headline}
              </h2>
              <p className="font-body text-base md:text-lg text-luma-gray-500 leading-relaxed mt-6 font-light max-w-lg">
                {BRAND_INTRO.body}
              </p>
              <div className="flex flex-wrap gap-4 mt-8">
                {BRAND_INTRO.pills.map((pill) => (
                  <span
                    key={pill}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-luma-gray-100 font-body text-xs text-luma-gray-600"
                  >
                    <svg className="w-3.5 h-3.5 text-luma-red" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                    </svg>
                    {pill}
                  </span>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ═══ WHY IT WORKS ═══ */}
      <section className="py-section bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <ScrollReveal>
              <span className="font-body text-[11px] tracking-[0.25em] uppercase text-luma-gray-400">
                {WHY_IT_WORKS.label}
              </span>
              <h2 className="font-display text-display-lg mt-4 whitespace-pre-line">
                {WHY_IT_WORKS.headline}
              </h2>
              <p className="font-body text-base md:text-lg text-luma-gray-500 leading-relaxed mt-6 font-light max-w-lg">
                {WHY_IT_WORKS.body}
              </p>
              <div className="mt-10 flex items-end gap-4">
                <div>
                  <span className="font-body text-[11px] tracking-[0.25em] uppercase text-luma-red">Up to</span>
                  <div className="font-display text-7xl md:text-8xl font-bold text-luma-red leading-none mt-1">
                    {WHY_IT_WORKS.stat}
                  </div>
                  <span className="font-body text-sm text-luma-gray-400 block mt-1">
                    {WHY_IT_WORKS.statLabel}
                  </span>
                </div>
                <p className="font-body text-xs text-luma-gray-400 leading-relaxed max-w-[200px] pb-2">
                  {WHY_IT_WORKS.statNote}
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={1} scale>
              <div className="relative rounded-2xl overflow-hidden img-zoom aspect-[4/5]">
                <Image
                  src={WHY_IT_WORKS.image}
                  alt="Iron + Vitamin C"
                  fill
                  className="object-cover"
                />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ═══ INGREDIENTS ═══ */}
      <section className="py-section bg-luma-cream">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <ScrollReveal className="text-center max-w-2xl mx-auto mb-16">
            <span className="font-body text-[11px] tracking-[0.25em] uppercase text-luma-gray-400">
              {INGREDIENTS.label}
            </span>
            <h2 className="font-display text-display-md mt-4 whitespace-pre-line">
              {INGREDIENTS.headline}
            </h2>
          </ScrollReveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {INGREDIENTS.cards.map((card, i) => (
              <ScrollReveal key={card.title} delay={(i + 1) as 1 | 2 | 3 | 4}>
                <div className="group h-full p-7 rounded-2xl bg-white border border-luma-gray-100 hover:border-luma-red/15 hover:shadow-xl hover:shadow-luma-red/5 transition-all duration-500">
                  <div className="w-12 h-12 rounded-xl bg-luma-cream flex items-center justify-center text-luma-red group-hover:bg-luma-red/10 transition-colors duration-300">
                    {ingredientIcons[card.icon]}
                  </div>
                  <h3 className="font-display text-xl font-medium mt-5">{card.title}</h3>
                  <p className="font-body text-sm text-luma-gray-500 leading-relaxed mt-2">{card.body}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ FLAVOURS ═══ */}
      <section className="py-section bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <ScrollReveal scale>
              <div className="relative rounded-2xl overflow-hidden img-zoom aspect-square">
                <Image
                  src={FLAVOURS_SECTION.image}
                  alt="LUMA flavours"
                  fill
                  className="object-cover"
                />
              </div>
            </ScrollReveal>

            <div>
              <ScrollReveal>
                <span className="font-body text-[11px] tracking-[0.25em] uppercase text-luma-gray-400">
                  {FLAVOURS_SECTION.label}
                </span>
                <h2 className="font-display text-display-lg mt-4 whitespace-pre-line">
                  {FLAVOURS_SECTION.headline}
                </h2>
                <p className="font-body text-base text-luma-gray-500 leading-relaxed mt-4 font-light">
                  {FLAVOURS_SECTION.subline}
                </p>
              </ScrollReveal>

              <div className="mt-10 space-y-4">
                {FLAVOURS_SECTION.items.map((flavour, i) => (
                  <ScrollReveal key={flavour.name} delay={(i + 1) as 1 | 2}>
                    <div
                      className="p-6 rounded-2xl border border-luma-gray-100 hover:shadow-lg transition-all duration-500 group"
                      style={{ borderLeftWidth: 3, borderLeftColor: flavour.color }}
                    >
                      <h3 className="font-display text-xl font-medium">{flavour.name}</h3>
                      <p className="font-body text-sm text-luma-gray-500 mt-1">{flavour.tagline}</p>
                    </div>
                  </ScrollReveal>
                ))}
              </div>

              <ScrollReveal delay={3}>
                <Link
                  href={FLAVOURS_SECTION.cta.href}
                  className="inline-flex items-center gap-2 mt-8 font-body text-sm tracking-wide uppercase text-luma-red hover:gap-3 transition-all duration-300"
                >
                  {FLAVOURS_SECTION.cta.label}
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                  </svg>
                </Link>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ LIFESTYLE / WHEN TO DRINK ═══ */}
      <section className="relative py-section overflow-hidden">
        <div className="absolute inset-0">
          <Image src={LIFESTYLE.image} alt="" fill className="object-cover" />
          <div className="absolute inset-0 bg-luma-cream/90" />
        </div>

        <div className="relative max-w-7xl mx-auto px-6 md:px-10">
          <ScrollReveal className="text-center max-w-2xl mx-auto mb-16">
            <span className="font-body text-[11px] tracking-[0.25em] uppercase text-luma-gray-400">
              {LIFESTYLE.label}
            </span>
            <h2 className="font-display text-display-md mt-4 whitespace-pre-line">
              {LIFESTYLE.headline}
            </h2>
          </ScrollReveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {LIFESTYLE.cards.map((card, i) => (
              <ScrollReveal key={card.title} delay={(i + 1) as 1 | 2 | 3 | 4}>
                <div className="p-6 rounded-2xl bg-white/80 backdrop-blur-sm border border-white/60 text-center hover:bg-white transition-all duration-300">
                  <h3 className="font-display text-lg font-medium">{card.title}</h3>
                  <p className="font-body text-xs text-luma-gray-500 mt-2 leading-relaxed">{card.description}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ FAQ ═══ */}
      <section id="faq" className="py-section bg-white">
        <div className="max-w-2xl mx-auto px-6 md:px-10">
          <ScrollReveal className="text-center mb-12">
            <span className="font-body text-[11px] tracking-[0.25em] uppercase text-luma-gray-400">FAQ</span>
            <h2 className="font-display text-display-md mt-4">Quick answers.</h2>
          </ScrollReveal>
          <ScrollReveal>
            <FAQAccordion />
          </ScrollReveal>
        </div>
      </section>

      {/* ═══ WAITLIST CTA ═══ */}
      <section id="waitlist" className="relative py-section overflow-hidden">
        <div className="absolute inset-0">
          <Image src={IMAGES.heroDramatic} alt="" fill className="object-cover" />
          <div className="absolute inset-0 bg-luma-black/90" />
        </div>

        <div className="relative max-w-2xl mx-auto px-6 md:px-10 text-center">
          <ScrollReveal>
            <h2 className="font-display text-display-lg text-white whitespace-pre-line">
              {WAITLIST.headline}
            </h2>
            <p className="font-body text-base text-white/40 mt-4 max-w-md mx-auto font-light leading-relaxed">
              {WAITLIST.body}
            </p>
            <div className="mt-8 max-w-md mx-auto">
              <WaitlistForm variant="dark" />
            </div>
          </ScrollReveal>
        </div>
      </section>
    </main>
  )
}
