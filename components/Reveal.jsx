// Fade-up on scroll, done in CSS (see "REVEAL" in globals.css).
// Content is in the server HTML and visible without JavaScript:
// - inside a hero/page head it plays once on load (time-based, short);
// - elsewhere it is tied to scroll position (CSS scroll-driven animation) where
//   the browser supports it, and is simply visible where it doesn't.
export default function Reveal({ children, delay = 0, y = 28, className, as: Tag = 'div', style, ...rest }) {
  const vars = { '--rv-y': `${y}px`, '--rv-d': `${delay}s` };
  return (
    <Tag className={className ? `rv ${className}` : 'rv'} style={style ? { ...vars, ...style } : vars} {...rest}>
      {children}
    </Tag>
  );
}
