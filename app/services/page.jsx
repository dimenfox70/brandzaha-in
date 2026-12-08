import { site } from '@/lib/site';
import { breadcrumbSchema } from '@/lib/schema';
import { servicePages } from '@/lib/servicePages';
import Reveal from '@/components/Reveal';
import SplitText from '@/components/SplitText';
import Icon from '@/components/Icon';
import BookCta from '@/components/global/BookCta';
import StandOutShowcase from '@/components/StandOutShowcase';
import ServiceNotes from '@/components/global/ServiceNotes';
import EngagementModels from '@/components/global/EngagementModels';

const TITLE = 'Services: Shopify, Websites, Branding, Ads, SEO & AI';
const DESC = 'Multi-AI agent systems, CRO websites, Meta ads, SEO with AEO, GEO & SXO, Shopify development, social media, brand managers and AI chatbots for UAE and US brands.';

export const metadata = { title: TITLE, description: DESC, alternates: { canonical: '/services' }, openGraph: { title: TITLE, description: DESC, url: '/services' } };

export default function Services() {
  const schema = [
    {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'BrandZaha services',
      itemListElement: servicePages.map((s, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        item: { '@type': 'Service', name: s.title, description: s.intro, url: `${site.domain}/services#${s.slug}`, provider: { '@id': `${site.mainSite}/#organization` }, areaServed: ['AE', 'US', 'CA', 'GB'] },
      })),
    },
    breadcrumbSchema([{ name: 'Services', path: '/services' }]),
  ];
  return (
    <main id="main" className="gl-services">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <section className="section wrap gl-page-head">
        <div className="eyebrow"><Reveal as="span">Services</Reveal></div>
        <h1 className="h1"><SplitText text="Everything your brand needs online." /></h1>
        <Reveal as="p" className="gl-page-lead" delay={0.1}>Shopify stores, websites, brands, ads, content, SEO and AI, for businesses in the UAE, the US and worldwide. Pick one service or let us plan the whole launch.</Reveal>
        <nav className="grow-jump" aria-label="Jump to a service">
          {servicePages.map((s) => <a key={s.slug} href={`#${s.slug}`} className="grow-jump__chip"><Icon name={s.icon} size={16} /> {s.title}</a>)}
        </nav>
      </section>

      <section className="section wrap" aria-label="All services">
        <ServiceNotes services={servicePages} />
      </section>

      <EngagementModels />

      <StandOutShowcase page="services" />

      <BookCta formName="Services: enquiry" pageUrl="/services" />
    </main>
  );
}
