// brandzaha.in — services for brands in the UAE, the US and worldwide.
// Each service is a section of /services (anchor = slug). `items` are what the service covers.

export const serviceHref = (slug) => `/services#${slug}`;

export const servicePages = [
  {
    slug: 'shopify-development',
    icon: 'cart',
    h1: 'Shopify Development',
    title: 'Shopify Development',
    card: 'Store setup, custom themes, migrations, apps and Shopify Plus.',
    intro: 'We set up new Shopify stores, design custom themes, migrate stores from other platforms and speed up existing ones. Six of the online stores in our portfolio run on Shopify, including House of Serene in Dubai.',
    items: ['New store setup: payments, shipping, taxes, products and policies', 'Custom theme design and theme customisation', 'Migration from WooCommerce, Wix and other platforms', 'Shopify app integration and custom apps', 'Speed and conversion fixes for existing stores'],
  },
  {
    slug: 'web-development',
    icon: 'code',
    h1: 'Website & Web App Development',
    title: 'Website & Web App Development',
    card: 'Fast, custom websites and web apps in Next.js and React.',
    intro: 'Custom websites and web applications, hand-built in React and Next.js: mobile-first, SEO-friendly and quick to load, from a five-page company site to portals and dashboards with logins.',
    items: ['Company and brand websites', 'Landing pages for ads and launches', 'Web apps, portals and dashboards', 'Website redesigns that keep your search rankings', 'SEO basics built in: structured data, sitemaps, fast Core Web Vitals'],
  },
  {
    slug: 'branding',
    icon: 'palette',
    h1: 'Branding & Design',
    title: 'Branding & Design',
    card: 'Logos, brand identity, packaging and UI/UX design.',
    intro: 'Brand identities that look right on a storefront, a phone screen and a shipping box: logo, colours, type, packaging and the design system your website and social media will use.',
    items: ['Logo and brand identity', 'Brand guidelines and design systems', 'Packaging and label design', 'UI/UX design for websites and apps', 'Pitch decks and brand collateral'],
  },
  {
    slug: 'performance-marketing',
    icon: 'megaphone',
    h1: 'Google & Meta Ads',
    title: 'Google & Meta Ads',
    card: 'Paid campaigns on Google, Instagram and Facebook that track every sale.',
    intro: 'Search, Shopping and Performance Max campaigns on Google, and Instagram and Facebook campaigns on Meta, set up with proper conversion tracking so you can see what each dirham or dollar brings back.',
    items: ['Google Search, Shopping and Performance Max', 'Instagram and Facebook ads', 'Conversion tracking with GA4 and the Meta pixel', 'Landing pages built for the campaign', 'Monthly reports in plain language'],
  },
  {
    slug: 'social-media',
    icon: 'camera',
    h1: 'Social Media Content',
    title: 'Social Media Content',
    card: 'Reels, posts and content calendars for Instagram and Facebook.',
    intro: 'A monthly content plan, designed posts and carousels, and edited reels for Instagram and Facebook, made for your audience and approved by you before anything goes live.',
    items: ['Monthly content calendar', 'Designed posts and carousels', 'Reels: scripting and editing', 'Captions and hashtags', 'Profile setup and highlights'],
  },
  {
    slug: 'seo',
    icon: 'search',
    h1: 'SEO',
    title: 'SEO',
    card: 'Technical SEO, local SEO and content that ranks.',
    intro: 'Search engine optimisation for brands selling in the UAE, the US or worldwide: fixing what stops Google from reading your site, ranking for “near me” searches in your city, and content that answers what your customers search for.',
    items: ['Technical SEO audit and fixes', 'Local SEO and Google Business Profile', 'Keyword research for your market', 'On-page SEO and content', 'Shopify and e-commerce SEO'],
  },
  {
    slug: 'ai-automation',
    icon: 'spark',
    h1: 'AI Chatbots & Automation',
    title: 'AI Chatbots & Automation',
    card: 'AI shopping assistants, WhatsApp automation and lead capture.',
    intro: 'AI assistants that answer customer questions on your website and WhatsApp, and automations that move every enquiry into one place, so leads get a reply at 3 a.m. as well as 3 p.m.',
    items: ['AI chatbots for websites and WhatsApp', 'Zaha AI shopping assistant for Shopify stores', 'WhatsApp automation: replies, confirmations, reminders', 'Lead capture into your CRM', 'Follow-up and review-request messages'],
  },
  {
    slug: 'mobile-apps',
    icon: 'device',
    h1: 'Mobile App Development',
    title: 'Mobile App Development',
    card: 'iOS and Android apps for stores, bookings and services.',
    intro: 'iOS and Android apps for e-commerce, bookings and service businesses, built cross-platform so one codebase runs on both, and connected to your website, store and back office.',
    items: ['Cross-platform iOS and Android apps', 'Shopping apps connected to your store', 'Booking and customer apps', 'Admin dashboards and APIs', 'App Store and Google Play launch'],
  },
  {
    slug: 'white-label',
    icon: 'layers',
    h1: 'White-label Development for Agencies',
    title: 'White-label Development for Agencies',
    card: 'We build websites, Shopify stores and apps under your agency’s name.',
    intro: 'For marketing and design agencies: we build the websites, Shopify stores and apps you sell, under your brand. Your client relationship stays yours; we work as your development team in the background.',
    items: ['Websites and Shopify stores built from your designs', 'Your brand on every handover', 'Work through your project tools and channels', 'Ongoing maintenance for your clients', 'Happy to work under your NDA'],
  },
  {
    slug: 'dedicated-developers',
    icon: 'user',
    h1: 'Dedicated Developers',
    title: 'Dedicated Developers',
    card: 'A Shopify, React or Next.js developer working on your projects every month.',
    intro: 'When you have a steady stream of work, a dedicated developer is simpler than a new quote each time: a Shopify, React or Next.js developer who learns your stores and products and works through your task list every month.',
    items: ['Shopify developers', 'React and Next.js developers', 'Monthly plans', 'Updates in your tools: Slack, email or WhatsApp', 'Scale up or down as work changes'],
  },
];

export const servicePageBySlug = Object.fromEntries(servicePages.map((p) => [p.slug, p]));
