import { site } from '@/lib/site';
import Reveal from '@/components/Reveal';
import SplitText from '@/components/SplitText';
import ContactForm from '@/components/ContactForm';
import Icon from '@/components/Icon';
import Magnetic from '@/components/Magnetic';
import Breadcrumbs from '@/components/Breadcrumbs';

export const metadata = {
  title: 'Contact',
  description: 'Book a free call with BrandZaha. Tell us about your Shopify store, website or campaign and get a plan and quote within one business day. UAE, US and worldwide.',
  alternates: { canonical: '/contact' },
};

export default function ContactPage() {
  return (
    <main id="main">
      <Breadcrumbs visible={false} items={[{ name: 'Contact', path: '/contact' }]} />
      <section className="page-head wrap">
        <div className="glow hero__glow-a" aria-hidden="true" style={{ opacity: 0.16 }} />
        <p className="eyebrow"><Reveal as="span">Contact</Reveal></p>
        <h1 className="page-head__title"><SplitText hero text="Book a" />{' '}<br /><span className="text-accent"><SplitText hero text="free call." /></span></h1>
        <Reveal as="p" className="page-head__lead lead" delay={0.15}>Tell us about your project and where you are. We reply within one business day with a time for a video call, or a plan and a quote if you already know what you need. Prefer to chat? WhatsApp us.</Reveal>
      </section>

      <section className="section wrap">
        <div className="split" style={{ alignItems: 'start', gap: 'clamp(2rem,6vw,5rem)' }}>
          <div><ContactForm variant="full" formName="Contact" pageUrl="/contact" /></div>
          <aside className="stack">
            <div className="info-list">
              <div className="info-list__item"><span>Email</span><a href={`mailto:${site.contact.email}`}>{site.contact.email}</a></div>
              <div className="info-list__item"><span>Phone / WhatsApp</span><a href={`tel:${site.contact.phone}`}>{site.contact.phone}</a></div>
              <div className="info-list__item"><span>Studio</span><strong style={{ fontSize: 'var(--step-0)', lineHeight: 1.5 }}>Jaipur, India · working with the UAE, US &amp; worldwide</strong></div>
              <div className="info-list__item"><span>Hours</span><strong style={{ fontSize: 'var(--step-0)' }}>{site.contact.hours} India time<br />= 8:30 AM – 5:30 PM in Dubai</strong></div>
            </div>
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <Magnetic><a href={`https://wa.me/${site.contact.phoneRaw}`} className="btn" target="_blank" rel="noopener noreferrer"><Icon name="whatsapp" size={20} /><span className="btn__label">WhatsApp</span></a></Magnetic>
              <Magnetic><a href={`tel:${site.contact.phone}`} className="btn btn--ghost"><Icon name="phone" size={20} /><span className="btn__label">Call us</span></a></Magnetic>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}
