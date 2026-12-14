import { site } from '@/lib/site';
import { COUNTRIES, CITIES, BRAND_CITY, EXTRA_BRANDS, HOME_CITY } from '@/lib/brandLocations';
import Counter from '@/components/Counter';
import GlobeCanvas from './GlobeCanvas';

// "Our network": a golden 3D globe. World view: India, the UAE and Spain glow, with one pin
// each. Click (or pinch) to zoom into India: a pin for every city we have clients in, with
// their logos popping up. The globe (three.js) loads only when the section is near the
// screen; the brand list on the left is plain HTML for search engines.
export default function BrandGlobe({ projects = [] }) {
  const brands = [
    ...projects.filter((p) => p.logo).map((p) => ({
      slug: p.slug, title: p.title, logo: p.logo, dark: p.logoBg === 'dark',
      city: CITIES[BRAND_CITY[p.slug]] ? BRAND_CITY[p.slug] : HOME_CITY,
    })),
    ...EXTRA_BRANDS.map((b) => ({ ...b, dark: false })),
  ];

  const group = (keyOf, places) => {
    const out = {};
    brands.forEach((b) => { (out[keyOf(b)] ||= []).push(b); });
    return Object.entries(out).map(([key, list]) => ({ key, ...places[key], brands: list }));
  };
  const cityPins = group((b) => b.city, CITIES).filter((c) => c.country === 'in');
  const countryPins = group((b) => CITIES[b.city].country, COUNTRIES);
  const listing = group((b) => b.city, CITIES).sort((a, b) => b.brands.length - a.brands.length);
  const years = new Date().getFullYear() - site.founded;

  return (
    <section className="globe-sec" aria-labelledby="globe-title">
      <div className="wrap globe-sec__grid">
        <div className="globe-sec__text">
          <p className="eyebrow">Our network</p>
          <h2 className="h2 globe-sec__title" id="globe-title">From India to Dubai and Spain, brands grow with us.</h2>
          <p className="muted globe-sec__lead">Websites, stores and campaigns for clients in {listing.length} cities across 3 countries. Click the globe to zoom into India.</p>
          <div className="trust__stats globe-sec__stats">
            <span><strong><Counter value="200+" /></strong>projects</span>
            <span><strong><Counter value={String(years)} /></strong>years</span>
            <span><strong><Counter value="98%" /></strong>client retention</span>
          </div>
          <ul className="globe-sec__cities">
            {listing.map((c) => (
              <li key={c.key}>
                <img className="globe-sec__pin" src="/globe-pin.webp" alt="" width="13" height="19" loading="lazy" decoding="async" />
                <span className="globe-sec__city"><strong>{c.name}</strong><em>{c.brands.length} {c.brands.length === 1 ? 'brand' : 'brands'}</em></span>
                <span className="muted">{c.brands.map((b) => (b.note ? `${b.title} (${b.note})` : b.title)).join(', ')}</span>
              </li>
            ))}
          </ul>
        </div>
        <GlobeCanvas worldPins={countryPins} cityPins={cityPins} />
      </div>
    </section>
  );
}
