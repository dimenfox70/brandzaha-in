// Word-by-word reveal in pure CSS (see "SPLIT TEXT" in globals.css).
// One span per word; the text is in the server HTML and readable before any JS runs.
// `hero` plays on load; otherwise words follow the scroll where supported.
export default function SplitText({ text, className, hero = false }) {
  const words = String(text).split(' ');
  const cls = ['st', hero ? 'st--hero' : 'st--scroll', className].filter(Boolean).join(' ');
  return (
    <span className={cls}>
      {words.map((w, i) => (
        <span key={i} className="st__w" style={{ '--i': i }}>{w}{i < words.length - 1 ? ' ' : ''}</span>
      ))}
    </span>
  );
}
