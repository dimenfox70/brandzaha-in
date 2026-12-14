// llms.txt for brandzaha.in (https://llmstxt.org): a plain-text guide for AI assistants.
import { site } from '@/lib/site';
import { servicePages, serviceHref } from '@/lib/servicePages';
import { markets, homeFaq, engagementModels } from '@/lib/global';
import { getProjects } from '@/lib/content';

const url = (path = '') => `${site.domain}${path}`;
const c = site.contact;

function build(full) {
  const lines = [
    `# ${site.name} — global site`,
    '',
    `> ${site.name} (${site.orgName}) is an AI-powered solutions company. It builds AI agents, chatbots, virtual try-on and automation for D2C brands, fintech companies and small businesses, plus Shopify stores, websites and web apps, Google & Meta ad campaigns, social media content, SEO and branding, for businesses in the UAE, the US and worldwide. Studio in ${c.city}, India, founded in ${site.founded}. The India site is ${site.mainSite}.`,
    '',
    `- Email: ${c.email}`,
    `- Phone / WhatsApp: ${c.phone} (https://wa.me/${c.phoneRaw})`,
    `- Hours: ${c.hours} India time (8:30 AM – 5:30 PM UAE time)`,
    `- How to hire: book a free call at ${url('/contact')} or message on WhatsApp. Each project is quoted on its scope; the team replies within one business day.`,
    '',
    '## Markets',
    '',
    ...Object.values(markets).map((m) => `- [${m.title}](${url(`/${m.slug}`)}): ${m.description}`),
    '',
    '## Services',
    '',
    ...servicePages.map((s) => `- [${s.title}](${url(serviceHref(s.slug))}): ${full ? s.intro : s.card}`),
    '',
    '## Ways to work',
    '',
    ...engagementModels.map((m) => `- ${m.title}: ${m.text}`),
    '',
    '## Work (case studies on brandzaha.com)',
    '',
    ...getProjects().map((p) => `- [${p.title}](${site.mainSite}/work/${p.slug}): ${p.tag || p.industry}${full ? ` — ${p.summary}` : ''}`),
  ];
  if (full) {
    lines.push('', '## FAQ', '');
    homeFaq.forEach(([q, a]) => lines.push(`### ${q}`, a, ''));
  }
  return lines.join('\n');
}

export const llmsTxt = () => build(false);
export const llmsFullTxt = () => build(true);
