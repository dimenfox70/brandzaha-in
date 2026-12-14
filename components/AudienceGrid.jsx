import Link from 'next/link';
import Reveal from '@/components/Reveal';

// "Who we build for": BrandZaha's AI-powered solutions, one card per kind of client.
// `links` lets each site point the cards at its own pages.
const DEFAULT_LINKS = {
  d2c: '/ecommerce',
  fintech: '/contact?subject=AI solutions for my fintech company',
  business: '/services/ai-chatbot-development',
  small: '/shop',
};

export const audiences = [
  {
    key: 'd2c',
    tag: 'D2C brands',
    title: 'Sell more, with less manual work.',
    points: [
      'Zaha AI shopping assistant on your Shopify store',
      'Virtual try-on for fashion, jewellery and eyewear',
      'WhatsApp order updates, cart recovery and reviews on autopilot',
    ],
    cta: 'AI for your store',
  },
  {
    key: 'fintech',
    tag: 'Fintech companies',
    title: 'Faster onboarding, fewer manual checks.',
    points: [
      'AI that reads KYC documents, bank statements and invoices',
      'Lead scoring and follow-ups straight into your CRM',
      'Dashboards and internal tools your team actually uses',
    ],
    cta: 'Talk about fintech AI',
  },
  {
    key: 'business',
    tag: 'Growing businesses',
    title: 'Your team, with AI agents beside it.',
    points: [
      'AI agents that answer, book and follow up day and night',
      'CRM and ERP set-up with automations built in',
      'Custom software that connects the tools you already use',
    ],
    cta: 'See AI agents',
  },
  {
    key: 'small',
    tag: 'Small businesses',
    title: 'Get online the smart way.',
    points: [
      'A website or online store, ready in weeks',
      'An AI chatbot on your website and WhatsApp',
      'Google profile, social media and ads that bring in leads',
    ],
    cta: 'Start small',
  },
];

export default function AudienceGrid({ links = {}, id = 'who-we-build-for' }) {
  const href = { ...DEFAULT_LINKS, ...links };
  return (
    <section className="aud" aria-labelledby={id}>
      <div className="aud__panel wrap">
        <div className="aud__head">
          <p className="aud__eyebrow"><span className="aud__dot" aria-hidden="true" />Who we build for</p>
          <h2 className="aud__title" id={id}>AI-powered solutions for D2C, fintech and small businesses.</h2>
          <p className="aud__lead">We build the AI, the software and the store around it, then help you market it. Branding and design are still part of every plan.</p>
        </div>
        <ul className="aud__grid">
          {audiences.map((a, i) => (
            <Reveal as="li" className="aud__card" key={a.key} delay={(i % 4) * 0.06}>
              <span className="aud__num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
              <p className="aud__tag">{a.tag}</p>
              <h3 className="aud__h">{a.title}</h3>
              <ul className="aud__pts">
                {a.points.map((p) => <li key={p}>{p}</li>)}
              </ul>
              <Link className="aud__go" href={href[a.key]}>{a.cta} <span aria-hidden="true">↗</span></Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
