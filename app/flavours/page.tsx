import type { Metadata } from 'next'
import Image from 'next/image'
import ScrollReveal from '@/components/ScrollReveal'
import WaitlistForm from '@/components/WaitlistForm'
import { META, FLAVOURS_PAGE, INGREDIENTS, WAITLIST, IMAGES } from '@/lib/content'

const ingredientIcons: Record<string, JSX.Element> = {
  shield: <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" /></svg>,
  zap: <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" /></svg>,
  droplet: <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M12 2.25c0 0-6.75 8.25-6.75 12.75a6.75 6.75 0 0013.5 0C18.75 10.5 12 2.25 12 2.25z" /></svg>,
  cube: <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M21 7.5l-9-5.25L3 7.5m18 0l-9 5.25m9-5.25v9l-9 5.25M3 7.5l9 5.25M3 7.5v9l9 5.25m0-9v9" /></svg>,
}

export const metadata: Metadata = {
  title: META.flavours.title,
  description: META.flavours.description,
}

export default function FlavoursPage() {
  return (
    <main>
      {/* Hero */}
      <section className="relative min-h-[60vh] md:min-h-[70vh] flex items-end pb-20 md:pb-28 bg-luma-cream">
        <div className="max-w-7xl mx-auto px-6 md:px-10 w-full">
          <div className="grid lg:grid-cols-2 gap-12 items-end pt-28">
            <div>
              <span className="font-body text-[11px] tracking-[0.25em] uppercase text-luma-gray-400">Flavours</span>
              <h1 className="font-display text-display-xl mt-4 whitespace-pre-line">
                {FLAVOURS_PAGE.hero.headline}
              </h1>
              <p className="font-body text-base md:text-lg text-luma-gray-500 mt-6 max-w-lg leading-relaxed font-light">
                {FLAVOURS_PAGE.hero.body}
              </p>
            </div>
            <div className="relative rounded-2xl overflow-hidden aspect-square max-w-md mx-auto lg:mx-0">
              <Image
                src={FLAVOURS_PAGE.hero.image}
                alt="LUMA flavours"
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* Individual flavours */}
      {FLAVOURS_PAGE.flavours.map((flavour, i) => (
        <section
          key={flavour.name}
          className={`py-section ${i % 2 === 0 ? 'bg-white' : 'bg-luma-cream'}`}
        >
          <div className="max-w-4xl mx-auto px-6 md:px-10">
            <ScrollReveal>
              <div
                className="p-8 md:p-12 rounded-3xl border"
                style={{ borderColor: `${flavour.color}20`, backgroundColor: `${flavour.colorLight}30` }}
              >
                <div
                  className="w-12 h-1 rounded-full mb-6"
                  style={{ backgroundColor: flavour.color }}
                />
                <h2 className="font-display text-display-md">{flavour.name}</h2>
                <p
                  className="font-display text-xl italic mt-2"
                  style={{ color: flavour.color }}
                >
                  {flavour.tagline}
                </p>
                <p className="font-body text-base text-luma-gray-500 leading-relaxed mt-6 max-w-lg font-light">
                  {flavour.description}
                </p>

                <div className="mt-8 pt-6 border-t" style={{ borderColor: `${flavour.color}15` }}>
                  <p className="font-body text-xs text-luma-gray-400 uppercase tracking-widest mb-3">What&apos;s inside</p>
                  <p className="font-body text-sm text-luma-gray-500">{FLAVOURS_PAGE.sharedIngredients}</p>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </section>
      ))}

      {/* Ingredients grid */}
      <section className="py-section bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <ScrollReveal className="text-center mb-12">
            <span className="font-body text-[11px] tracking-[0.25em] uppercase text-luma-gray-400">
              {INGREDIENTS.label}
            </span>
            <h2 className="font-display text-display-md mt-4 whitespace-pre-line">
              {INGREDIENTS.headline}
            </h2>
          </ScrollReveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 max-w-5xl mx-auto">
            {INGREDIENTS.cards.map((card, i) => (
              <ScrollReveal key={card.title} delay={(i + 1) as 1 | 2 | 3 | 4}>
                <div className="text-center p-6 rounded-2xl bg-luma-cream">
                  <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-luma-red mx-auto">
                    {ingredientIcons[card.icon]}
                  </div>
                  <h3 className="font-display text-lg font-medium mt-4">{card.title}</h3>
                  <p className="font-body text-xs text-luma-gray-500 mt-2 leading-relaxed">{card.body}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Waitlist */}
      <section className="relative py-section overflow-hidden">
        <div className="absolute inset-0">
          <Image src={IMAGES.heroDramatic} alt="" fill className="object-cover" />
          <div className="absolute inset-0 bg-luma-black/90" />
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
