import fs from 'node:fs';
import path from 'node:path';
import Link from 'next/link';
import { site } from '@/lib/site';
import Icon from '@/components/Icon';
import Magnetic from '@/components/Magnetic';
import SplitText from '@/components/SplitText';
import Reveal from '@/components/Reveal';
import OrbitRing from './OrbitRing';
import WaveField from './WaveField';

// Home hero: a ring of client website home pages turning slowly around the BrandZaha mark,
// with the headline and the two next steps over it. Pure CSS 3D (crisp images, no WebGL);
// components/hero/OrbitRing.jsx adds mouse tilt, scroll motion and the load counter.
const ringSrc = (p) => {
  const guess = (p.thumb || '').replace('/brands/', '/brands/ring/').replace('-sm.webp', '.webp');
  return guess && fs.existsSync(path.join(process.cwd(), 'public', guess)) ? guess : p.thumb || p.image;
};

// Other landing pages (e.g. /grow) reuse the same ring and pass their own words and buttons.
export default function OrbitHero({ projects = [], reviews = null, eyebrow, title, titleId = 'brandzaha', lead, ctas, assure, proofHref = '#what-clients-say' }) {
  const smOf = (src) => { const sm = src.replace(/\.webp$/, '-sm.webp'); return sm !== src && fs.existsSync(path.join(process.cwd(), 'public', sm)) ? sm : null; };
  const shots = projects.filter((p) => p.thumb || p.image).map((p) => { const src = ringSrc(p); return { src, sm: smOf(src), title: p.title }; });
  // One card per client site (no site twice side by side). With few clients, repeat the
  // whole list so the ring still closes; whole rounds keep neighbours different.
  const unique = shots.filter((sh, i) => shots.findIndex((o) => o.src === sh.src) === i);
  const rounds = unique.length ? Math.ceil(10 / unique.length) : 0;
  const cards = Array.from({ length: unique.length * rounds }, (_, i) => unique[i % unique.length]);

  return (
    <section className="ohero" aria-label="Introduction">
      <div className="ohero__sky" aria-hidden="true" />
      <WaveField />
      <OrbitRing cards={cards} total={200} />

      <div className="ohero__content wrap">
        <div className="ohero__left">
          <div className="ohero__top">
            <span className="eyebrow">{eyebrow || <>India → UAE · USA · Worldwide</>}</span>
            {reviews?.rating ? (
              <a className="hero-proof" href={proofHref} aria-label={`Rated ${reviews.rating.toFixed(1)} out of 5 on Google${reviews.count ? ` from ${reviews.count} reviews` : ''}. Read the reviews.`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img className="hero-proof__g" src="/google-g.webp" width={22} height={22} loading="lazy" alt="" aria-hidden="true" />
                <span className="hero-proof__stars" aria-hidden="true">★★★★★</span>
                <strong>{reviews.rating.toFixed(1)}</strong>
                {reviews.count ? <span className="hero-proof__count">· {reviews.count} Google reviews</span> : null}
              </a>
            ) : null}
          </div>
          <h1 className="ohero__title" id={titleId}>
            {title || (
              <>
                <SplitText hero text="Shopify stores," />{' '}<br />
                <SplitText hero text="websites and AI for" />{' '}<br />
                <span className="ohero__grad"><SplitText hero text="UAE & US brands." /></span>
              </>
            )}
          </h1>
        </div>
        <div className="ohero__right">
          <Reveal as="p" className="ohero__lead" delay={0.15}>
            {lead || (
              <>
                BrandZaha builds{' '}
                <Link href="/services#shopify-development" className="ilink">Shopify stores</Link>,{' '}
                <Link href="/services#web-development" className="ilink">websites</Link>,{' '}
                <Link href="/services#branding" className="ilink">brands</Link>,{' '}
                <Link href="/services#performance-marketing" className="ilink">ad campaigns</Link> and{' '}
                <Link href="/services#ai-automation" className="ilink">AI automation</Link> for businesses in Dubai, the US and worldwide. 200+ projects since 2017.
              </>
            )}
          </Reveal>
          <Reveal className="ohero__ctas" delay={0.22}>
            {ctas || (<>
            <Magnetic><Link href="/contact" className="btn" data-cursor="Book"><Icon name="video" size={18} /> <span className="btn__label">Book a free call</span> <span className="btn__arrow" aria-hidden="true">↗</span></Link></Magnetic>
            <Magnetic><a href={`https://wa.me/${site.contact.phoneRaw}?text=${encodeURIComponent('Hi BrandZaha! I found you on brandzaha.in and I’d like a quote.')}`} className="btn btn--ghost" target="_blank" rel="noopener noreferrer" data-cursor="Chat"><Icon name="whatsapp" size={18} /> <span className="btn__label">WhatsApp us</span></a></Magnetic>
            </>)}
          </Reveal>
          <Reveal as="p" className="hero__assure" delay={0.26}>
            {assure || (<>
              <span><Icon name="check" size={14} /> Free plan &amp; quote</span>
              <span><Icon name="check" size={14} /> Reply within 1 business day</span>
              <a href="https://brandzaha.com/work" className="tlink">See our work ↗</a>
            </>)}
          </Reveal>
        </div>
      </div>
      <span className="ohero__scroll" aria-hidden="true">Scroll</span>
    </section>
  );
}
