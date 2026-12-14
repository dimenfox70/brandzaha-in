import Link from 'next/link';
import GoogleReviews from '@/components/GoogleReviews';
import { site } from '@/lib/site';
import Reveal from '@/components/Reveal';
import SplitText from '@/components/SplitText';
import Counter from '@/components/Counter';
import Poster from '@/components/Poster';
import TiltCard from '@/components/TiltCard';
import Magnetic from '@/components/Magnetic';
import FounderSection from '@/components/FounderSection';
import Breadcrumbs from '@/components/Breadcrumbs';

export const metadata = {
  title: 'About',
  description: 'Meet BrandZaha: an AI-powered solutions company with its studio in Jaipur, building AI agents, automation, stores and websites for D2C, fintech and small businesses. Founded 2017.',
  alternates: { canonical: 'https://brandzaha.com/about' },
};
// Re-read Google reviews at least hourly.
export const revalidate = 3600;

const steps = [
  ['Listen first', 'We start by understanding — your business, your customers, your constraints. The brief is a conversation, not a form.'],
  ['Design with intent', 'Nothing is decorative for its own sake. Every choice ladders up to a goal you can measure.'],
  ['Build to last', 'Clean, fast, accessible engineering that won’t crumble a year later or lock you into a stack you can’t maintain.'],
  ['Stay in it', 'We’re partners, not vendors. We stick around to measure, learn and keep the work sharp.'],
];

export default function AboutPage() {
  return (
    <main id="main">
      <Breadcrumbs visible={false} items={[{ name: 'About', path: '/about' }]} />
      <section className="page-head wrap">
        <div className="glow hero__glow-b" aria-hidden="true" style={{ opacity: 0.2 }} />
        <p className="eyebrow"><Reveal as="span">Studio · Est. {site.founded}</Reveal></p>
        <h1 className="page-head__title"><SplitText hero text="We’re" />{' '}<br />Brand<span className="text-accent">Zaha.</span></h1>
        <Reveal as="p" className="page-head__lead lead" delay={0.15}>A tight-knit team of AI engineers, developers, designers and marketers in Jaipur, building AI-powered solutions that take manual work off your team.</Reveal>
      </section>

      <section className="section wrap">
        <div className="split">
          <div>
            <p className="eyebrow">Our story</p>
            <h2 className="h2" style={{ marginTop: '.6rem' }}><SplitText text="From a design studio to an AI solutions company." /></h2>
            <Reveal className="prose" delay={0.08} style={{ marginTop: '1rem' }}>
              <p>BrandZaha started in {site.founded} with a simple conviction: most agency work looks the same because it’s made the same way. We wanted to build differently — strategy, design and engineering at one table, obsessed with craft and outcomes in equal measure.</p>
              <p>Today we build AI-powered solutions for D2C brands, fintech companies and small businesses: AI agents, chatbots, virtual try-on and automation, plus the stores, websites and marketing around them. Branding and design are still part of the work. No bloated retainers, no template thinking — just work we’re proud to sign.</p>
            </Reveal>
          </div>
          <div className="split__media"><TiltCard max={6} style={{ width: '100%', height: '100%' }}><Poster palette={['#131313', '#26301a', '#ccfc0a']} seed="team" alt="The BrandZaha team" /></TiltCard></div>
        </div>
      </section>

      <section className="section wrap">
        <div className="stats">
          <Reveal className="stat"><div className="stat__num"><Counter value={String(site.founded)} /></div><div className="stat__label">Founded in Jaipur</div></Reveal>
          <Reveal className="stat" delay={0.06}><div className="stat__num"><Counter value="200+" /></div><div className="stat__label">Projects delivered</div></Reveal>
          <Reveal className="stat" delay={0.12}><div className="stat__num"><Counter value={`${new Date().getFullYear() - site.founded}+`} /></div><div className="stat__label">Years crafting</div></Reveal>
          <Reveal className="stat" delay={0.18}><div className="stat__num"><Counter value="98%" /></div><div className="stat__label">Would work with us again</div></Reveal>
        </div>
      </section>

      <section className="section wrap">
        <div className="sec-head"><div><p className="eyebrow">Our approach</p><h2 className="h2 sec-head__title"><SplitText text="Care, at every step." /></h2></div></div>
        <div className="process">
          {steps.map((s, i) => (
            <Reveal key={i} className="process__step" delay={i * 0.06}><div className="process__num">{String(i + 1).padStart(2, '0')}</div><h3>{s[0]}</h3><p>{s[1]}</p></Reveal>
          ))}
        </div>
      </section>

      <FounderSection />

      <GoogleReviews />

      <section className="section wrap">
        <Reveal className="cta-band">
          <span className="glow cta-band__glow" aria-hidden="true" />
          <h2 className="h2 display" style={{ position: 'relative' }}><SplitText text="Want to build with us?" /></h2>
          <div className="mt-3" style={{ position: 'relative' }}><Magnetic><Link href="/contact" className="btn"><span className="btn__label">Let’s talk</span> <span className="btn__arrow" aria-hidden="true">↗</span></Link></Magnetic></div>
        </Reveal>
      </section>
    </main>
  );
}
