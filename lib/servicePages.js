// brandzaha.in — services for brands in the UAE, the US and worldwide.
// Each service is a section of /services (anchor = slug). `items` are what the service covers.

export const serviceHref = (slug) => `/services#${slug}`;

export const servicePages = [
  {
    slug: 'ai-agents',
    short: 'AI Agent Systems',
    icon: 'layers',
    h1: 'Multi-AI Agent System Development',
    title: 'Multi-AI Agent System Development',
    card: 'Teams of AI agents that research, write, sort leads and update your tools together.',
    intro: 'We design and build systems where several AI agents work as a team: one researches, one writes, one checks, one updates your CRM or store, with a person approving the steps that matter. Built around your real workflow, not a demo.',
    items: ['Multi-agent workflows for research, content, sales and support', 'Agents connected to your CRM, Shopify, Google Sheets and email', 'Human approval steps where a mistake would cost money', 'A dashboard that shows what each agent did and why', 'Hosted on your cloud or ours, with clear running costs'],
  },
  {
    slug: 'cro-websites',
    short: 'CRO Websites',
    icon: 'chart',
    h1: 'CRO & Conversion Websites',
    title: 'CRO & Conversion Websites',
    card: 'Websites and landing pages built to turn visitors into enquiries and sales.',
    intro: 'Conversion rate optimisation (CRO) for new and existing websites: we find where visitors drop off, then design and build pages that make the next step obvious, fast and trustworthy on a phone.',
    items: ['Conversion audit of your website or store', 'Landing pages for ads and launches', 'A/B tests on headlines, offers and checkout', 'Speed and mobile fixes that lift conversions', 'Analytics, events and heatmaps set up properly'],
  },
  {
    slug: 'meta-ads',
    short: 'Meta Ads',
    icon: 'megaphone',
    h1: 'Meta Ads',
    title: 'Meta Ads',
    card: 'Instagram and Facebook campaigns, tracked from the first click to the sale.',
    intro: 'Instagram and Facebook advertising for brands selling in the UAE, the US and worldwide: audiences, creatives and budgets planned together, with proper tracking so you can see what each dirham or dollar brings back.',
    items: ['Campaign strategy, audiences and budgets', 'Ad creatives: static, carousel and reels', 'Meta Pixel and Conversions API set up', 'Retargeting and catalogue ads for online stores', 'Weekly optimisation and a monthly report in plain language'],
  },
  {
    slug: 'seo-aeo-geo',
    short: 'SEO · AEO · GEO',
    icon: 'search',
    h1: 'SEO with AEO, GEO & SXO',
    title: 'SEO with AEO, GEO & SXO',
    card: 'Rank on Google and get named in ChatGPT, Perplexity and Google’s AI answers.',
    intro: 'Search today means Google results and AI answers. We cover classic SEO, AEO (answer engine optimisation: content that answers questions directly), GEO (generative engine optimisation: being cited by AI assistants) and SXO (search experience optimisation: pages people stay on).',
    items: ['Technical SEO audit and fixes', 'AEO: question-led content and FAQ structured data', 'GEO: llms.txt, entity profiles and citations AI tools trust', 'SXO: page speed, layout and content people stay for', 'Local SEO and Google Business Profile'],
  },
  {
    slug: 'shopify-development',
    short: 'Shopify Development',
    icon: 'cart',
    h1: 'Shopify Development',
    title: 'Shopify Development',
    card: 'Store setup, custom themes, migrations, apps and Shopify Plus.',
    intro: 'We set up new Shopify stores, design custom themes, migrate stores from other platforms and speed up existing ones. Six of the online stores in our portfolio run on Shopify, including House of Serene in Dubai.',
    items: ['New store setup: payments, shipping, taxes, products and policies', 'Custom theme design and theme customisation', 'Migration from WooCommerce, Wix and other platforms', 'Shopify app integration and custom apps', 'Speed and conversion fixes for existing stores'],
  },
  {
    slug: 'social-media',
    short: 'Social Media',
    icon: 'camera',
    h1: 'Social Media Content',
    title: 'Social Media Content',
    card: 'Reels, posts and content calendars for Instagram and Facebook.',
    intro: 'A monthly content plan, designed posts and carousels, and edited reels for Instagram and Facebook, made for your audience and approved by you before anything goes live.',
    items: ['Monthly content calendar', 'Designed posts and carousels', 'Reels: scripting and editing', 'Captions and hashtags', 'Profile setup and highlights'],
  },
  {
    slug: 'brand-management',
    short: 'Brand Managers',
    icon: 'palette',
    h1: 'Brand Managers',
    title: 'Brand Managers',
    card: 'A dedicated brand manager who keeps your brand consistent everywhere.',
    intro: 'A brand manager from our team looks after your brand month to month: one plan, one look and one voice across your website, social media, ads and packaging, with the design team on hand to make it happen.',
    items: ['A monthly brand plan and calendar', 'Brand guidelines and a design system', 'Website, social media and ads kept consistent', 'Approvals, feedback rounds and reporting in one place', 'Logo and identity refresh when you need one'],
  },
  {
    slug: 'ai-automation',
    short: 'AI Chatbots',
    icon: 'spark',
    h1: 'AI Chatbots & Automations',
    title: 'AI Chatbots & Automations',
    card: 'Zaha AI shopping assistant, a virtual try-on app, WhatsApp automation and lead capture.',
    intro: 'AI assistants that answer customer questions on your website and WhatsApp, Zaha AI that helps shoppers find the right product, a virtual try-on app that shows clothes on the shopper before they buy, and automations that move every enquiry into one place.',
    items: ['Zaha AI shopping assistant for Shopify stores', 'Virtual try-on app: shoppers see the outfit on themselves', 'AI chatbots for websites and WhatsApp', 'WhatsApp automation: replies, confirmations, reminders', 'Lead capture into your CRM', 'Follow-up and review-request messages'],
  },
];

export const servicePageBySlug = Object.fromEntries(servicePages.map((p) => [p.slug, p]));
