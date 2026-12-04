// Flags as SVG: Windows does not draw flag emoji (it shows "AE" / "US" letters instead).
export default function Flag({ code, className = '', size = 40 }) {
  const h = Math.round(size * 0.66);
  const common = { width: size, height: h, className: `flag ${className}`, role: 'img' };
  if (code === 'ae') {
    return (
      <svg viewBox="0 0 12 8" aria-label="United Arab Emirates flag" {...common}>
        <rect width="12" height="8" fill="#00732f" />
        <rect y="2.667" width="12" height="2.667" fill="#fff" />
        <rect y="5.333" width="12" height="2.667" fill="#000" />
        <rect width="3" height="8" fill="#ff0000" />
      </svg>
    );
  }
  if (code === 'us') {
    const stripes = Array.from({ length: 13 }, (_, i) => i);
    return (
      <svg viewBox="0 0 19 10" aria-label="United States flag" {...common}>
        {stripes.map((i) => <rect key={i} y={(i * 10) / 13} width="19" height={10 / 13} fill={i % 2 ? '#fff' : '#b22234'} />)}
        <rect width="7.6" height={70 / 13} fill="#3c3b6e" />
        {Array.from({ length: 20 }, (_, k) => (
          <circle key={k} cx={0.6 + (k % 5) * 1.6 + (Math.floor(k / 5) % 2 ? 0.8 : 0)} cy={0.6 + Math.floor(k / 5) * 1.25} r="0.28" fill="#fff" />
        ))}
      </svg>
    );
  }
  return null;
}
