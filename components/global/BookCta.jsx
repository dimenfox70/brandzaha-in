import Link from 'next/link';
import { site } from '@/lib/site';
import Icon from '@/components/Icon';
import Magnetic from '@/components/Magnetic';
import WaveField from '@/components/hero/WaveField';
import ContactForm from '@/components/ContactForm';

// Closing call to action used at the end of brandzaha.in pages.
export default function BookCta({ form = false, title = 'Let’s plan your project.', text = 'Tell us what you need. We reply within one business day with a plan and a quote, and nothing starts until you approve it.' }) {
  const wa = `https://wa.me/${site.contact.phoneRaw}?text=${encodeURIComponent('Hi BrandZaha! I found you on brandzaha.in and I’d like a quote.')}`;
  return (
    <section className="section wrap" aria-labelledby="book-cta">
      <div className="gl-cta glass">
        <WaveField className="wavefield--cta" />
        <div>
          <div className="eyebrow"><span>Free plan &amp; quote</span></div>
          <h2 className="h2" id="book-cta">{title}</h2>
          <p>{text}</p>
        </div>
        {form ? (
          <div className="gl-cta__form">
            <ContactForm variant="short" formName="Home: quick enquiry" pageUrl="/" />
            <p className="gl-cta__alt"><a href={wa} className="tlink" target="_blank" rel="noopener noreferrer">Prefer WhatsApp? Message us ↗</a></p>
          </div>
        ) : (
          <div className="gl-cta__actions">
            <Magnetic><Link href="/contact" className="btn"><Icon name="video" size={18} /> <span className="btn__label">Book a free call</span> <span className="btn__arrow" aria-hidden="true">↗</span></Link></Magnetic>
            <a href={wa} className="btn btn--ghost" target="_blank" rel="noopener noreferrer"><Icon name="whatsapp" size={18} /> <span className="btn__label">WhatsApp us</span></a>
            <a href={`mailto:${site.contact.email}`} className="tlink">{site.contact.email}</a>
          </div>
        )}
      </div>
    </section>
  );
}
