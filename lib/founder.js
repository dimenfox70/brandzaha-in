// Founder profile: every word on /founder-himanshi-shrivastav lives here.
// The structured data (lib/schema.js) reads the same values, so the page and
// the markup always agree. Keep both truthful; edit here, not in the page.
//
// Photo, short intro, quote, full story and profile links are edited in /admin → Founder
// (saved in shared/content/founder.json); the values below are the starting text.
// Pages read the merged result with getFounder() from lib/content.js.

import { site } from './site';

export const founder = {
  path: '/founder-himanshi-shrivastav',
  name: 'Himanshi Shrivastav',
  givenName: 'Himanshi',
  familyName: 'Shrivastav',
  role: 'Founder & Sole Proprietor',
  organization: site.orgName,
  photo: '/founder.webp',
  location: { city: 'Jaipur', region: 'Rajasthan', country: 'India', countryCode: 'IN' },

  seo: {
    title: `Himanshi Shrivastav — Founder of ${site.orgName}`,
    description: `Himanshi Shrivastav is the Founder of ${site.orgName}, a Jaipur agency for branding, websites, e-commerce and AI-powered automation.`,
  },

  heading: { name: 'Himanshi Shrivastav', title: 'Founder of Brandzaha' },
  lead: `Founder and Proprietor of ${site.orgName}.`,

  // Short intro for the founder section on Home and About.
  intro: [
    `Himanshi founded BrandZaha in ${site.founded} in Jaipur with a simple brief: make work that looks unforgettable and actually performs. She leads the studio’s creative direction — from brand systems and websites to e-commerce and AI experiences for founders across India.`,
    'Her approach is hands-on and detail-obsessed: listen first, design with intent, and stay close after launch.',
  ],
  quote: '',

  // Full story on the founder page. First paragraph doubles as the Person description in structured data.
  bio: [
    `Himanshi Shrivastav is the Founder and Proprietor of ${site.orgName}, an agency focused on creative branding, digital experiences, website development, e-commerce solutions and AI-powered automation.`,
    `She founded Brandzaha in ${site.founded} in Jaipur, Rajasthan, and leads the studio’s creative direction.`,
    'Through Brandzaha, she works with businesses to build their digital presence, improve customer experiences and implement technology-driven solutions.',
    'Brandzaha also builds its own products, including Zaha, an AI shopping assistant for Shopify stores.',
  ],

  focus: {
    eyebrow: 'Focus areas',
    title: 'What she leads at Brandzaha.',
    items: [
      { title: 'Creative branding', text: 'Identities, brand guidelines and campaigns that make a business recognisable.', href: '/services' },
      { title: 'Digital experiences', text: 'Websites, apps and interactive work designed around how real customers behave.', href: '/work' },
      { title: 'Website development', text: 'Fast React and Next.js websites built for speed, search and conversion.', href: '/services' },
      { title: 'E-commerce solutions', text: 'Shopify, WooCommerce and custom stores built to sell.', href: '/ecommerce' },
      { title: 'AI-powered automation', text: 'Chatbots, voice agents, workflow automation and Zaha, the AI shopping assistant for Shopify.', href: '/ai-shopping-assistant' },
    ],
  },

  writing: { eyebrow: 'Writing', title: 'Articles by Himanshi.' },

  closing: {
    title: 'Work with Brandzaha.',
    text: 'Talk to Himanshi and the team about your brand, website, store or automation.',
    primary: { label: 'Start a project', href: '/contact' },
  },

  // Topics for the Person markup (knowsAbout). Match the focus areas above.
  knowsAbout: ['Creative branding', 'Digital experiences', 'Website development', 'E-commerce', 'AI-powered automation'],

  // Add verified profile URLs (LinkedIn, Instagram…) here; they go into the Person markup as sameAs.
  profiles: ['https://www.linkedin.com/in/himanshi-shrivastav16/'],
};

export default founder;
