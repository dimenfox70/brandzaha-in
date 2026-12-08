import { site } from '@/lib/site';
import ContactForm from '@/components/ContactForm';
import Icon from '@/components/Icon';
import Breadcrumbs from '@/components/Breadcrumbs';

export const metadata = {
  title: 'Contact',
  description: 'Book a free call with BrandZaha. Tell us about your Shopify store, website or campaign and get a plan and quote within one business day. UAE, US and worldwide.',
  alternates: { canonical: '/contact' },
};

const STEPS = [
  ['We reply within one business day', 'A real person reads every enquiry and writes back, usually the same day.'],
  ['A free video call', 'We talk through your goals, timeline and budget, at a time that suits Dubai or US hours.'],
  ['A written plan and quote', 'Nothing starts until you approve the plan and the price.'],
];

export default function ContactPage() {
  const wa = `https://wa.me/${site.contact.phoneRaw}?text=${encodeURIComponent('Hi BrandZaha! I found you on brandzaha.in and I’d like a quote.')}`;
  return (
    <main id="main" className="ct">
      <Breadcrumbs visible={false} items={[{ name: 'Contact', path: '/contact' }]} />

      <section className="ct-hero" aria-labelledby="ct-title">
        <div className="wrap ct-hero__grid">
          <div className="ct-hero__text">
            <p className="ct-eyebrow"><span className="ct-dot" aria-hidden="true" /> Free plan &amp; quote</p>
            <h1 className="ct-title" id="ct-title">Tell us what you’re building.</h1>
            <p className="ct-lead">Shopify stores, CRO websites, Meta ads, SEO, AI agents and chatbots for brands in the UAE, the US and worldwide. Send a few lines and we’ll come back with next steps.</p>
          </div>

          <div className="ct-hero__extra">
            <ul className="ct-quick" aria-label="Other ways to reach us">
              <li><a href={wa} target="_blank" rel="noopener noreferrer"><span className="ct-quick__icon ct-quick__icon--wa" aria-hidden="true"><Icon name="whatsapp" size={18} /></span><span><strong>WhatsApp</strong><em>Fastest reply</em></span></a></li>
              <li><a href={`mailto:${site.contact.email}`}><span className="ct-quick__icon" aria-hidden="true"><Icon name="mail" size={18} /></span><span><strong>Email</strong><em>{site.contact.email}</em></span></a></li>
              <li><a href={`tel:${site.contact.phone}`}><span className="ct-quick__icon" aria-hidden="true"><Icon name="phone" size={18} /></span><span><strong>Call</strong><em>{site.contact.phone}</em></span></a></li>
            </ul>

            <ol className="ct-steps" aria-label="What happens next">
              {STEPS.map(([t, d], i) => (
                <li key={t}><span className="ct-steps__n" aria-hidden="true">{i + 1}</span><span><strong>{t}</strong><em>{d}</em></span></li>
              ))}
            </ol>
          </div>

          <div className="ct-card">
            <h2 className="ct-card__title">Send an enquiry</h2>
            <p className="ct-card__sub">Every enquiry goes straight to our team.</p>
            <ContactForm variant="full" formName="Contact" pageUrl="/contact" />
          </div>
        </div>
      </section>

      <section className="wrap ct-info" aria-label="Studio details">
        <div className="ct-tile"><span className="ct-tile__icon" aria-hidden="true"><Icon name="pin" size={18} /></span><p className="ct-tile__k">Studio</p><p className="ct-tile__v">Jaipur, India · working with the UAE, the US and worldwide</p></div>
        <div className="ct-tile"><span className="ct-tile__icon" aria-hidden="true"><Icon name="globe" size={18} /></span><p className="ct-tile__k">Hours</p><p className="ct-tile__v">{site.contact.hours} India time · 8:30 AM – 5:30 PM in Dubai · US calls in your morning</p></div>
        <div className="ct-tile"><span className="ct-tile__icon" aria-hidden="true"><Icon name="check" size={18} /></span><p className="ct-tile__k">Reply time</p><p className="ct-tile__v">Within one business day, with a plan or a time for a call</p></div>
      </section>
    </main>
  );
}
