// Structured data (JSON-LD) for Brandzaha and its founder.
// The Organization and the Person share fixed @id values, so Google can tie
// the homepage, the founder page and every other page to the same entities.

import { site } from './site';
import { founder } from './founder';
import { servicePages, serviceHref } from './servicePages';

// brandzaha.in is a second site of the same company: the Organization and founder keep
// their brandzaha.com @ids so Google treats both sites as one business.
const home = `${site.domain}/`;
const mainHome = `${site.mainSite}/`;
export const founderUrl = `${site.mainSite}${founder.path}`;
export const ORG_ID = `${mainHome}#organization`;
export const PERSON_ID = `${founderUrl}#person`;
export const LOGO_URL = `${site.mainSite}/logo.png`;

const place = {
  '@type': 'Place',
  address: {
    '@type': 'PostalAddress',
    addressLocality: founder.location.city,
    addressRegion: founder.location.region,
    addressCountry: founder.location.countryCode,
  },
};

// Short form of the founder, used inside the Organization.
const founderRef = {
  '@type': 'Person',
  '@id': PERSON_ID,
  name: founder.name,
  jobTitle: founder.role,
  url: founderUrl,
  sameAs: founder.profiles || [],
};

// Short form of the organization, used inside the Person.
const orgRef = { '@type': 'Organization', '@id': ORG_ID, name: site.orgName, url: mainHome };

// Added to every page from app/layout.jsx.
export const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': ['Organization', 'ProfessionalService'],
  '@id': ORG_ID,
  name: site.orgName,
  alternateName: [site.name, 'Brandzaha'],
  url: mainHome,
  logo: { '@type': 'ImageObject', '@id': `${mainHome}#logo`, url: LOGO_URL, contentUrl: LOGO_URL, width: 512, height: 512, caption: site.orgName },
  image: { '@id': `${mainHome}#logo` },
  description: `${site.orgName} builds AI-powered solutions (AI agents, chatbots, automation) plus websites, Shopify stores, marketing and branding for D2C brands, fintech companies and small businesses in the UAE, the US and worldwide, from its studio in ${site.contact.city}, India.`,
  email: site.contact.email,
  telephone: site.contact.phone,
  foundingDate: String(site.founded),
  foundingLocation: place,
  address: {
    '@type': 'PostalAddress',
    streetAddress: site.contact.address,
    addressLocality: site.contact.city,
    addressRegion: site.contact.region,
    postalCode: site.contact.postal,
    addressCountry: site.contact.country,
  },
  founder: founderRef,
  sameAs: [...Object.values(site.social), home],
  slogan: 'We design brands that move people.',
  hasMap: site.contact.maps,
  areaServed: ['United Arab Emirates', 'United States', 'Canada', 'United Kingdom', 'India'].map((name) => ({ '@type': 'Country', name })),
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    opens: '10:00',
    closes: '19:00',
  },
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'sales',
    telephone: site.contact.phone,
    email: site.contact.email,
    areaServed: ['AE', 'US', 'CA', 'GB', 'IN'],
    availableLanguage: ['English', 'Hindi'],
  },
  knowsAbout: ['Website development', 'E-commerce', 'Shopify', 'WooCommerce', 'Next.js', 'Branding', 'Logo design', 'Social media marketing', 'Google Ads', 'Meta Ads', 'SEO', 'Mobile apps', 'Custom software', 'AI chatbots', 'AI voice agents'],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'BrandZaha services',
    url: `${site.domain}/services`,
    itemListElement: servicePages.map((s) => ({
      '@type': 'Offer',
      url: `${site.domain}${serviceHref(s.slug)}`,
      itemOffered: { '@type': 'Service', name: s.title, description: s.intro, url: `${site.domain}${serviceHref(s.slug)}` },
    })),
  },
};

// ProfilePage + Person + breadcrumb for the founder page.
export function founderPageSchema({ image, description = founder.bio[0], sameAs = founder.profiles } = {}) {
  const person = {
    '@type': 'Person',
    '@id': PERSON_ID,
    name: founder.name,
    givenName: founder.givenName,
    familyName: founder.familyName,
    jobTitle: founder.role,
    description,
    url: founderUrl,
    mainEntityOfPage: { '@id': `${founderUrl}#webpage` },
    worksFor: orgRef,
    workLocation: place,
    knowsAbout: founder.knowsAbout,
    ...(image ? { image: `${site.domain}${image}` } : {}),
    ...(sameAs.length ? { sameAs } : {}),
  };

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ProfilePage',
        '@id': `${founderUrl}#webpage`,
        url: founderUrl,
        name: founder.seo.title,
        description: founder.seo.description,
        inLanguage: 'en',
        about: { '@id': PERSON_ID },
        mainEntity: person,
        publisher: { '@id': ORG_ID },
        breadcrumb: { '@id': `${founderUrl}#breadcrumb` },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${founderUrl}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: home },
          { '@type': 'ListItem', position: 2, name: 'About', item: `${site.domain}/about` },
          { '@type': 'ListItem', position: 3, name: founder.name, item: founderUrl },
        ],
      },
    ],
  };
}

// Home page: WebSite + WebPage (with Speakable sections for voice assistants) + FAQPage.
export function homePageSchema({ title, description, faq }) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebSite', '@id': `${home}#website`, url: home, name: site.name, alternateName: site.orgName, description, inLanguage: 'en', publisher: { '@id': ORG_ID }, copyrightHolder: { '@id': ORG_ID }, copyrightYear: new Date().getFullYear() },
      {
        '@type': 'WebPage',
        '@id': `${home}#webpage`,
        url: home,
        name: title,
        description,
        inLanguage: 'en',
        isPartOf: { '@id': `${home}#website` },
        about: { '@id': ORG_ID },
        author: { '@id': ORG_ID },
        publisher: { '@id': ORG_ID },
        datePublished: '2026-12-04',
        dateModified: new Date().toISOString().slice(0, 10),
        mainEntityOfPage: home,
        image: `${site.domain}/opengraph-image`,
        primaryImageOfPage: { '@type': 'ImageObject', url: `${site.domain}/opengraph-image`, width: 1200, height: 630 },
        mainEntity: { '@id': ORG_ID },
        speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.gl-about__lead', '.faq-note'] },
      },
      {
        '@type': 'FAQPage',
        '@id': `${home}#faq`,
        isPartOf: { '@id': `${home}#webpage` },
        mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
      },
    ],
  };
}

// BreadcrumbList for an inner page: [{ name, path }, …] (Home is added first).
export function breadcrumbSchema(items) {
  const list = [{ name: 'Home', path: '/' }, ...items];
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: list.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: `${site.domain}${it.path === '/' ? '/' : it.path}` })),
  };
}
