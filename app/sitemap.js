import { site } from '@/lib/site';

// brandzaha.in pages. About and privacy point their canonical at brandzaha.com, so they are left out.
export default function sitemap() {
  const now = new Date();
  return [
    ['', 1],
    ['/uae', 0.9],
    ['/usa', 0.9],
    ['/services', 0.9],
    ['/ecommerce', 0.9],
    ['/contact', 0.7],
  ].map(([p, priority]) => ({ url: `${site.domain}${p}`, lastModified: now, changeFrequency: 'weekly', priority }));
}
