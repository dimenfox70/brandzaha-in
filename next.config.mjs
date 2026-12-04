/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,
  images: {
    formats: ['image/webp'],
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },
  async redirects() {
    // Pages that live only on brandzaha.com.
    return ['work', 'shop', 'blog', 'news', 'ecommerce', 'grow', 'ai-shopping-assistant', 'zaha-for-shopify', 'founder-himanshi-shrivastav']
      .flatMap((p) => [
        { source: `/${p}`, destination: `https://brandzaha.com/${p}`, permanent: true },
        { source: `/${p}/:rest*`, destination: `https://brandzaha.com/${p}/:rest*`, permanent: true },
      ]);
  },
  async headers() {
    return [
      {
        source: '/:all*(svg|png|jpg|jpeg|webp|avif|ico|woff2)',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=604800, stale-while-revalidate=2592000' }],
      },
      {
        source: '/:file(sitemap.xml|llms.txt|llms-full.txt)',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex' }],
      },
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'geolocation=(), microphone=(self), camera=()' },
        ],
      },
    ];
  },
};
export default nextConfig;
