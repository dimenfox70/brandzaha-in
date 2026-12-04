import './globals.css';

export const metadata = {
  metadataBase: new URL('https://brandzaha.in'),
  title: 'BrandZaha — Websites, Shopify & AI for brands worldwide',
  description: 'BrandZaha builds websites, Shopify stores, marketing and AI automation for brands in the UAE, US, Canada, UK and beyond. Our global site is coming soon.',
  robots: { index: false, follow: false },
};

export const viewport = { themeColor: '#0e0d12' };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
