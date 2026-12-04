import Link from 'next/link';

// Text with [label](/path) links, as used in the blog and service page content.
export default function RichText({ text }) {
  const parts = String(text).split(/(\[[^\]]+\]\([^)]+\))/g);
  return parts.map((part, i) => {
    const m = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (!m) return part;
    return m[2].startsWith('/') ? <Link key={i} href={m[2]}>{m[1]}</Link> : <a key={i} href={m[2]} target="_blank" rel="noopener noreferrer">{m[1]}</a>;
  });
}

export function Blocks({ blocks }) {
  return blocks.map((b, i) => {
    if (typeof b === 'string') return <p key={i}><RichText text={b} /></p>;
    if (b.ul) return <ul key={i}>{b.ul.map((li) => <li key={li}><RichText text={li} /></li>)}</ul>;
    if (b.ol) return <ol key={i}>{b.ol.map((li) => <li key={li}><RichText text={li} /></li>)}</ol>;
    if (b.table) {
      return (
        <div key={i} className="table-wrap" role="region" aria-label="Comparison table" tabIndex={0}>
          <table>
            <thead><tr>{b.table.head.map((h, j) => <th key={j} scope="col">{h}</th>)}</tr></thead>
            <tbody>{b.table.rows.map((r, j) => <tr key={j}>{r.map((c, k) => (k === 0 ? <th key={k} scope="row">{c}</th> : <td key={k}>{c}</td>))}</tr>)}</tbody>
          </table>
        </div>
      );
    }
    return null;
  });
}
