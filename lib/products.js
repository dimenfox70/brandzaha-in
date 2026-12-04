// BrandZaha's own products, shown as a shuffle stack on the home page (components/ProductStack).
//
// Logo and screenshot: drop files in public/products/<slug>/ and rebuild —
//   logo.(svg|png|webp)            square logo, shown on the card and in the list
//   shot.(jpg|png|webp)            a screenshot of the product (16:10 looks best)
// Until they exist, the card shows a monogram and an illustration in the product's colour.
export const products = [
  {
    slug: 'zaha-ai',
    name: 'Zaha AI',
    mono: 'Z',
    tag: 'AI shopping assistant for Shopify',
    blurb: 'Zaha chats with your shoppers, finds the right product from your live catalogue, lets them try it on and adds it to the bag inside the chat.',
    stack: ['Shopify app', 'Photo try-on', 'Live try-on'],
    metric: 'Live on Shopify',
    accent: '#d8ff36',
    href: '/ai-shopping-assistant',
    cta: 'See Zaha AI',
  },
  {
    slug: 'bz-flow',
    name: 'BZ Flow',
    mono: 'BZ',
    tag: 'ERP & CRM for your team',
    blurb: 'BZ Flow runs the business side in one place: leads, clients, projects, tasks, invoices and expenses, hosted on your own server.',
    stack: ['CRM', 'Projects & tasks', 'Invoicing'],
    metric: 'Runs on your own server',
    accent: '#6f93ff',
    href: '/contact?subject=BZ%20Flow%20demo',
    cta: 'Ask for a demo',
  },
  {
    slug: 'virtual-try-on',
    name: 'Virtual Try-On',
    mono: 'VT',
    tag: 'Photo + live camera try-on app',
    blurb: 'Shoppers see an outfit on themselves from one photo, or live in their camera as they move. Only the garment changes. White-label, for your brand.',
    stack: ['Photo try-on', 'Live try-on', 'White-label'],
    metric: 'Real-time, in the browser',
    accent: '#ff6fae',
    href: '/contact?subject=Virtual%20try-on%20app',
    cta: 'Ask for a demo',
  },
  {
    slug: 'conversion-chatbot',
    name: 'Conversion Chatbot',
    mono: 'CB',
    tag: 'AI chatbot for e-commerce websites',
    blurb: 'An AI chatbot for your online store that answers shoppers’ questions, suggests products and collects leads, so more visitors become customers.',
    stack: ['Any website', 'Product answers', 'Lead capture'],
    metric: 'Works on any store',
    accent: '#44e6c6',
    href: '/contact?subject=Conversion%20chatbot',
    cta: 'Ask for a demo',
  },
  {
    slug: 'bz-trypost',
    name: 'BZ TryPost',
    mono: 'TP',
    tag: 'Social media scheduler',
    blurb: 'Plan, write and schedule posts for all your social accounts from one calendar, and keep every brand’s content in one place.',
    stack: ['Scheduling', 'Multi-account', 'Content calendar'],
    metric: 'All accounts, one calendar',
    accent: '#ffb547',
    href: '/contact?subject=BZ%20TryPost',
    cta: 'Ask for a demo',
  },
];
export default products;
