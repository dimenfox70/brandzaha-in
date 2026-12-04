import { siteHost } from '@/lib/projectUtils';

// A website screenshot inside a minimal browser frame (dots + domain bar).
// Pass `href` to make the whole frame a link to the live site.
export default function SiteShot({ src, url, alt = '', href, className = '', width = 800, height = 500, eager = false }) {
  const inner = (
    <>
      <span className="site-shot__bar" aria-hidden="true">
        <i /><i /><i />
        <span className="site-shot__url">{siteHost(url)}</span>
      </span>
      <span className="site-shot__view">
        {/* Screenshots are pre-sized WebP files in /public/brands, so next/image adds nothing here. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={alt} width={width} height={height} loading={eager ? 'eager' : 'lazy'} decoding="async" />
      </span>
    </>
  );
  const cls = `site-shot ${className}`.trim();
  return href ? (
    <a href={href} className={cls} target="_blank" rel="noopener noreferrer" data-cursor="Visit">{inner}</a>
  ) : (
    <span className={cls}>{inner}</span>
  );
}
