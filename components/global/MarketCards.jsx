import Link from 'next/link';
import Reveal from '@/components/Reveal';
import SplitText from '@/components/SplitText';
import Icon from '@/components/Icon';
import Flag from './Flag';

// Two doors on the home page: one for UAE brands, one for US brands & agencies.
export default function MarketCards({ markets }) {
  return (
    <section className="section wrap gl-markets" aria-labelledby="markets-title">
      <div className="sec-head">
        <div>
          <div className="eyebrow"><Reveal as="span">Where we work</Reveal></div>
          <h2 className="h2 sec-head__title" id="markets-title"><SplitText text="Built for the UAE and the US." /></h2>
        </div>
      </div>
      <div className="gl-markets__grid">
        {markets.map((m, i) => (
          <Reveal key={m.slug} delay={i * 0.08}>
            <Link href={`/${m.slug}`} className={`gl-market gl-market--${m.slug}`}>
              <span className="gl-market__flag"><Flag code={m.flag} size={52} /></span>
              <span className="gl-market__eyebrow">{m.eyebrow}</span>
              <strong className="gl-market__title">{m.h1.join(' ')}</strong>
              <ul className="gl-market__points">
                {m.points.slice(0, 3).map(([t]) => <li key={t}><Icon name="check" size={14} /> {t}</li>)}
              </ul>
              <span className="gl-market__go">For {m.name} brands <span aria-hidden="true">↗</span></span>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
