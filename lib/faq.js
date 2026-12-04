// Home page FAQ: shown on the page and published as FAQPage structured data.
// Short, direct answers (about 40–60 words) so search engines, AI assistants and
// voice assistants can quote them as they are.
import { site } from './site';

const c = site.contact;

// The same questions with one- or two-line answers, written on the paper notes on the home
// page (and published as its FAQPage data, so what search engines read matches what's shown).
export const homeFaqShort = [
  ['What is BrandZaha?', `A creative and digital agency in Jaipur, started in ${site.founded}. 200+ projects for brands across India, the UAE and Spain.`],
  ['What do you do?', 'Websites, online stores, branding, social media, ads and SEO, apps, custom software and AI chatbots.'],
  ['How do I get a quote?', 'Add services in our shop and send one request. We reply on WhatsApp within one business day. No online payment.'],
  ['Do you work outside Jaipur?', 'Yes, all over India and abroad, fully online. For example House of Serene in Dubai and Kohinoor in Spain.'],
  ['Which store platforms?', 'Mostly Shopify, plus WooCommerce and custom Next.js stores, with payments, shipping and GST set up.'],
  ['What is social media management?', 'We run your accounts: monthly calendar, designed posts and reels, posting, replies and a monthly report.'],
  ['Do you build AI chatbots?', 'Yes, for websites and WhatsApp, in Hindi and English, sending every lead to your CRM. Zaha on this site is ours.'],
  ['Where are you?', `${c.address}. Open ${c.hours.replace('Mon–Sat', 'Monday to Saturday')}.`],
];

export const homeFaq = [
  [
    'What is BrandZaha?',
    `BrandZaha is a creative and digital agency in Jaipur, India, started in ${site.founded}. We design and build websites, online stores, logos and branding, social media posts, ads, apps and AI chatbots. We have finished 200+ projects for brands across India and the UAE.`,
  ],
  [
    'What services does BrandZaha offer?',
    'BrandZaha is a full-service agency. We build websites, apps and online stores, design logos and brand kits, make social media posts and reels, run Google and Meta ads and SEO, and build custom software, AI chatbots and voice agents.',
  ],
  [
    'How do I get a quote from BrandZaha?',
    'The service shop at brandzaha.com/shop is the quickest way. Add the services you need, choose how many posts, reels, pages or months you want, and send one request. There is no payment online. We reply on WhatsApp within one business day with a plan and a quote.',
  ],
  [
    'Does BrandZaha work with clients outside Jaipur?',
    'Yes. We work with brands all over India and the UAE, and everything runs online: calls, design reviews and handover. For example, we built House of Serene, a home decor brand in Dubai, and VRO, India’s first curated marketplace for men.',
  ],
  [
    'Which platforms do you build online stores on?',
    'Shopify is the platform we use most, along with WooCommerce and custom Next.js stores. We set up payments, shipping and GST, add your products and train your team. We also make Zaha, an AI shopping assistant for Shopify stores.',
  ],
  [
    'What is social media management?',
    'Social media management is when we run your accounts for you. It includes a monthly content calendar, designed posts and edited reels, posting at the best times, replies to comments and DMs, and a monthly report. You pick how many posts and reels you want.',
  ],
  [
    'What is an AI chatbot, and do you build them?',
    'An AI chatbot is a virtual assistant that answers customers by itself, day and night. We build them for websites and WhatsApp, in Hindi and English, and send every lead to your CRM. We also build AI voice agents. Zaha, the assistant on this site, is one of ours.',
  ],
  [
    'Where is BrandZaha located?',
    `Our studio is at ${c.address}. We are open ${c.hours.replace('Mon–Sat', 'Monday to Saturday')}. You can also WhatsApp us at ${c.phone} or email ${c.email}.`,
  ],
];

export const faqId = (q) => q.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
