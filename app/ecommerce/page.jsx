import { getProjects } from '@/lib/content';
import Reveal from '@/components/Reveal';
import SplitText from '@/components/SplitText';
import Icon from '@/components/Icon';
import TiltCard from '@/components/TiltCard';
import FaqNotes from '@/components/FaqNotes';
import Breadcrumbs from '@/components/Breadcrumbs';
import SwingHero from '@/components/SwingHero';
import StandOutShowcase from '@/components/StandOutShowcase';
import LaptopQueue from '@/components/work/LaptopQueue';
import BookCta from '@/components/global/BookCta';

export const metadata = {
  title: 'Shopify & E-commerce Development for UAE & US Brands',
  description: 'BrandZaha builds Shopify, Shopify Plus, WooCommerce and headless Next.js stores for brands in the UAE, the US and worldwide. Fast stores built to sell.',
  alternates: { canonical: '/ecommerce' },
};

const platforms = [
  { name: 'Shopify', icon: 'bag', tint: '#4f8a2e', tintDark: '#7ab55c', tagline: 'Launch fast. Scale faster.', desc: 'The quickest way to a polished, reliable store. We build custom Shopify and Shopify Plus themes, connect the apps you need and tune every page for sales, with no servers to manage.', points: ['Custom theme development', 'Shopify Plus & headless', 'Payments, shipping & tax', 'App setup & migration', 'Conversion improvements'], ideal: 'Brands that want to launch quickly and sell across borders.' },
  { name: 'WooCommerce', icon: 'cart', tint: '#7a4bb0', tintDark: '#b38ce0', tagline: 'Own your store, end to end.', desc: 'Built on WordPress, WooCommerce gives you full control and content plus commerce in one place. We build custom stores and plugins and keep them fast, all owned by you.', points: ['Custom WordPress + Woo builds', 'Content & commerce together', 'Custom plugins', 'Any payment gateway', 'Full ownership, no lock-in'], ideal: 'Content-led brands that want to own their platform outright.' },
  { name: 'Custom · Next.js', icon: 'bolt', tint: '#0f8f72', tintDark: '#5cffce', tagline: 'Headless. Bespoke. Instant.', desc: 'A React / Next.js storefront on top of commerce APIs and a headless CMS, for a store like nothing else. Near-instant pages, full design freedom and SEO built in.', points: ['Headless architecture', 'Next.js / React storefront', 'Custom checkout flows', 'API & CMS integration', 'Very fast, SEO-first'], ideal: 'Ambitious D2C brands that need a signature experience.' },
];

const faqs = [
  ['Which platform is right for my store?', 'Shopify is the fastest to launch and the easiest to run. WooCommerce gives you full ownership and room for content. A headless Next.js build gives you the most speed and design freedom. Tell us your goals and we will recommend one honestly, because we build all three.'],
  ['Do you build stores for brands in the UAE and the US?', 'Yes. UAE clients get almost the same working day, because India is only 1.5 hours ahead. For clients in the United States we schedule calls in your morning and keep you updated in Slack, email or WhatsApp, with a live preview link for every stage.'],
  ['Can you move my existing store to Shopify?', 'Yes. We migrate products, customers, orders and SEO between platforms, and set up redirects so you keep your rankings and traffic.'],
  ['Do you set up payments and shipping?', 'Yes. We set up Shopify Payments, Stripe, PayPal and the payment options available in your country, plus shipping rules, taxes and links to your inventory and delivery partners.'],
  ['Do you look after the store after launch?', 'Yes. We offer monthly maintenance, new features and conversion work, so the store keeps getting better after it goes live.'],
];

export default function EcommercePage() {
  const projects = getProjects();
  const faqSchema = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) };

  return (
    <main id="main">
      <Breadcrumbs visible={false} items={[{ name: 'E-commerce', path: '/ecommerce' }]} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <SwingHero
        eyebrow="E-commerce · UAE · USA · Worldwide"
        title="Shopify and e-commerce stores that sell."
        lead="We design and build online stores that turn browsers into buyers for brands in the UAE, the US and beyond, on Shopify, WooCommerce or a custom Next.js headless build."
        chips={[{ icon: 'bag', label: 'Shopify & Shopify Plus' }, { icon: 'cart', label: 'WooCommerce' }, { icon: 'bolt', label: 'Headless Next.js' }]}
        ctas={[{ label: 'Book a free call', href: '#book-cta' }, { label: 'See store work', href: '#work' }]}
        answer="Stores that sell."
        questions={['Carts left behind?', 'Looks like every other store?', 'Slow on phones?', 'Ads but no sales?']}
      />

      <section className="section wrap" id="platforms" aria-labelledby="platforms-title">
        <div className="sec-head"><div><p className="eyebrow">Choose your platform</p><h2 className="h2 sec-head__title" id="platforms-title"><SplitText text="Three ways to build. One standard." /></h2></div></div>
        <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,320px),1fr))' }}>
          {platforms.map((pf, i) => (
            <Reveal key={pf.name} delay={i * 0.08}>
              <TiltCard className="tcard" max={6} style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem', height: '100%', '--tint-l': pf.tint, '--tint-d': pf.tintDark }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem' }}>
                  <span className="flip__icon" style={{ color: 'var(--pf-tint)', margin: 0 }}><Icon name={pf.icon} size={46} /></span>
                  <span className="chip" style={{ borderColor: 'var(--pf-tint)', color: 'var(--pf-tint)' }}>{`0${i + 1}`}</span>
                </div>
                <div><h3 className="h3" style={{ fontSize: 'var(--step-2)' }}>{pf.name}</h3><p style={{ color: 'var(--pf-tint)', fontWeight: 600, marginTop: '.3rem' }}>{pf.tagline}</p></div>
                <p className="muted">{pf.desc}</p>
                <ul className="flip__list" style={{ margin: '.2rem 0' }}>{pf.points.map((pt) => <li key={pt} style={{ '--accent': 'var(--pf-tint)' }}>{pt}</li>)}</ul>
                <p className="dim" style={{ marginTop: 'auto', paddingTop: '1rem', borderTop: '1px solid var(--line)' }}><strong style={{ color: 'var(--ink)' }}>Ideal for:</strong> {pf.ideal}</p>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </section>

      <StandOutShowcase page="ecommerce" />

      <section className="section lq-sec" id="work" aria-labelledby="store-work">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <p className="eyebrow">Store work</p>
              <h2 className="h2 sec-head__title" id="store-work"><SplitText text="Brands we’ve helped sell more." /></h2>
            </div>
            <a href="https://brandzaha.com/work" className="tlink" style={{ fontSize: 'var(--step-1)' }}>All projects ↗</a>
          </div>
        </div>
        <LaptopQueue projects={projects} />
      </section>

      <section className="section wrap" aria-labelledby="ecom-faq">
        <div className="sec-head"><div><p className="eyebrow">FAQ</p><h2 className="h2 sec-head__title" id="ecom-faq"><SplitText text="Before you start." /></h2></div></div>
        <FaqNotes items={faqs} />
      </section>

      <BookCta title="Shake hands. We’ll build your store." formName="E-commerce: enquiry" pageUrl="/ecommerce" />
    </main>
  );
}
