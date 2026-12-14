import './globals.css';
import { Anton, Epilogue } from 'next/font/google';
import Script from 'next/script';
import { site } from '@/lib/site';
import { organizationSchema } from '@/lib/schema';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ChromeGate from '@/components/ChromeGate';
import DeferredChrome from '@/components/DeferredChrome';
import AgentTools from '@/components/AgentTools';

const anton = Anton({ weight: '400', subsets: ['latin'], variable: '--font-anton', display: 'swap' });
const epilogue = Epilogue({ subsets: ['latin'], weight: ['300', '400', '500', '600', '700', '800'], variable: '--font-epilogue', display: 'swap' });

export const metadata = {
  metadataBase: new URL(site.domain),
  title: { default: `${site.name} — ${site.tagline}`, template: `%s — ${site.name}` },
  description: 'BrandZaha builds AI-powered solutions for D2C brands, fintech companies and small businesses in the UAE, the US and worldwide: AI agents, chatbots, automation, Shopify stores, websites and marketing. Free plan & quote.',
  openGraph: { type: 'website', siteName: site.name, url: site.domain, locale: 'en_US' }, // image: app/opengraph-image.jsx
  twitter: { card: 'summary_large_image' },
  robots: { index: true, follow: true },
  authors: [{ name: site.orgName, url: site.domain }],
  creator: site.orgName,
  publisher: site.orgName,
};

const THEME_SCRIPT = `try{var t=localStorage.getItem('bz-theme');if(t==='dark'){var d=document.documentElement;d.dataset.theme='dark';d.style.colorScheme='dark';}}catch(e){}`;

export const viewport = { themeColor: '#f6f6f0', width: 'device-width', initialScale: 1, viewportFit: 'cover' };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${anton.variable} ${epilogue.variable}`} suppressHydrationWarning>
      <head>
        {/* Apply the visitor's saved light/dark choice before the first paint (components/ThemeToggle). */}
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }} />
        <link rel="sitemap" type="application/xml" title="Sitemap" href="/sitemap.xml" />
      </head>
      <body>
        <Script id="gtm" strategy="lazyOnload">{`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${site.analytics.gtm}');`}</Script>
        <noscript><iframe src={`https://www.googletagmanager.com/ns.html?id=${site.analytics.gtm}`} height="0" width="0" style={{ display: 'none', visibility: 'hidden' }} title="gtm" /></noscript>

        <a className="skip-link" href="#main" style={{ position: 'absolute', left: '-9999px', top: 0, zIndex: 9999, background: 'var(--accent)', color: '#000', padding: '.6rem 1rem' }}>Skip to content</a>

        <ChromeGate>
          <div className="grain" aria-hidden="true" />
        </ChromeGate>
          <ChromeGate><Header /></ChromeGate>
          {children}
          <ChromeGate><Footer /></ChromeGate>
        <ChromeGate><DeferredChrome /></ChromeGate>
        <AgentTools />
      </body>
    </html>
  );
}
