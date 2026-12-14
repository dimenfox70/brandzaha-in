/* eslint-disable @next/next/no-img-element */
// BrandZaha logo. Two files: black lettering for the light theme, light lettering for
// the dark theme (CSS shows the one that matches html[data-theme]).
export default function SiteLogo({ className = '', priority = false }) {
  const common = { width: 517, height: 144, decoding: 'async', ...(priority ? { fetchPriority: 'high' } : { loading: 'lazy' }) };
  return (
    <span className={`site-logo ${className}`.trim()}>
      <img className="site-logo__img site-logo__img--light" src="/logo-full.webp" alt="BrandZaha, AI-Powered Solutions" {...common} />
      <img className="site-logo__img site-logo__img--dark" src="/logo-full-dark.webp" alt="" aria-hidden="true" {...common} />
    </span>
  );
}
