'use client';
import { usePathname } from 'next/navigation';
import { site } from '@/lib/site';
import { about } from '@/lib/global';
import Handshake from './Handshake';

// The same closing block on every brandzaha.in page, right above the footer:
// "Shake on it" (handshake → pond + enquiry form) and the "What is BrandZaha?" strip.
// The contact page already has the full form, so it shows only the strip there.
const TITLES = {
  '/ecommerce': 'Shake hands. We’ll build your store.',
  '/uae': 'Shake hands on your UAE project.',
  '/usa': 'Shake hands on your USA project.',
};
const NAMES = { '/': 'Home', '/services': 'Services', '/ecommerce': 'E-commerce', '/uae': 'UAE', '/usa': 'USA', '/about': 'About' };

export default function SiteClose() {
  const path = (usePathname() || '/').replace(/\/+$/, '') || '/';
  const showForm = !path.startsWith('/contact');
  const name = NAMES[path] || path.replace(/^\//, '').replace(/[-/]/g, ' ') || 'Home';
  const wa = `https://wa.me/${site.contact.phoneRaw}?text=${encodeURIComponent('Hi BrandZaha! I found you on brandzaha.in and I’d like a quote.')}`;
  return (
    <div className="site-close">
      {showForm && (
        <Handshake
          key={path}
          title={TITLES[path] || 'Shake hands. We’ll build the rest.'}
          text="Tell us what you need: AI, a Shopify store, a website or ads. You get a plan and a quote within one business day."
          formName={`${name}: enquiry`}
          pageUrl={path}
          wa={wa}
          email={site.contact.email}
        />
      )}

      {/* WHAT IS BRANDZAHA — a short answer and key facts, attached to the footer */}
      <section className="gl-aboutbar" aria-labelledby="what-is-brandzaha">
        <div className="wrap gl-aboutbar__in">
          <div className="gl-aboutbar__text">
            <h2 className="gl-aboutbar__q" id="what-is-brandzaha">{about.q}</h2>
            <p className="gl-aboutbar__a">{about.a}</p>
            <details className="gl-aboutbar__more">
              <summary>More about how we work</summary>
              {about.more.map((t) => <p key={t}>{t}</p>)}
            </details>
          </div>
          <dl className="gl-aboutbar__facts">
            {about.facts.map(([k, v]) => (
              <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
            ))}
          </dl>
        </div>
      </section>
    </div>
  );
}
