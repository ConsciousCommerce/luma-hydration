import type { Metadata } from 'next'
import Image from 'next/image'
import ScrollReveal from '@/components/ScrollReveal'
import WaitlistForm from '@/components/WaitlistForm'
import { META, ABOUT_PAGE, WHY_IT_WORKS, WAITLIST, IMAGES } from '@/lib/content'

export const metadata: Metadata = {
  title: META.about.title,
  description: META.about.description,
}

export default function AboutPage() {
  return (
    <main>
      {/* Hero — full bleed */}
      <section className="relative min-h-[70vh] md:min-h-[80vh] flex items-end pb-20 md:pb-28">
        <div className="absolute inset-0">
          <Image src={ABOUT_PAGE.hero.image} alt="" fill className="object-cover" priority />
          <div className="absolute inset-0 bg-black/70" />
        </div>
        <div className="relative max-w-7xl mx-auto px-6 md:px-10 w-full">
          <h1 className="font-display text-display-xl text-white whitespace-pre-line max-w-3xl">
            {ABOUT_PAGE.hero.headline}
          </h1>
          <p className="font-body text-base md:text-lg text-white/50 mt-6 max-w-lg leading-relaxed font-light">
            {ABOUT_PAGE.hero.body}
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="py-section bg-luma-cream">
        <div className="max-w-4xl mx-auto px-6 md:px-10">
          <ScrollReveal>
            <span className="font-body text-[11px] tracking-[0.25em] uppercase text-luma-gray-400">
              {ABOUT_PAGE.story.label}
            </span>
            <h2 className="font-display text-display-lg mt-4 whitespace-pre-line">
              {ABOUT_PAGE.story.headline}
            </h2>
          </ScrollReveal>
          <div className="mt-10 space-y-6">
            {ABOUT_PAGE.story.body.map((paragraph, i) => (
              <ScrollReveal key={i} delay={(i + 1) as 1 | 2 | 3}>
                <p className="font-body text-base md:text-lg text-luma-gray-500 leading-relaxed font-light">
                  {paragraph}
                </p>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 85% stat — full bleed image */}
      <section className="relative py-20 md:py-28 overflow-hidden">
        <div className="absolute inset-0">
          <Image src="/images/iron-vitamin-c.png" alt="" fill className="object-cover" />
          <div className="absolute inset-0 bg-luma-red/90" />
        </div>
        <div className="relative text-center text-white">
          <ScrollReveal>
            <span className="font-body text-[11px] tracking-[0.25em] uppercase text-white/50">Up to</span>
            <div className="font-display text-8xl md:text-[10rem] font-bold leading-none mt-2">
              {WHY_IT_WORKS.stat}
            </div>
            <p className="font-body text-lg text-white/70 mt-4">{WHY_IT_WORKS.statLabel}</p>
            <p className="font-body text-sm text-white/40 mt-2 max-w-xs mx-auto">{WHY_IT_WORKS.statNote}</p>
          </ScrollReveal>
        </div>
      </section>

      {/* Values */}
      <section className="py-section bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <ScrollReveal className="text-center mb-16">
            <span className="font-body text-[11px] tracking-[0.25em] uppercase text-luma-gray-400">Our approach</span>
            <h2 className="font-display text-display-md mt-4">What we believe.</h2>
          </ScrollReveal>
          <div className="grid md:grid-cols-3 gap-8">
            {ABOUT_PAGE.values.map((value, i) => (
              <ScrollReveal key={value.title} delay={(i + 1) as 1 | 2 | 3}>
                <div className="text-center">
                  <span className="inline-block w-10 h-px bg-luma-red mb-6" />
                  <h3 className="font-display text-xl font-medium">{value.title}</h3>
                  <p className="font-body text-sm text-luma-gray-500 mt-3 leading-relaxed">{value.body}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Lifestyle image band — full bleed */}
      <section className="relative h-[50vh] md:h-[60vh]">
        <Image src={IMAGES.fridgeCans} alt="" fill className="object-cover" />
        <div className="absolute inset-0 bg-black/40" />
      </section>

      {/* Waitlist — full bleed */}
      <section className="relative py-section overflow-hidden">
        <div className="absolute inset-0">
          <Image src="/images/made-for-real-life.png" alt="" fill className="object-cover" />
          <div className="absolute inset-0 bg-black/80" />
        </div>
        <div className="relative max-w-2xl mx-auto px-6 md:px-10 text-center">
          <ScrollReveal>
            <h2 className="font-display text-display-lg text-white whitespace-pre-line">
              {WAITLIST.headline}
            </h2>
            <p className="font-body text-base text-white/40 mt-4 max-w-md mx-auto font-light">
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
