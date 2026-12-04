// Placeholder for brandzaha.in until the global site is built. Proves the domain, SSL and auto-deploy work.
const EMAIL = 'Brandzaha@gmail.com';
const WA = 'https://wa.me/916376509220?text=' + encodeURIComponent('Hi BrandZaha! I found you on brandzaha.in.');

export default function Home() {
  return (
    <main className="soon">
      <div className="soon__glow" aria-hidden="true" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="soon__logo" src="/logo-full-dark.webp" alt="BrandZaha Creative Agency" width="260" height="78" />
      <p className="soon__eyebrow">India → Worldwide</p>
      <h1>Websites, Shopify stores and AI for brands <span>worldwide.</span></h1>
      <p className="soon__lead">
        We work with brands in the UAE, US, Canada, UK and beyond. Our global site is on its way.
      </p>
      <div className="soon__ctas">
        <a className="btn" href={WA} target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a>
        <a className="btn btn--ghost" href={`mailto:${EMAIL}`}>{EMAIL}</a>
      </div>
      <p className="soon__more">Meanwhile, see our work at <a href="https://brandzaha.com">brandzaha.com</a></p>
    </main>
  );
}
