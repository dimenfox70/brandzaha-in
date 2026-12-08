import Link from 'next/link';
import { site } from '@/lib/site';
import { breadcrumbSchema } from '@/lib/schema';
import { getProjects } from '@/lib/content';
import { getGoogleReviews } from '@/lib/googleReviews';
import { servicePageBySlug, serviceHref } from '@/lib/servicePages';
import OrbitHero from '@/components/hero/OrbitHero';
import Reveal from '@/components/Reveal';
import SplitText from '@/components/SplitText';
import Icon from '@/components/Icon';
import FaqNotes from '@/components/FaqNotes';
import LaptopQueue from '@/components/work/LaptopQueue';
import ChatWall from '@/components/ChatWall';
import BookCta from './BookCta';
import Flag from './Flag';
import DeviceShowcase from './DeviceShowcase';

// /uae and /usa: the home page's hero ring, then everything a buyer in that market asks first.
export default async function MarketPage({ m }) {
  const reviews = await getGoogleReviews().catch(() => null);
  const projects = getProjects();
  const proofProject = m.proof ? projects.find((p) => p.slug === m.proof.slug) : null;
  const schema = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      '@id': `${site.domain}/${m.slug}#webpage`,
      url: `${site.domain}/${m.slug}`,
      name: m.title,
      description: m.description,
      isPartOf: { '@id': `${site.domain}/#website` },
      about: { '@id': `${site.mainSite}/#organization` },
    },
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: m.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
    breadcrumbSchema([{ name: m.name, path: `/${m.slug}` }]),
  ];
  return (
    <main id="main" data-snap-page>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <OrbitHero
        projects={projects}
        reviews={reviews}
        proofHref="#client-words"
        titleId={`${m.slug}-title`}
        eyebrow={<><Flag code={m.flag} size={22} className="flag--inline" /> {m.eyebrow}</>}
        title={(
          <>
            <SplitText hero text={m.h1[0]} />{' '}<br />
            <SplitText hero text={m.h1[1]} />{' '}<br />
            <span className="ohero__grad"><SplitText hero text={m.h1[2]} /></span>
          </>
        )}
        lead={m.lead}
      />

      {/* WHY US, FOR THIS MARKET */}
      <section className="section wrap" aria-labelledby={`${m.slug}-why`}>
        <div className="sec-head">
          <div>
            <div className="eyebrow"><Reveal as="span">Why BrandZaha</Reveal></div>
            <h2 className="h2 sec-head__title" id={`${m.slug}-why`}><SplitText text={`What ${m.name} clients get.`} /></h2>
          </div>
        </div>
        <ul className="gl-points">
          {m.points.map(([t, d], i) => (
            <Reveal as="li" key={t} delay={i * 0.06} className="gl-point glass">
              <span className="gl-point__num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
              <h3>{t}</h3>
              <p>{d}</p>
            </Reveal>
          ))}
        </ul>
      </section>

      {/* A REAL CLIENT IN THIS MARKET (only when there is one) */}
      {m.proof && proofProject && (
        <section className="section wrap" aria-labelledby={`${m.slug}-proof`}>
          <div className="gl-proof glass">
            <DeviceShowcase project={proofProject} />
            <div>
              <div className="eyebrow"><span>{m.proof.label}</span></div>
              <h2 className="h2" id={`${m.slug}-proof`}>{m.proof.name}</h2>
              <p>{m.proof.text}</p>
              <a href={`${site.mainSite}/work/${proofProject.slug}`} className="tlink">Read the case study ↗</a>
              {proofProject.liveUrl && <> · <a href={proofProject.liveUrl} className="tlink" target="_blank" rel="noopener noreferrer">Visit the live site ↗</a></>}
            </div>
          </div>
        </section>
      )}

      {/* SERVICES MOST ASKED FOR IN THIS MARKET */}
      <section className="section wrap svc-index" aria-labelledby={`${m.slug}-services`}>
        <div className="sec-head">
          <div>
            <div className="eyebrow"><Reveal as="span">Services</Reveal></div>
            <h2 className="h2 sec-head__title" id={`${m.slug}-services`}><SplitText text={`Most asked for by ${m.name} clients.`} /></h2>
          </div>
          <Reveal delay={0.15}><Link href="/services" className="tlink" style={{ fontSize: 'var(--step-1)' }}>All services ↗</Link></Reveal>
        </div>
        <ul className="svc-index__list">
          {m.focus.map((slug, i) => {
            const sp = servicePageBySlug[slug];
            return (
              <Reveal as="li" key={slug} delay={(i % 2) * 0.05}>
                <Link href={serviceHref(slug)} className="svc-index__row">
                  <span className="svc-index__num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                  <span className="svc-index__icon" aria-hidden="true"><Icon name={sp.icon} size={20} /></span>
                  <span className="svc-index__text"><strong>{sp.title}</strong><span>{sp.card}</span></span>
                  <span className="svc-index__go" aria-hidden="true">↗</span>
                </Link>
              </Reveal>
            );
          })}
        </ul>
      </section>

      <section className="section lq-sec" aria-labelledby={`${m.slug}-work`}>
        <div className="wrap">
          <div className="sec-head">
            <div>
              <div className="eyebrow"><Reveal as="span">Selected work</Reveal></div>
              <h2 className="h2 sec-head__title" id={`${m.slug}-work`}><SplitText text="Websites we’ve built for real brands." /></h2>
            </div>
          </div>
        </div>
        <LaptopQueue projects={projects} />
      </section>

      <ChatWall />

      <section className="section wrap" aria-labelledby={`${m.slug}-faq`}>
        <div className="sec-head">
          <div>
            <div className="eyebrow"><Reveal as="span">FAQ</Reveal></div>
            <h2 className="h2 sec-head__title" id={`${m.slug}-faq`}><SplitText text="Questions, answered." /></h2>
          </div>
        </div>
        <FaqNotes items={m.faq} />
      </section>

      <BookCta title={`Shake hands on your ${m.name} project.`} formName={`${m.name}: enquiry`} pageUrl={`/${m.slug}`} />
    </main>
  );
}
