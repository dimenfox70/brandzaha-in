'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import SiteLogo from './SiteLogo';
import SocialIcons from './SocialIcons';
import { usePathname } from 'next/navigation';
import { site } from '@/lib/site';
import { servicePages, serviceHref } from '@/lib/servicePages';
import Magnetic from './Magnetic';
import Icon from './Icon';
import ThemeToggle from './ThemeToggle';

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    addEventListener('scroll', onScroll, { passive: true });
    return () => removeEventListener('scroll', onScroll);
  }, []);
  useEffect(() => {
    document.body.classList.toggle('nav-open', open);
    if (window.__lenis) open ? window.__lenis.stop() : window.__lenis.start();
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <>
      <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="wrap site-header__inner">
          <Link href="/" className="brand" aria-label="BrandZaha home">
            <SiteLogo priority />
          </Link>
          <div className="header-actions">
            <ThemeToggle />
            <Magnetic className="header-cta-wrap">
              <Link href="/contact" className="btn header-cta"><span className="btn__label">Book a free call</span><span className="btn__arrow" aria-hidden="true">↗</span></Link>
            </Magnetic>
            <button className="menu-toggle" aria-expanded={open} aria-controls="nav-overlay" onClick={() => setOpen((v) => !v)}>
              <span>Menu</span>
              <span className="menu-toggle__bars" aria-hidden="true"><span /><span /></span>
            </button>
          </div>
        </div>
      </header>

      {/* Always in the page (so crawlers and assistive tech see the site's navigation);
          shown and hidden with CSS (body.nav-open), and inert while closed. */}
      <nav
        id="nav-overlay" className="nav-overlay" aria-label="Primary" data-lenis-prevent
        aria-hidden={!open} {...(open ? {} : { inert: '' })}
      >
        <div className="wrap nav-overlay__grid">
          <ul className="nav-menu">
            {site.nav.map((item, i) => (
              <li key={item.label} className={item.highlight ? 'is-highlight' : ''} style={{ '--i': i }}>
                <span className="nav-menu__item">
                  <Link href={item.url}><small>{String(i + 1).padStart(2, '0')}</small>{item.label}</Link>
                </span>
              </li>
            ))}
          </ul>
          <aside className="nav-aside">
            <div className="nav-services">
              <p className="nav-aside__title">Services</p>
              <ul>
                {servicePages.map((sp) => (
                  <li key={sp.slug}><Link href={serviceHref(sp.slug)}>{sp.title}</Link></li>
                ))}
              </ul>
            </div>
            <div>
              <p className="nav-aside__title">Get in touch</p>
              <a href={`mailto:${site.contact.email}`} className="tlink">{site.contact.email}</a><br />
              <a href={`tel:${site.contact.phone}`} className="tlink">{site.contact.phone}</a>
            </div>
            <div><p className="nav-aside__title">Studio</p><p className="muted">{site.contact.address}</p></div>
            <div><p className="nav-aside__title">Follow</p><SocialIcons size={36} /></div>
          </aside>
        </div>
      </nav>
    </>
  );
}
