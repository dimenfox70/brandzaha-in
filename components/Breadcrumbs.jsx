import Link from 'next/link';
import { breadcrumbSchema } from '@/lib/schema';

// Breadcrumb trail (Home › … › current page) plus its BreadcrumbList structured data.
// `visible={false}` adds only the structured data.
export default function Breadcrumbs({ items, visible = true }) {
  const json = <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema(items)) }} />;
  if (!visible) return json;
  const all = [{ name: 'Home', path: '/' }, ...items];
  return (
    <>
      {json}
      <nav className="crumbs" aria-label="Breadcrumb">
        <ol>
          {all.map((it, i) => (
            <li key={it.path}>
              {i < all.length - 1 ? <Link href={it.path}>{it.name}</Link> : <span aria-current="page">{it.name}</span>}
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}
