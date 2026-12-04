import { fullPages, fullSrc } from '@/lib/fullpage';

// A client's site on a laptop with a phone in front, like a product shot. Hover (or focus)
// and both screens scroll through the whole home page; on touch screens they scroll on their
// own. Uses the full-page captures when they exist, the regular screenshot until then.
function Screen({ src, w, h, view, className }) {
  // `view` = visible height ÷ width of the screen; f = share of the image that has to scroll past
  const f = Math.max(0, 1 - (view * w) / h);
  const dur = Math.min(26, 4 + (h / w) * 1.6);
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img className={`dev__site ${className}`} src={src} alt="" width={w} height={h} loading="lazy" decoding="async"
      style={{ '--f': f.toFixed(4), '--dur': `${dur.toFixed(1)}s` }} />
  );
}

export default function DeviceShowcase({ project }) {
  const full = fullPages()[project.slug];
  const desk = full?.file ? { src: fullSrc(full), w: full.w, h: full.h } : { src: project.image, w: 1440, h: 900 };
  const phone = full?.m ? { src: fullSrc(full.m), w: full.m.w, h: full.m.h } : null;
  return (
    <div className="dev" tabIndex={0} aria-label={`${project.title} website on a laptop and a phone. Hover to scroll through the home page.`}>
      <div className="dev__laptop">
        <div className="dev__lid"><div className="dev__screen"><Screen {...desk} view={0.625} className="dev__site--desk" /></div></div>
        <div className="dev__base" />
      </div>
      <div className={`dev__phone${phone ? '' : ' dev__phone--crop'}`}>
        <div className="dev__notch" />
        <div className="dev__pscreen">
          {phone ? <Screen {...phone} view={2.05} className="dev__site--phone" /> : <Screen {...desk} view={0.625} className="dev__site--crop" />}
        </div>
      </div>
      <span className="dev__hint" aria-hidden="true">Hover to scroll ↕</span>
    </div>
  );
}
