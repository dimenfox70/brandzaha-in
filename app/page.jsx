import Link from 'next/link';
import { site } from '@/lib/site';
import { homeFaq, globalSteps, engagementModels, markets } from '@/lib/global';
import { homePageSchema } from '@/lib/schema';
import { getProjects } from '@/lib/content';
import { servicePages, serviceHref } from '@/lib/servicePages';
import Reveal from '@/components/Reveal';
import SplitText from '@/components/SplitText';
import Marquee from '@/components/Marquee';
import LaptopQueue from '@/components/work/LaptopQueue';
import Icon from '@/components/Icon';
import ChatWall from '@/components/ChatWall';
import StepsChain from '@/components/StepsChain';
import { getGoogleReviews } from '@/lib/googleReviews';
import FaqNotes from '@/components/FaqNotes';
import OrbitHero from '@/components/hero/OrbitHero';
import BrandGlobe from '@/components/globe/BrandGlobe';
import MarketCards from '@/components/global/MarketCards';
import BookCta from '@/components/global/BookCta';

const HOME_TITLE = `${site.name} — ${site.tagline}`;
const HOME_DESC = 'BrandZaha builds Shopify stores, websites, brands, Google & Meta campaigns and AI automation for businesses in the UAE, the US and worldwide. Free plan and quote.';

export const metadata = { alternates: { canonical: '/' } };
// Re-read Google reviews at least hourly.
export const revalidate = 3600;

export default async function Home() {
  const reviews = await getGoogleReviews().catch(() => null);
  const projects = getProjects();
  return (
    <main id="main" data-snap-page>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(homePageSchema({ title: HOME_TITLE, description: HOME_DESC, faq: homeFaq })) }} />

      {/* HERO — the same ring of client websites as brandzaha.com, with global copy */}
      <OrbitHero projects={projects} reviews={reviews} proofHref="#client-words" titleId="brandzaha-global" />

      {/* PROOF — clients on the globe (India, Dubai, Spain) */}
      <BrandGlobe projects={projects} />

      {/* MARKETS — UAE and USA */}
      <MarketCards markets={[markets.uae, markets.usa]} />

      {/* SERVICES */}
      <section className="section wrap svc-index" aria-labelledby="our-services">
        <div className="sec-head">
          <div>
            <div className="eyebrow"><Reveal as="span">What we do</Reveal></div>
            <h2 className="h2 sec-head__title" id="our-services"><SplitText text="Everything your brand needs online." /></h2>
          </div>
          <Reveal delay={0.15}><Link href="/services" className="tlink" style={{ fontSize: 'var(--step-1)' }}>All services ↗</Link></Reveal>
        </div>
        <ul className="svc-index__list">
          {servicePages.map((sp, i) => (
            <Reveal as="li" key={sp.slug} delay={(i % 2) * 0.05}>
              <Link href={serviceHref(sp.slug)} className="svc-index__row">
                <span className="svc-index__num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                <span className="svc-index__icon" aria-hidden="true"><Icon name={sp.icon || 'spark'} size={20} /></span>
                <span className="svc-index__text"><strong>{sp.title}</strong><span>{sp.card}</span></span>
                <span className="svc-index__go" aria-hidden="true">↗</span>
              </Link>
            </Reveal>
          ))}
        </ul>
      </section>

      {/* HOW WE WORK TOGETHER — engagement models */}
      <section className="section wrap" aria-labelledby="ways-to-work">
        <div className="sec-head">
          <div>
            <div className="eyebrow"><Reveal as="span">Ways to work with us</Reveal></div>
            <h2 className="h2 sec-head__title" id="ways-to-work"><SplitText text="Pick the model that fits." /></h2>
          </div>
        </div>
        <ul className="gl-models">
          {engagementModels.map((m, i) => (
            <Reveal as="li" key={m.title} delay={i * 0.06} className="gl-model glass">
              <span className="gl-model__icon" aria-hidden="true"><Icon name={m.icon} size={22} /></span>
              <h3>{m.title}</h3>
              <p>{m.text}</p>
            </Reveal>
          ))}
        </ul>
      </section>

      {/* HOW IT WORKS — 4 steps on the scroll chain */}
      <section className="section wrap steps-sec" aria-labelledby="how-to-start">
        <div className="sec-head">
          <div>
            <div className="eyebrow"><Reveal as="span">How it works</Reveal></div>
            <h2 className="h2 sec-head__title" id="how-to-start"><SplitText text="From first call to launch." /></h2>
          </div>
        </div>
        <StepsChain>
          {globalSteps.map((s, i) => (
            <li key={s.title} className="chain-step">
              <span className="chain-step__node" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
              <span className="chain-step__link" aria-hidden="true" />
              <div className="chain-step__card glass">
                <div className="chain-step__top"><span className="chain-step__icon" aria-hidden="true"><Icon name={s.icon} size={22} /></span><span className="chain-step__who">{s.who}</span></div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <ul className="chain-step__chips">{s.chips.map((c) => <li key={c}>{c}</li>)}</ul>
              </div>
            </li>
          ))}
        </StepsChain>
      </section>

      <Marquee items={['Shopify', 'Next.js', 'Brand Identity', 'Google Ads', 'Meta Ads', 'SEO', 'AI Chatbots', 'Mobile Apps']} speed={34} />

      {/* WORK — real client sites, case studies on brandzaha.com */}
      <section className="section lq-sec" aria-labelledby="selected-work">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <div className="eyebrow"><Reveal as="span">Selected work</Reveal></div>
              <h2 className="h2 sec-head__title" id="selected-work"><SplitText text="Work that speaks louder than decks." /></h2>
            </div>
            <Reveal delay={0.15}><a href="https://brandzaha.com/work" className="tlink" style={{ fontSize: 'var(--step-1)' }}>All projects ↗</a></Reveal>
          </div>
        </div>
        <LaptopQueue projects={projects} />
      </section>

      {/* WHAT CLIENTS SAY — real Google reviews */}
      <ChatWall />

      {/* FAQ */}
      <section className="section wrap" aria-labelledby="faq-title">
        <div className="sec-head">
          <div>
            <div className="eyebrow"><Reveal as="span">FAQ</Reveal></div>
            <h2 className="h2 sec-head__title" id="faq-title"><SplitText text="Questions, answered." /></h2>
          </div>
        </div>
        <FaqNotes items={homeFaq} />
      </section>

      <BookCta />
    </main>
  );
}
