import Link from 'next/link';
import SiteLogo from './SiteLogo';
import SocialIcons from './SocialIcons';
import FounderAvatar from './FounderAvatar';
import FooterWordmark from './FooterWordmark';
import { site } from '@/lib/site';
import { servicePages, serviceHref } from '@/lib/servicePages';
import { founder } from '@/lib/founder';
import Reveal from './Reveal';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="eyebrow">Let’s build something</div>
        <Reveal as="h2" className="footer-cta" id="lets-build" delay={0.05}>
          <Link href="/contact" data-cursor="Say hi">Book a{' '}<br />free call <span aria-hidden="true">↗</span></Link>
        </Reveal>

        <div className="footer-grid">
          <div className="footer-col">
            <Link href="/" className="brand brand--footer" aria-label="BrandZaha home"><SiteLogo /></Link>
            <p className="muted mt-1" style={{ maxWidth: '34ch' }}>Websites, Shopify stores, brands and marketing for businesses in the UAE, the US and worldwide, since {site.founded}. India site: <a href={site.mainSite} className="tlink">brandzaha.com</a></p>
          </div>
          <nav className="footer-col" aria-label="Footer">
            <h3 id="footer-sitemap">Sitemap</h3>
            <ul>{site.nav.slice(0, 9).map((i) => <li key={i.label}><Link href={i.url} className="tlink">{i.label}</Link></li>)}</ul>
          </nav>
          <div className="footer-col">
            <h3 id="footer-services">Services</h3>
            <ul className="footer-chips">{servicePages.map((s) => <li key={s.slug}><Link href={serviceHref(s.slug)} className="footer-chip">{s.h1}</Link></li>)}</ul>
          </div>
          <div className="footer-col">
            <h3 id="footer-contact">Contact</h3>
            <ul>
              <li><a href={`mailto:${site.contact.email}`} className="tlink">{site.contact.email}</a></li>
              <li><a href={`tel:${site.contact.phone}`} className="tlink">{site.contact.phone}</a></li>
              <li className="muted">{site.contact.hours} (India time)</li>
              <li className="muted" style={{ maxWidth: '30ch' }}>Studio: Jaipur, India · Working with the UAE, US &amp; worldwide</li>
            </ul>
            <SocialIcons className="mt-2" />
          </div>
        </div>

        <FooterWordmark />
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} {site.name}. All rights reserved. · <Link href="/privacy-policy" className="tlink">Privacy Policy</Link> · <Link href="/copyright" className="tlink">Copyright</Link> · Updated <time dateTime={new Date().toISOString().slice(0, 10)}>{new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</time></span>
          <span className="footer-founder"><FounderAvatar size={34} /> Founded by <a href={`${site.mainSite}${founder.path}`} className="tlink">{founder.name}</a> · Crafted in Jaipur</span>
        </div>
      </div>
    </footer>
  );
}
