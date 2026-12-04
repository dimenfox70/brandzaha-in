// "Zaha for Shopify": the short lead page at /zaha-for-shopify.
// Every word, link and image path on that page lives here.
//
// How-to guide images (rebuild after adding; a missing file shows the built-in illustration):
//   public/zaha/how-to/step-1.png … step-5.png   (.png, .jpg or .webp all work)
//   Best size: 1600 × 1000 (16:10) desktop screenshots. Other sizes are letterboxed, not cropped.

import { site } from './site';

const slug = '/zaha-for-shopify';
const enc = encodeURIComponent;

const whatsappText = 'Hi BrandZaha, I’d like a demo of Zaha AI try-on for my Shopify store.';
const emailSubject = 'Zaha for Shopify: demo request';
const emailBody = 'Hi BrandZaha team,\n\nI’d like to see Zaha on my Shopify store.\n\nStore URL: \nBest time to call: \n\nThanks,\n';

export const contact = {
  whatsapp: `https://wa.me/${site.contact.phoneRaw}?text=${enc(whatsappText)}`,
  // Prefilled WhatsApp message after a form is sent, so the lead can nudge us straight away.
  whatsappAfter: ({ name, store }) =>
    `https://wa.me/${site.contact.phoneRaw}?text=${enc(`Hi, I’m ${name}. I just filled in the Zaha form${store ? ` for ${store}` : ''}.`)}`,
  email: `mailto:${site.contact.email}?subject=${enc(emailSubject)}&body=${enc(emailBody)}`,
  emailAddress: site.contact.email,
  phone: site.contact.phone,
  phoneHref: `tel:${site.contact.phone}`,
  phonePretty: '+91 63765 09220',
  hours: site.contact.hours,
};

export const zahaShopify = {
  slug,
  fullPage: '/ai-shopping-assistant',
  setupDay: `/contact?subject=${enc('Zaha setup day')}`,

  seo: {
    title: 'Zaha AI Try-On & Shopping Assistant for Shopify',
    description:
      'Add Zaha to your Shopify store: an AI assistant that finds products, lets shoppers try clothes on and adds to bag in the chat. Book a demo or sign up.',
    ogAlt: 'Zaha AI try-on and shopping assistant for Shopify, by BrandZaha',
  },

  hero: {
    pill: { tag: 'Shopify app', text: 'By BrandZaha' },
    title: ['AI try-on &', 'shopping assistant', 'for Shopify.'],
    lead: 'Zaha chats with your shoppers, finds the right product from your live catalogue, and lets them see it on themselves before they buy.',
    points: [
      'Installs in about 20 minutes, no code',
      'Photo and live camera try-on',
      'Add to bag inside the chat',
    ],
    talk: 'Rather talk now?',
  },

  form: {
    title: 'Get Zaha on your store',
    intentLabel: 'What would you like to do?',
    intents: {
      demo: {
        label: 'Book a demo',
        note: 'A short call where we show Zaha on a live store and answer your questions.',
        submit: 'Book my demo',
        formName: 'Zaha for Shopify: Demo request',
        doneText: 'We’ll message you on WhatsApp to fix a time for your demo.',
      },
      signup: {
        label: 'Sign up',
        note: 'Send your store address and we’ll send your private install link.',
        submit: 'Sign up',
        formName: 'Zaha for Shopify: Sign up',
        doneText: 'We’ll send your private install link to your WhatsApp and email.',
      },
    },
    fields: {
      name: { label: 'Your name', placeholder: 'Full name' },
      email: { label: 'Work email', placeholder: 'you@brand.com' },
      phone: { label: 'WhatsApp number', placeholder: '+91 98765 43210' },
      store: { label: 'Shopify store', placeholder: 'yourstore.myshopify.com', hint: 'Optional' },
      time: {
        label: 'Best time to call',
        options: ['Morning (10 AM – 1 PM)', 'Afternoon (1 – 4 PM)', 'Evening (4 – 7 PM)'],
      },
    },
    errors: {
      name: 'Please enter your name.',
      email: 'Please enter a valid email address.',
      phone: 'Please enter a WhatsApp number we can reach.',
    },
    sending: 'Sending…',
    privacy: 'We reply within one business day, Mon–Sat. No spam. Privacy policy: brandzaha.com/privacy-policy',
    done: {
      title: (name) => `Thanks, ${name}.`,
      faster: 'Want a faster reply?',
      whatsapp: 'Message us on WhatsApp',
      again: 'Send another request',
    },
    networkError: `Network error. Please try again, or email ${site.contact.email}.`,
  },

  stats: [
    { value: '~20 min', label: 'To install on Shopify' },
    { value: '0', label: 'Lines of code to write' },
    { value: '15–30s', label: 'For a photo try-on' },
    { value: '0', label: 'Shopper photos stored' },
  ],

  flow: {
    eyebrow: 'What shoppers see',
    title: 'From question to bag in one chat.',
    steps: [
      { title: 'Ask in plain words', text: '“Linen shirt for a beach wedding, under ₹3,000.”' },
      { title: 'See real products', text: 'Zaha shows matching items from your catalogue, with live prices and stock.' },
      { title: 'Try it on', text: 'One photo, and the shopper sees the shirt on themselves.' },
      { title: 'Add to bag', text: 'Zaha checks the size and adds it to the bag, right in the chat.' },
    ],
    phone: {
      name: 'Zaha',
      status: 'Online',
      ask: 'Linen shirt for a beach wedding, under ₹3,000',
      found: '3 linen shirts under ₹3,000, all in stock:',
      products: [
        { name: 'Sand Linen', price: '₹2,490', color: '#d8c4a0', shade: '#b39d77' },
        { name: 'Sage Camp', price: '₹2,190', color: '#9fb391', shade: '#7c8f6f' },
        { name: 'Ivory Band', price: '₹2,790', color: '#efe8d8', shade: '#cfc6b2' },
      ],
      tryAsk: 'Can I see the sage one on me?',
      tryDone: 'Here you go:',
      before: 'You',
      after: 'Try-on',
      added: 'Sage Camp · M · added to bag',
      input: 'Ask Zaha anything…',
      label: 'Illustration of a shopper chatting with Zaha: product cards, a try-on and add to bag',
    },
  },

  features: {
    eyebrow: 'What Zaha does',
    title: 'A shop assistant that never logs off.',
    items: [
      { icon: 'search', title: 'Finds the right product', text: 'Shoppers ask in their own words. Zaha searches your live products, prices, sizes and stock.' },
      { icon: 'user', title: 'Photo try-on', text: 'One photo, and the shopper sees the outfit on themselves in about 15–30 seconds.' },
      { icon: 'video', title: 'Live camera try-on', text: 'Real-time try-on in the browser camera that moves with the shopper. On the upgrade plan.', badge: 'New' },
      { icon: 'bag', title: 'Add to bag in chat', text: 'Product cards with size pickers. Shoppers buy without leaving the chat.' },
      { icon: 'palette', title: 'Matches your brand', text: 'Set the name, greeting, colours and launcher position. Pin the products to show first.' },
      { icon: 'shield', title: 'Private by design', text: 'Shopper photos are used for the try-on, then discarded. Never stored.' },
    ],
  },

  guide: {
    eyebrow: 'How to use',
    title: 'Live in five steps.',
    lead: 'No developer needed. Here’s how your store goes from sign-up to its first try-on.',
    illustration: 'Illustration',
    enlarge: 'Enlarge screenshot',
    close: 'Close',
    steps: [
      {
        title: 'Sign up or book a demo',
        text: 'Fill in the form above with your yourstore.myshopify.com address. We send your private install link on WhatsApp or email.',
        image: '/zaha/how-to/step-1.png',
        alt: 'WhatsApp message from BrandZaha with a private Zaha install link',
        mock: 'message',
      },
      {
        title: 'Install the app',
        text: 'Open the link while signed in to your Shopify admin and click Install. Zaha then shows up under Apps.',
        image: '/zaha/how-to/step-2.png',
        alt: 'Shopify admin screen for installing the Zaha app',
        mock: 'install',
      },
      {
        title: 'Set up the assistant',
        text: 'Choose its name, greeting and colours, pin the products to recommend first, and switch on try-on for the product types you pick.',
        image: '/zaha/how-to/step-3.png',
        alt: 'Zaha app settings for name, colours, pinned products and try-on',
        mock: 'settings',
      },
      {
        title: 'Switch on the app embed',
        text: 'Go to Online Store → Themes → Customize → App embeds. Turn on “Zaha Assistant” and click Save.',
        image: '/zaha/how-to/step-4.png',
        alt: 'Shopify theme editor with the Zaha Assistant app embed turned on',
        mock: 'embed',
      },
      {
        title: 'Shoppers start chatting',
        text: 'The Zaha button appears on your store. Shoppers ask, try on and add to bag, on phone or desktop.',
        image: '/zaha/how-to/step-5.png',
        alt: 'A Shopify store with the Zaha chat open on a product page',
        mock: 'store',
      },
    ],
    setup: { prefix: 'Rather we do it?', label: 'Our team sets Zaha up for you in one day for ₹599.' },
  },

  talk: {
    eyebrow: 'Talk to us',
    title: 'Real people, quick replies.',
    lead: 'Ask anything about Zaha, pricing or setup. We’re a team in Jaipur and we answer ourselves.',
    channels: [
      { key: 'whatsapp', icon: 'whatsapp', title: 'WhatsApp', note: 'Fastest reply', cta: 'Chat on WhatsApp' },
      { key: 'email', icon: 'mail', title: 'Email', note: 'Reply within one business day', cta: 'Write to us' },
      { key: 'phone', icon: 'phone', title: 'Call', note: site.contact.hours, cta: 'Call now' },
    ],
  },

  faq: {
    eyebrow: 'FAQ',
    title: 'Quick answers.',
    items: [
      ['Do I need a developer?', 'No. You install the app, set it up and switch on the app embed in your theme. No code changes, about 20 minutes. If you’d rather not, our team does it for you in a day for ₹599.'],
      ['Is Zaha on the Shopify App Store?', 'Not yet. We install it privately for each store. Sign up with your yourstore.myshopify.com address and we’ll send your install link.'],
      ['What happens to shoppers’ photos?', 'They are used for the try-on and then discarded. Zaha never stores them.'],
      ['Which products work with try-on?', 'Clothing such as tops, shirts, dresses, kurtas, trousers, skirts and jackets. You choose which product types shoppers can try on, and set daily limits.'],
      ['What does it cost?', 'Plans start at ₹7,500 a month + GST for the shopping assistant, ₹15,000 with photo try-on and ₹32,000 with live camera try-on. Billed monthly and paid by UPI, card or net banking. Book a demo and we’ll suggest the right plan for your store.'],
    ],
    more: 'See every feature',
  },

  closing: {
    title: 'See Zaha on your store.',
    text: 'Book a short demo, or sign up and get your install link.',
    demo: 'Book a demo',
    signup: 'Sign up',
    whatsapp: 'WhatsApp us',
  },

  fab: { label: 'Chat with us on WhatsApp', short: 'WhatsApp' },
};

export default zahaShopify;
