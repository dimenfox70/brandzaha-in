// BrandZaha — the service shop (/shop): the starting catalogue. Services listed like products, without prices.
// A visitor adds services to a cart, sets how many posts / reels / pages / months they
// want, and sends the request; the team replies with scope and a quote.
//
// counts: the countable deliverables a visitor can change with − / +.
//   key    stored in the cart        label  shown next to the stepper
//   unit   [singular, plural] in summaries ("12 posts")
//   start  value when added   min / max / step  limits (also enforced on the server)
// Items without counts are added as a single service.

export const shopCategories = [
  { id: 'social', label: 'Social media', icon: 'instagram' },
  { id: 'branding', label: 'Branding & design', icon: 'palette' },
  { id: 'web', label: 'Websites & stores', icon: 'code' },
  { id: 'marketing', label: 'Ads & SEO', icon: 'megaphone' },
  { id: 'apps', label: 'Apps & software', icon: 'device' },
  { id: 'ai', label: 'AI & automation', icon: 'spark' },
];

export const shopItems = [
  // Social media
  {
    id: 'social-posts', cat: 'social', icon: 'instagram', popular: true,
    title: 'Social media posts',
    tagline: 'Scroll-stopping creatives for Instagram & Facebook',
    points: ['Custom designs in your brand style', 'Captions & hashtags written for you', 'Single posts or carousels', '2 rounds of changes'],
    counts: [{ key: 'posts', label: 'Posts', unit: ['post', 'posts'], start: 8, min: 1, max: 60, step: 1 }],
  },
  {
    id: 'reels', cat: 'social', icon: 'video', popular: true,
    title: 'Reels & short videos',
    tagline: 'Edited reels people actually watch',
    points: ['Hook & script ideas', 'Editing, captions & music', 'Cover image for every reel', 'Ready for Reels, Shorts & Stories'],
    counts: [{ key: 'reels', label: 'Reels', unit: ['reel', 'reels'], start: 4, min: 1, max: 30, step: 1 }],
  },
  {
    id: 'stories', cat: 'social', icon: 'camera',
    title: 'Story designs',
    tagline: 'Daily stories that keep you top of mind',
    points: ['Offer, poll & countdown stories', 'Highlight covers for your profile', 'Matched to your posts', 'Editable templates included'],
    counts: [{ key: 'stories', label: 'Stories', unit: ['story', 'stories'], start: 10, min: 1, max: 90, step: 1 }],
  },
  {
    id: 'social-management', cat: 'social', icon: 'heart', popular: true,
    title: 'Social media management',
    tagline: 'We run your accounts, end to end',
    points: ['Monthly content calendar', 'Posting at the best times', 'Comment & DM replies', 'Monthly growth report'],
    counts: [
      { key: 'posts', label: 'Posts / month', unit: ['post a month', 'posts a month'], start: 12, min: 4, max: 60, step: 1 },
      { key: 'reels', label: 'Reels / month', unit: ['reel a month', 'reels a month'], start: 4, min: 0, max: 30, step: 1 },
      { key: 'months', label: 'Months', unit: ['month', 'months'], start: 3, min: 1, max: 12, step: 1 },
    ],
  },

  // Branding & design
  {
    id: 'logo', cat: 'branding', icon: 'pen', popular: true,
    title: 'Logo design',
    tagline: 'A logo that’s unmistakably yours',
    points: ['3 logo concepts to choose from', 'Colour & font pairing', 'All files: PNG, SVG, PDF', '2 rounds of changes'],
  },
  {
    id: 'brand-identity', cat: 'branding', icon: 'palette',
    title: 'Brand identity kit',
    tagline: 'Everything your brand needs to look consistent',
    points: ['Logo, colours & fonts', 'Brand guidelines (PDF)', 'Business card & letterhead', 'Social media profile kit'],
  },
  {
    id: 'packaging', cat: 'branding', icon: 'bag',
    title: 'Packaging & label design',
    tagline: 'Packs that sell from the shelf',
    points: ['Front, back & side panels', '3D mockups before printing', 'Print-ready files with dielines', 'Matched to your brand'],
    counts: [{ key: 'designs', label: 'Designs', unit: ['design', 'designs'], start: 1, min: 1, max: 20, step: 1 }],
  },
  {
    id: 'brochure', cat: 'branding', icon: 'book',
    title: 'Brochure & catalogue',
    tagline: 'Show your range, beautifully',
    points: ['Layout & content flow', 'Products & photos placed', 'Print and digital (PDF) versions', '2 rounds of changes'],
    counts: [{ key: 'pages', label: 'Pages', unit: ['page', 'pages'], start: 8, min: 2, max: 60, step: 2 }],
  },

  // Websites & stores
  {
    id: 'website', cat: 'web', icon: 'code', popular: true,
    title: 'Business website',
    tagline: 'A fast, custom site that brings enquiries',
    points: ['Custom, mobile-first design', 'Fast & SEO-ready', 'Contact form & WhatsApp button', 'Easy for you to update'],
    counts: [{ key: 'pages', label: 'Pages', unit: ['page', 'pages'], start: 5, min: 1, max: 40, step: 1 }],
  },
  {
    id: 'store', cat: 'web', icon: 'cart', popular: true,
    title: 'E-commerce store',
    tagline: 'Shopify, WooCommerce or custom — built to sell',
    points: ['Payments, shipping & GST set up', 'Product listings done for you', 'Mobile-first checkout', 'Training to run your store'],
    counts: [{ key: 'products', label: 'Products listed', unit: ['product listed', 'products listed'], start: 25, min: 5, max: 500, step: 5 }],
  },
  {
    id: 'landing-page', cat: 'web', icon: 'bolt',
    title: 'Landing page',
    tagline: 'One page, built for ads and leads',
    points: ['Designed to convert ad traffic', 'Lead form to your email or CRM', 'WhatsApp & call buttons', 'Loads in under 2 seconds'],
  },
  {
    id: 'website-care', cat: 'web', icon: 'shield',
    title: 'Website care & updates',
    tagline: 'We keep your site fast, safe and fresh',
    points: ['Updates & daily backups', 'Security monitoring', 'Content & banner changes', 'Speed checks'],
    counts: [{ key: 'months', label: 'Months', unit: ['month', 'months'], start: 3, min: 1, max: 12, step: 1 }],
  },

  // Ads & SEO
  {
    id: 'ads', cat: 'marketing', icon: 'megaphone', popular: true,
    title: 'Google & Meta ads',
    tagline: 'Ads that bring leads, not just likes',
    points: ['Campaign strategy & setup', 'Ad creatives & copy', 'Audience targeting', 'Weekly optimisation & reports'],
    counts: [{ key: 'months', label: 'Months', unit: ['month', 'months'], start: 1, min: 1, max: 12, step: 1 }],
  },
  {
    id: 'seo', cat: 'marketing', icon: 'search',
    title: 'SEO',
    tagline: 'Get found on Google',
    points: ['Keyword research', 'On-page & technical fixes', 'Google Business Profile', 'Monthly ranking report'],
    counts: [{ key: 'months', label: 'Months', unit: ['month', 'months'], start: 3, min: 1, max: 12, step: 1 }],
  },
  {
    id: 'email-whatsapp', cat: 'marketing', icon: 'mail',
    title: 'Email & WhatsApp campaigns',
    tagline: 'Bring customers back, again and again',
    points: ['Campaign design & copy', 'Customer list segments', 'Automated follow-ups', 'Open & click reports'],
    counts: [{ key: 'campaigns', label: 'Campaigns', unit: ['campaign', 'campaigns'], start: 4, min: 1, max: 30, step: 1 }],
  },

  // Apps & software
  {
    id: 'mobile-app', cat: 'apps', icon: 'device',
    title: 'Mobile app',
    tagline: 'iOS & Android apps people keep',
    points: ['UX design & clickable prototype', 'iOS & Android', 'Admin panel', 'App Store & Play Store launch'],
  },
  {
    id: 'custom-software', cat: 'apps', icon: 'grid',
    title: 'Custom software (ERP · CRM · HRM)',
    tagline: 'Built around how you actually work',
    points: ['Your workflow, not a template', 'Roles & permissions', 'Reports & dashboards', 'Training & support'],
  },
  {
    id: 'security-audit', cat: 'apps', icon: 'shield',
    title: 'Security audit',
    tagline: 'Find the gaps before someone else does',
    points: ['Website & server scan', 'Penetration testing', 'Prioritised fix list', 'Re-test after fixes'],
  },

  // AI & automation
  {
    id: 'ai-chatbot', cat: 'ai', icon: 'spark', popular: true,
    title: 'AI chatbot',
    tagline: 'Answers customers 24×7 and captures leads',
    points: ['Trained on your business', 'Website & WhatsApp', 'Leads sent to your CRM', 'Hindi & English'],
  },
  {
    id: 'ai-voice-agent', cat: 'ai', icon: 'mic',
    title: 'AI voice agent',
    tagline: 'Talks to callers and qualifies leads',
    points: ['Natural Hindi & English voice', 'Asks your qualifying questions', 'Call summaries to your CRM', 'On your website or phone line'],
  },
  {
    id: 'zaha-shopify', cat: 'ai', icon: 'bag',
    title: 'Zaha AI shopping assistant',
    tagline: 'An AI salesperson for your Shopify store',
    points: ['Finds products in your live catalogue', 'Size picker & add to bag in chat', 'Installs in about 20 minutes', 'Or we set it up for you in a day'],
  },
  {
    id: 'automation', cat: 'ai', icon: 'layers',
    title: 'Workflow automation',
    tagline: 'Fewer manual tasks, fewer mistakes',
    points: ['Connect CRM, sheets & WhatsApp', 'Automatic follow-ups', 'Reports on autopilot', 'Alerts when something needs you'],
  },
];

// The live catalogue (edited in /admin) is read through lib/content.js; this file is the
// starting data it was seeded from.
export { clampCount, unitText, cartLine } from './shopUtils';

export default shopItems;
