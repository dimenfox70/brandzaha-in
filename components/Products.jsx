import fs from 'node:fs';
import path from 'node:path';
import Link from 'next/link';
import { products } from '@/lib/products';
import Reveal from './Reveal';
import SplitText from './SplitText';
import ProductStack from './ProductStack';

// Logo and screenshot files in public/products/<slug>/ (see lib/products.js).
function findMedia(slug, base, exts) {
  for (const ext of exts) {
    const rel = `/products/${slug}/${base}${ext}`;
    if (fs.existsSync(path.join(process.cwd(), 'public', rel))) return rel;
  }
  return null;
}

export default function Products() {
  const items = products.map((p) => ({
    ...p,
    logo: findMedia(p.slug, 'logo', ['.svg', '.png', '.webp', '.jpg']),
    shot: findMedia(p.slug, 'shot', ['.webp', '.jpg', '.jpeg', '.png']),
  }));
  return (
    <section className="section wrap pstack-sec" id="products" aria-labelledby="products-title">
      <div className="pstack-grid">
        <div className="pstack-intro">
          <div className="eyebrow"><Reveal as="span">Our products</Reveal></div>
          <h2 className="h2" id="products-title"><SplitText text="Built by us. Ready for your brand." /></h2>
          <Reveal as="p" className="lead pstack-intro__lead" delay={0.1}>Products we build and run ourselves, ready to set up for your business.</Reveal>
          <Reveal delay={0.15}>
            <Link href="/contact" className="btn btn--ghost" data-cursor="Let's talk"><span className="btn__label">Launch a product with us</span> <span className="btn__arrow" aria-hidden="true">↗</span></Link>
          </Reveal>
        </div>
        <Reveal delay={0.1}><ProductStack items={items} /></Reveal>
      </div>
    </section>
  );
}
