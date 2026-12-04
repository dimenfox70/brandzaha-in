// Copy for the /grow campaign landing page (Google Maps businesses: websites, marketing, automation).
// Links can pre-select a business type: /grow?type=restaurant#automation

export const GROW_TYPES = {
  restaurant: { label: 'Restaurant / Café', for: 'restaurants and cafés' },
  salon: { label: 'Salon / Spa', for: 'salons and spas' },
  travel: { label: 'Travel agency', for: 'travel agencies' },
  decor: { label: 'Home décor / Furniture', for: 'home décor and furniture stores' },
  interior: { label: 'Interior design', for: 'interior designers' },
  agency: { label: 'Marketing / Design agency', for: 'marketing and design agencies' },
  solar: { label: 'Solar company', for: 'solar companies' },
  water: { label: 'Mineral water plant', for: 'mineral water plants' },
  other: { label: 'Other', for: 'local businesses' },
};

export const GROW_NEEDS = [
  { id: 'development', label: 'Development' },
  { id: 'marketing', label: 'Marketing' },
  { id: 'automation', label: 'Automation' },
  { id: 'unsure', label: 'Not sure' },
];

export const GROW_PROBLEMS = [
  { icon: 'globe', text: 'No website means customers can’t see your services, menu or prices.' },
  { icon: 'pin', text: 'An unclaimed Google listing means you can’t control your details or reply to reviews.' },
  { icon: 'star', text: 'Few reviews and photos lose you customers to competitors next door.' },
  { icon: 'whatsapp', text: 'Replying to every WhatsApp message by hand costs you hours every day.' },
];

export const GROW_PILLARS = [
  {
    id: 'development', icon: 'code', num: '01',
    title: 'Development', tagline: 'a website that works as hard as you do',
    intro: 'Fast, mobile-friendly websites and online stores built around how your customers actually buy.',
    items: [
      ['Business websites', 'clean, fast, mobile-first, with your services, gallery, location and contact.'],
      ['Online ordering and booking', 'menu ordering for restaurants, appointment booking for salons, tour and visa booking for travel agencies.'],
      ['Shopify stores and online catalogues', 'sell or showcase your products 24/7.'],
      ['Custom web apps and dashboards', 'CRMs, booking systems and internal tools.'],
      ['White-label development for agencies', 'we build websites, Shopify stores and apps under your brand, for your clients.'],
    ],
  },
  {
    id: 'marketing', icon: 'megaphone', num: '02',
    title: 'Marketing', tagline: 'get seen by the right customers',
    intro: 'Turn your Google Maps presence into a steady flow of enquiries.',
    items: [
      ['Google Business Profile', 'claim, verify and optimise your listing with photos, hours, services and posts.'],
      ['Reviews growth', 'a simple system to ask every customer for a review.'],
      ['Social media', 'Instagram and Facebook setup, content calendar, reels and posts.'],
      ['Ads', 'Google and Meta ads aimed at people near you who are ready to buy.'],
      ['Local SEO', 'rank higher when people search “near me”.'],
    ],
  },
  {
    id: 'automation', icon: 'bolt', num: '03',
    title: 'Automation', tagline: 'save hours every week',
    intro: 'Let technology handle the repetitive work so you can focus on customers.',
    items: [
      ['WhatsApp automation', 'instant replies, menus, booking confirmations and reminders.'],
      ['Lead capture and CRM', 'every enquiry from your website, WhatsApp and ads in one place.'],
      ['AI chatbots', 'answer common questions 24/7 on your website and WhatsApp.'],
      ['Follow-ups and review requests', 'automatic messages after every visit or order.'],
      ['Reports', 'see your enquiries, bookings and sales at a glance.'],
    ],
  },
];

export const GROW_WHO = [
  { type: 'restaurant', icon: 'heart', title: 'Restaurants and cafés', text: 'Menu website, online ordering, WhatsApp orders, food content.' },
  { type: 'salon', icon: 'spark', title: 'Salons and spas', text: 'Booking website, appointment reminders, Instagram growth.' },
  { type: 'travel', icon: 'globe', title: 'Travel agencies', text: 'Tour booking website, enquiry automation, travel CRM.' },
  { type: 'decor', icon: 'bag', title: 'Home décor and furniture', text: 'Online catalogue, Shopify store, WhatsApp catalogue.' },
  { type: 'agency', icon: 'layers', title: 'Marketing and design agencies', text: 'White-label development partner.' },
  { type: 'other', icon: 'pin', title: 'Other local businesses', text: 'Solar, mineral water plants, interior design and more: a website, leads and automation that fit.' },
];

export const GROW_STEPS = [
  { icon: 'phone', who: 'Step 1 · You', title: 'Book a free call', text: 'Tell us about your business (15 minutes).' },
  { icon: 'search', who: 'Step 2 · Us', title: 'Get your free growth plan', text: 'We review your Google listing and online presence and send clear recommendations.' },
  { icon: 'code', who: 'Step 3 · Together', title: 'We build and launch', text: 'You approve, we deliver.' },
  { icon: 'chart', who: 'Step 4 · You', title: 'You grow', text: 'Ongoing support whenever you need it.' },
];

export const GROW_FAQ = [
  ['How long does a website take?', 'Most business websites are ready in 1–3 weeks, depending on pages and features.'],
  ['Do I need to know anything technical?', 'No. We handle everything and show you how to update things yourself.'],
  ['Can you work with businesses outside India?', 'Yes. We work with clients in India, the UAE and internationally.'],
  ['What does it cost?', 'It depends on what you need. Book a free call and we’ll send a plan and quote for your business.'],
  ['Do you offer support after launch?', 'Yes. Maintenance and growth support are available.'],
];
