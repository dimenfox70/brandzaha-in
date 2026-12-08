// BrandZaha — central site configuration (single source of truth).
export const site = {
  name: 'BrandZaha',
  // Organization name used in structured data and on the founder page.
  orgName: 'Brandzaha Creative Agency',
  tagline: 'Shopify, Web & Marketing Agency for the UAE & US',
  domain: 'https://brandzaha.in', // the global site; brandzaha.com is the India site
  mainSite: 'https://brandzaha.com',
  founded: 2017,
  newsDomain: '',
  // ElevenLabs voice agent behind the chat's "Talk to Zaha" button (public agent id, no key needed).
  voiceAgentId: 'agent_4901m83h2zskfdqa9t4akbfef2xp',
  // BZFlow (Perfex) Web-to-Lead form "Website leads (auto)": every website lead is created here.
  crmLeadFormUrl: 'https://bzflow.brandzaha.com/forms/wtl/1f22df861c9b1628fe4d761cc65b62a5',
  contact: {
    address: '606 C, 7th Floor, Gordhan Sky, Jhotwara, Jaipur, Rajasthan 302012',
    city: 'Jaipur',
    region: 'Rajasthan',
    postal: '302012',
    country: 'IN',
    phone: '+91-6376509220',
    phoneRaw: '916376509220',
    email: 'Brandzaha@gmail.com',
    rightsEmail: 'himanshi@brandzaha.com', // founder: copyright & permission requests (/copyright)
    hours: 'Mon–Sat, 10:00 AM – 7:00 PM',
    maps: 'https://www.google.com/maps/search/?api=1&query=Gordhan+Sky+Jhotwara+Jaipur',
  },
  social: {
    Instagram: 'https://www.instagram.com/brandzaha',
    LinkedIn: 'https://www.linkedin.com/company/brandzaha',
    Facebook: 'https://www.facebook.com/brandzaha',
    YouTube: 'https://www.youtube.com/@brandzaha',
  },
  analytics: { gtm: 'GTM-PF8QR9LK', ga4: 'G-B2B6188HCL' },
  accent: '#d8ff36',
  nav: [
    { label: 'Home', url: '/' },
    { label: 'Services', url: '/services' },
    { label: 'E-commerce', url: '/ecommerce' },
    { label: 'UAE', url: '/uae', highlight: true },
    { label: 'USA', url: '/usa', highlight: true },
    { label: 'Work', url: 'https://brandzaha.com/work' },
    { label: 'About', url: '/about' },
    { label: 'Contact', url: '/contact' },
  ],
};

export default site;

// Public address of the What's New feed (or one post in it).
export const newsUrl = (slug = '') => {
  const base = site.newsDomain ? `${site.newsDomain}/` : `${site.domain}/news`;
  return slug ? `${base}#${slug}` : base;
};
