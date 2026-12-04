// A client's logo on a small badge: white by default, dark for light-coloured logos
// (logoBg: 'dark' in lib/projects.js). Renders nothing for projects without a logo.
export default function BrandLogo({ p, className = '' }) {
  if (!p.logo) return null;
  return (
    <span className={`brand-logo ${p.logoBg === 'dark' ? 'is-dark' : ''} ${className}`.trim()}>
      {/* Pre-sized WebP in /public/brands/logos, so next/image adds nothing here. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={p.logo} alt={`${p.title} logo`} loading="lazy" decoding="async" {...(p.logoSize ? { width: p.logoSize[0], height: p.logoSize[1] } : {})} />
    </span>
  );
}
