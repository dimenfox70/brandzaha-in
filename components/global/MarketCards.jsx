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
              <span className="gl-market__code" aria-hidden="true">{m.flag.toUpperCase()}</span>
              <span className="gl-market__head">
                <Flag code={m.flag} size={44} />
                <span>
                  <span className="gl-market__country">{m.country}</span>
                  <span className="gl-market__eyebrow">{m.eyebrow}</span>
                </span>
              </span>
              <strong className="gl-market__title">{m.card}</strong>
              <span className="gl-market__chips">{m.chips.map((c) => <span key={c}>{c}</span>)}</span>
              <ul className="gl-market__points">
                {m.points.slice(0, 3).map(([t]) => <li key={t}><Icon name="check" size={12} /> {t}</li>)}
              </ul>
              <span className="gl-market__foot">
                <span className="gl-market__hours"><span className="gl-market__dot" aria-hidden="true" />{m.hours}</span>
                <span className="gl-market__go">For {m.name} brands <span className="gl-market__arrow" aria-hidden="true">↗</span></span>
              </span>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
