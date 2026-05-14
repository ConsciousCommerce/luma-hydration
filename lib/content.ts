/**
 * LUMA Hydration — Full site content.
 * Single source of truth. Edit here to update any copy across the site.
 */

export const SITE = {
  name: 'LUMA Hydration',
  domain: 'lumahydration.com.au',
  url: 'https://lumahydration.com.au',
  tagline: 'Feel Like Yourself Again',
  qrUrl: 'https://lumahydration.com.au/pages/qr',
}

export const META = {
  home: {
    title: 'LUMA Hydration | Feel Like Yourself Again',
    description: 'Functional hydration with Iron + Vitamin C, B vitamins and electrolytes. For the days you feel off.',
    ogTitle: 'LUMA Hydration | Your Daily Reset',
    ogDescription: 'Functional hydration for the days you feel off.',
  },
  about: {
    title: 'About | LUMA Hydration',
    description: 'LUMA is a functional hydration drink built around iron, enhanced with Vitamin C, with B vitamins and electrolytes.',
  },
  flavours: {
    title: 'Flavours | LUMA Hydration',
    description: 'Two bold flavours. Strawberry Kiwi and Blackberry. Same functional hydration, two different vibes.',
  },
  qr: {
    title: 'LUMA Hydration | Feel Like Yourself Again',
    description: 'Functional hydration with Iron + Vitamin C, B vitamins and electrolytes.',
    ogTitle: 'LUMA Hydration | Your Daily Reset',
    ogDescription: 'Functional hydration for the days you feel off.',
  },
}

export const NAV = {
  links: [
    { label: 'About', href: '/about' },
    { label: 'Flavours', href: '/flavours' },
    { label: 'FAQ', href: '/#faq' },
  ],
  cta: { label: 'Join the Waitlist', href: '/#waitlist' },
}

// ─── HOMEPAGE ───

export const HERO = {
  headline: 'Feel Like\nYourself Again.',
  subheading: 'Functional hydration with Iron + Vitamin C,\nB vitamins and electrolytes.',
  supportLine: 'For the days you feel off.',
  cta: { label: 'Join the Waitlist', href: '#waitlist' },
  secondaryCta: { label: 'Explore Flavours', href: '/flavours' },
  image: '/images/hero-dramatic.png',
}

export const BRAND_INTRO = {
  label: 'What is LUMA',
  headline: 'Not a sports drink.\nNot a sugar hit.',
  body: 'LUMA is a functional hydration drink built around iron, enhanced with Vitamin C, with B vitamins and electrolytes — all in one 250ml can.',
  image: '/images/flat-foggy-off.png',
  pills: ['Reduces fatigue', 'Boosts absorption', 'Supports hydration'],
}

export const WHY_IT_WORKS = {
  label: 'Why it works',
  headline: 'Iron + Vitamin C.\nBetter together.',
  body: 'Most people know iron matters. Fewer know Vitamin C helps your body absorb it. LUMA brings both together in one functional hydration drink.',
  stat: '85%',
  statLabel: 'better absorption',
  statNote: 'Vitamin C can enhance iron absorption by up to 85%.',
  image: '/images/iron-vitamin-c.png',
}

export const INGREDIENTS = {
  label: 'What\'s inside',
  headline: 'Everything you need.\nNothing you don\'t.',
  cards: [
    {
      title: 'Iron + Vitamin C',
      body: 'Vitamin C helps your body absorb iron more effectively.',
      icon: 'shield',
    },
    {
      title: 'B Vitamins',
      body: 'Supports energy and mood without the sugar-hit energy drink feel.',
      icon: 'zap',
    },
    {
      title: 'Electrolytes',
      body: 'Light hydration support for real life, not just workout life.',
      icon: 'droplet',
    },
    {
      title: '250ml Can',
      body: 'Small enough for your bag. Useful enough for your daily routine.',
      icon: 'cube',
    },
  ],
}

export const FLAVOURS_SECTION = {
  label: 'Flavours',
  headline: 'Two flavours.\nZero boring.',
  subline: 'Same functional hydration. Two bold flavours that hit different.',
  cta: { label: 'Explore Flavours', href: '/flavours' },
  image: '/images/flavours-both-cans.png',
  items: [
    {
      name: 'Strawberry Kiwi',
      tagline: 'Bright, fresh and lightly sweet.',
      description: 'Juicy strawberry meets crisp kiwi. Light, refreshing, and perfectly balanced.',
      color: '#D91E24',
      colorLight: '#FEE2E2',
    },
    {
      name: 'Blackberry',
      tagline: 'Smooth, bold and subtly tart.',
      description: 'Bold, ripe blackberry with a clean finish. Smooth, slightly tart, and seriously refreshing.',
      color: '#422964',
      colorLight: '#EDE9FE',
    },
  ],
}

export const LIFESTYLE = {
  label: 'When to drink it',
  headline: 'Your daily reset —\nwhenever you need it.',
  image: '/images/made-for-real-life.png',
  cards: [
    { title: 'Flat, foggy or off', description: 'Replenish, rehydrate and feel like yourself.' },
    { title: 'Before a long day', description: 'Hydrate, boost energy and head out the door.' },
    { title: 'After training', description: 'Rehydrate, replace iron and support recovery.' },
    { title: 'Afternoon slump', description: 'Refresh, re-energise and power through your day.' },
  ],
}

export const FAQ_ITEMS = [
  {
    q: 'Is LUMA a sports drink?',
    a: 'No. LUMA is a functional hydration drink designed for everyday use — not just the gym.',
  },
  {
    q: 'Is LUMA an energy drink?',
    a: 'No. LUMA is not built around caffeine or a sugar hit. It\'s built around iron, Vitamin C, B vitamins and electrolytes.',
  },
  {
    q: 'Why Iron + Vitamin C?',
    a: 'Vitamin C helps your body absorb iron more effectively — up to 85% better. Most people know iron matters. Fewer know how to absorb it properly.',
  },
  {
    q: 'What flavours are launching?',
    a: 'Strawberry Kiwi and Blackberry. Two bold flavours. Same functional hydration.',
  },
  {
    q: 'Where can I buy it?',
    a: 'We\'re launching soon. Join the waitlist for first access, flavour drops and launch updates.',
  },
  {
    q: 'How much iron is in each can?',
    a: 'Each 250ml can contains a functional dose of iron alongside Vitamin C to help your body absorb it. Full nutritional information will be available at launch.',
  },
]

export const WAITLIST = {
  headline: 'Your daily reset\nis coming.',
  body: 'Join the waitlist for launch updates, flavour drops and the first chance to try LUMA.',
  placeholder: 'Enter your email',
  button: 'Join Waitlist',
  successMessage: "You're on the list. We'll be in touch.",
}

export const FOOTER = {
  tagline: 'Feel Like Yourself Again.',
  links: [
    { label: 'About', href: '/about' },
    { label: 'Flavours', href: '/flavours' },
    { label: 'FAQ', href: '/#faq' },
    { label: 'Contact', href: 'mailto:hello@lumahydration.com.au' },
  ],
  socials: [
    { label: 'Instagram', href: '#' },
    { label: 'TikTok', href: '#' },
  ],
  disclaimer: 'This information is general only and is not intended to diagnose, treat, cure or prevent any disease. Always read the label and use as directed.',
}

// ─── ABOUT PAGE ───

export const ABOUT_PAGE = {
  hero: {
    headline: 'Built for the days\nyou feel off.',
    body: 'LUMA started with a simple question: why isn\'t there a hydration drink that actually works for women?',
    image: '/images/hero-lifestyle.png',
  },
  story: {
    label: 'Our story',
    headline: 'The problem\nwas obvious.',
    body: [
      'Iron matters. Especially for women. But most people don\'t absorb it well — and most hydration drinks ignore it completely.',
      'LUMA was built to fix that. Iron enhanced with Vitamin C for up to 85% better absorption, B vitamins for energy, and electrolytes for hydration. All in one 250ml can.',
      'No sugar hit. No caffeine crash. No clinical supplement vibes. Just functional hydration that feels good and works.',
    ],
  },
  values: [
    { title: 'Function first', body: 'Every ingredient earns its place. No filler. No fluff.' },
    { title: 'Made for real life', body: 'Not just the gym. Not just athletes. For every day you need a reset.' },
    { title: 'No compromises', body: 'Premium taste, premium ingredients, premium design. All of it.' },
  ],
}

// ─── FLAVOURS PAGE ───

export const FLAVOURS_PAGE = {
  hero: {
    headline: 'Two flavours.\nZero boring.',
    body: 'Same functional hydration you love. Two bold flavours that hit different.',
    image: '/images/flavours-both-cans.png',
  },
  flavours: [
    {
      name: 'Strawberry Kiwi',
      tagline: 'Bright, fresh and lightly sweet.',
      description: 'Juicy strawberry meets crisp kiwi. Light, refreshing, and perfectly balanced. The one you reach for on a warm afternoon or after a morning workout.',
      color: '#D91E24',
      colorLight: '#FEE2E2',
      colorDark: '#991B1B',
    },
    {
      name: 'Blackberry',
      tagline: 'Smooth, bold and subtly tart.',
      description: 'Bold, ripe blackberry with a clean finish. Smooth, slightly tart, and seriously refreshing. The one you keep in the fridge for when you need it most.',
      color: '#422964',
      colorLight: '#EDE9FE',
      colorDark: '#2E1A47',
    },
  ],
  sharedIngredients: 'Both flavours contain Iron + Vitamin C, B vitamins and electrolytes.',
}

// ─── IMAGES ───

export const IMAGES = {
  heroDramatic: '/images/hero-dramatic.png',
  heroLifestyle: '/images/hero-lifestyle.png',
  flatFoggyOff: '/images/flat-foggy-off.png',
  ironVitaminC: '/images/iron-vitamin-c.png',
  flavoursBothCans: '/images/flavours-both-cans.png',
  madeForRealLife: '/images/made-for-real-life.png',
  dailyReset: '/images/daily-reset.png',
  fridgeCans: '/images/fridge-cans.png',
}
