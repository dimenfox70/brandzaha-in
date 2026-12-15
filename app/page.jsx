import Link from 'next/link';
import { site } from '@/lib/site';
import { homeFaq, globalSteps, engagementModels, markets, about } from '@/lib/global';
import { homePageSchema } from '@/lib/schema';
import { getProjects } from '@/lib/content';
import { servicePages, serviceHref } from '@/lib/servicePages';
import Reveal from '@/components/Reveal';
import SplitText from '@/components/SplitText';
import Marquee from '@/components/Marquee';
import LaptopQueue from '@/components/work/LaptopQueue';
import ChatWall from '@/components/ChatWall';
import StartSteps from '@/components/global/StartSteps';
import { getGoogleReviews } from '@/lib/googleReviews';
import FaqNotes from '@/components/FaqNotes';
import ScreenWallHero from '@/components/hero/ScreenWallHero';
import BrandGlobe from '@/components/globe/BrandGlobe';
import MarketCards from '@/components/global/MarketCards';
import BookCta from '@/components/global/BookCta';
import StandOutShowcase from '@/components/StandOutShowcase';
import ServiceDeck from '@/components/ServiceDeck';
import AudienceGrid from '@/components/AudienceGrid';

const HOME_TITLE = `${site.name} — ${site.tagline}`;
const HOME_DESC = 'BrandZaha builds AI-powered solutions for D2C brands, fintech companies and small businesses in the UAE, the US and worldwide: AI agents, chatbots, automation, Shopify stores, websites and marketing. Free plan & quote.';

export const metadata = { alternates: { canonical: '/' } };
// Re-read Google reviews at least hourly.
export const revalidate = 3600;

export default async function Home() {
  const reviews = await getGoogleReviews().catch(() => null);
  const projects = getProjects();
  return (
    <main id="main" data-snap-page>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(homePageSchema({ title: HOME_TITLE, description: HOME_DESC, faq: homeFaq })) }} />

      {/* HERO — a curved wall of websites we designed; click any screen to bring it forward */}
      <ScreenWallHero projects={projects} reviews={reviews} proofHref="#client-words" titleId="brandzaha-global" />

      {/* SERVICES TICKER — sits right under the hero */}
      <Marquee items={['AI Agent Systems', 'AI Chatbots', 'Automation', 'CRO Websites', 'Meta Ads', 'SEO · AEO · GEO', 'Shopify', 'Social Media', 'Brand Managers', 'Virtual Try-On']} speed={40} />

      {/* PROOF — clients on the globe (India, Dubai, Spain) */}
      <BrandGlobe projects={projects} />

      {/* WORK — real client sites, case studies on brandzaha.com */}
      <section className="section lq-sec" id="work" aria-labelledby="selected-work">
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

      {/* WHO WE BUILD FOR — AI-powered solutions for D2C, fintech, growing and small businesses */}
      <AudienceGrid links={{ business: '/services#ai-agents', small: '/contact?subject=AI solutions for my small business', d2c: '/ecommerce' }} />

      {/* MARKETS — UAE and USA */}
      <MarketCards markets={[markets.uae, markets.usa]} />

      {/* SERVICES */}
      <section className="section wrap svc-index" aria-labelledby="our-services">
        <div className="sec-head">
          <div>
            <div className="eyebrow"><Reveal as="span">What we do</Reveal></div>
            <h2 className="h2 sec-head__title" id="our-services"><SplitText text="AI, stores and growth, in one team." /></h2>
          </div>
          <Reveal delay={0.15}><Link href="/services" className="tlink" style={{ fontSize: 'var(--step-1)' }}>All services ↗</Link></Reveal>
        </div>
        <ServiceDeck services={servicePages.map((sp) => ({ slug: sp.slug, title: sp.title, card: sp.card, icon: sp.icon, href: serviceHref(sp.slug) }))} />
      </section>

      {/* SHOPIFY LOOKBOOK — our build playing in a laptop + phone, with a call to action */}
      <StandOutShowcase page="home" />

      {/* HOW IT WORKS — 4 steps on one rail */}
      <StartSteps steps={globalSteps} />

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
    </main>
  );
}
