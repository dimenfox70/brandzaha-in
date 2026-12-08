import Icon from '@/components/Icon';
import { engagementModels } from '@/lib/global';

// Ways to work with BrandZaha, as four simple cards (on /services).
export default function EngagementModels() {
  return (
    <section className="section wrap em" aria-labelledby="ways-to-work">
      <div className="em__head">
        <p className="eyebrow">Ways to work with us</p>
        <h2 className="em__title" id="ways-to-work">Pick the model that fits.</h2>
        <p className="em__lead">Start with one project, keep us on a monthly plan, or add us to your team.</p>
      </div>
      <ol className="em__grid">
        {engagementModels.map((m, i) => (
          <li key={m.title} className="em__card">
            <div className="em__top">
              <span className="em__icon" aria-hidden="true"><Icon name={m.icon} size={20} /></span>
              <span className="em__no" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
            </div>
            <h3 className="em__name">{m.title}</h3>
            <p className="em__label">Best for</p>
            <p className="em__best">{m.best}</p>
            <p className="em__label">How it works</p>
            <p className="em__how">{m.how}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
