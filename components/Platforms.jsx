import { platformGroups } from '@/lib/platforms';
import { platformIcons } from '@/lib/platformIcons';
import Reveal from './Reveal';
import SplitText from './SplitText';

function ToolMark({ tool }) {
  const icon = tool.icon && platformIcons[tool.icon];
  return (
    <li className="pf-tool" style={icon ? { '--brand': icon.hex } : undefined}>
      <span className="pf-tool__tile" aria-hidden="true">
        {icon
          ? <svg viewBox="0 0 24 24" width="26" height="26"><path d={icon.path} fill={icon.hex} /></svg>
          : <span className="pf-tool__mono">{tool.mono}</span>}
      </span>
      <span className="pf-tool__name">{tool.name}</span>
    </li>
  );
}

// Tools & platforms — a glass bento: one card per kind of work, its tools as tiles.
export default function Platforms() {
  const total = platformGroups.reduce((n, g) => n + g.tools.length, 0);
  return (
    <section className="section wrap pf" aria-labelledby="platforms-title">
      <div className="pf-head">
        <div className="eyebrow"><Reveal as="span">Tools &amp; platforms</Reveal></div>
        <h2 className="h2" id="platforms-title"><SplitText text="Platforms we work with." /></h2>
        <Reveal as="p" className="lead pf-head__lead" delay={0.1}>The {total} tools we use every day to run your ads, build your store, measure results and ship your product.</Reveal>
      </div>
      <ul className="pf-grid">
        {platformGroups.map((g, i) => (
          <Reveal as="li" key={g.id} className={`pf-cell pf-cell--${g.id}`} delay={(i % 3) * 0.06}>
            <article className="pf-card" style={{ '--tint': g.tint }} aria-labelledby={`pf-${g.id}`}>
              <span className="pf-card__halo" aria-hidden="true" />
              <header className="pf-card__head">
                <span className="pf-card__num">{String(i + 1).padStart(2, '0')}</span>
                <span className="pf-card__count">{g.tools.length} tools</span>
              </header>
              <h3 className="pf-card__title" id={`pf-${g.id}`}>{g.title}</h3>
              <p className="pf-card__line">{g.line}</p>
              <ul className="pf-tools">
                {g.tools.map((t) => <ToolMark key={t.name} tool={t} />)}
              </ul>
            </article>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
