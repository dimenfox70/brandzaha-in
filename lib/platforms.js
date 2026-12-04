// "Platforms we work with" — the tools behind each kind of work.
// `icon` is a key in lib/platformIcons.js; tools without one show a short monogram (`mono`).
export const platformGroups = [
  {
    id: 'advertising',
    title: 'Advertising',
    line: 'Where your campaigns run.',
    tint: '#ff6fae',
    tools: [
      { name: 'Meta Ads', icon: 'meta' },
      { name: 'Google Ads', icon: 'googleads' },
      { name: 'Instagram', icon: 'instagram' },
      { name: 'LinkedIn Ads', mono: 'in' },
      { name: 'YouTube', icon: 'youtube' },
    ],
  },
  {
    id: 'web',
    title: 'Websites & E-commerce',
    line: 'Where your customers buy.',
    tint: '#6f93ff',
    tools: [
      { name: 'Shopify', icon: 'shopify' },
      { name: 'WordPress', icon: 'wordpress' },
      { name: 'WooCommerce', icon: 'woocommerce' },
      { name: 'Webflow', icon: 'webflow' },
      { name: 'Next.js', icon: 'nextdotjs' },
    ],
  },
  {
    id: 'analytics',
    title: 'Analytics & SEO',
    line: 'How we measure and get you found.',
    tint: '#ffb547',
    tools: [
      { name: 'Google Analytics', icon: 'googleanalytics' },
      { name: 'Search Console', icon: 'googlesearchconsole' },
      { name: 'Tag Manager', icon: 'googletagmanager' },
      { name: 'Semrush', icon: 'semrush' },
      { name: 'Hotjar', icon: 'hotjar' },
    ],
  },
  {
    id: 'design',
    title: 'Design',
    line: 'Where your creative comes to life.',
    tint: '#ae96ff',
    tools: [
      { name: 'Figma', icon: 'figma' },
      { name: 'Illustrator', mono: 'Ai' },
      { name: 'Premiere Pro', mono: 'Pr' },
      { name: 'After Effects', mono: 'Ae' },
      { name: 'Canva', mono: 'Cv' },
    ],
  },
  {
    id: 'dev',
    title: 'Development',
    line: 'How we build and ship.',
    tint: '#44e6c6',
    tools: [
      { name: 'React', icon: 'react' },
      { name: 'Node.js', icon: 'nodedotjs' },
      { name: 'MongoDB', icon: 'mongodb' },
      { name: 'HTML5', icon: 'html5' },
      { name: 'GitHub', icon: 'github' },
      { name: 'Git', icon: 'git' },
    ],
  },
];

export default platformGroups;
