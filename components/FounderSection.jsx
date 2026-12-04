import Link from 'next/link';
import { getFounder } from '@/lib/content';
import Reveal from './Reveal';
import SplitText from './SplitText';
import FounderPhoto from './FounderPhoto';
import FounderAvatar from './FounderAvatar';
import Magnetic from './Magnetic';

// "Meet the founder" — photo and short intro, edited in /admin → Founder.
export default function FounderSection({ title = 'The person behind BrandZaha.' }) {
  const f = getFounder();
  return (
    <section className="section wrap" aria-labelledby="meet-the-founder">
      <div className="sec-head">
        <div>
          <div className="eyebrow"><Reveal as="span">Meet the founder</Reveal></div>
          <h2 className="h2 sec-head__title" id="meet-the-founder"><SplitText text={title} /></h2>
        </div>
      </div>
      <div className="founder-card glass">
        <Reveal className="founder-card__media">
          <div className="founder-card__frame">
            <FounderPhoto src={f.photo || null} alt={`${f.name}, ${f.role} of BrandZaha`} initials={`${f.givenName[0]}${f.familyName[0]}`} />
            <FounderAvatar size={150} className="f-avatar--sticker" bubble={`Hi, I’m ${f.givenName}!`} />
          </div>
        </Reveal>
        <Reveal delay={0.1} className="founder-card__copy">
          <p className="founder__role">{f.role}</p>
          <h3 className="founder__name"><a href={`https://brandzaha.com${f.path}`}>{f.name}</a></h3>
          {f.quote && <blockquote className="founder__quote">{f.quote}</blockquote>}
          <div className="founder-card__intro">
            {f.intro.map((p, i) => <p key={i}>{p}</p>)}
          </div>
          <div className="founder-card__actions">
            <Magnetic><a href={`https://brandzaha.com${f.path}`} className="btn" data-cursor="Read"><span className="btn__label">Read her story</span> <span className="btn__arrow" aria-hidden="true">↗</span></a></Magnetic>
            {f.linkedin && <a href={f.linkedin} className="btn btn--ghost" target="_blank" rel="noopener noreferrer"><span className="btn__label">LinkedIn</span></a>}
            {f.instagram && <a href={f.instagram} className="btn btn--ghost" target="_blank" rel="noopener noreferrer"><span className="btn__label">Instagram</span></a>}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
