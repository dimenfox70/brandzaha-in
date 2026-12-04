import { useId } from 'react';

// "Zaha" — the tiny clay-style buddy that drops into a service card and explains the package.
// Pure SVG with soft gradients and highlights so it reads as a little 3D toy at 60–80px.
export default function ZahaBuddy({ className = '' }) {
  const u = useId().replace(/:/g, '');
  const id = (n) => `${n}${u}`;
  return (
    <svg className={`zbuddy ${className}`} viewBox="0 0 108 118" aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id={id('b')} cx="36%" cy="28%" r="80%">
          <stop offset="0" stopColor="#d6c2ff" />
          <stop offset=".38" stopColor="#9468ff" />
          <stop offset=".8" stopColor="#5a2fd6" />
          <stop offset="1" stopColor="#3d1c9e" />
        </radialGradient>
        <radialGradient id={id('a')} cx="35%" cy="30%" r="80%">
          <stop offset="0" stopColor="#b79bff" />
          <stop offset=".6" stopColor="#6c3ff0" />
          <stop offset="1" stopColor="#3d1c9e" />
        </radialGradient>
        <linearGradient id={id('f')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#e6dcff" />
        </linearGradient>
        <radialGradient id={id('l')} cx="35%" cy="30%" r="75%">
          <stop offset="0" stopColor="#f7ffc9" />
          <stop offset=".5" stopColor="#d8ff36" />
          <stop offset="1" stopColor="#86a800" />
        </radialGradient>
        <radialGradient id={id('e')} cx="40%" cy="35%" r="70%">
          <stop offset="0" stopColor="#3a2a78" />
          <stop offset="1" stopColor="#120a2e" />
        </radialGradient>
      </defs>

      {/* antenna */}
      <path d="M50 24 V11" stroke="#3d1c9e" strokeWidth="3.2" strokeLinecap="round" />
      <circle cx="50" cy="8.5" r="6.5" fill={`url(#${id('l')})`} />
      <circle cx="48" cy="6.4" r="2" fill="#fff" opacity=".85" />

      {/* left arm (resting) */}
      <rect x="7" y="58" width="13" height="25" rx="6.5" fill={`url(#${id('a')})`} transform="rotate(22 13.5 60)" />

      {/* feet */}
      <ellipse cx="38" cy="104" rx="10" ry="6.5" fill="#3d1c9e" />
      <ellipse cx="62" cy="104" rx="10" ry="6.5" fill="#3d1c9e" />
      <ellipse cx="36" cy="102" rx="4" ry="2" fill="#7a55e8" opacity=".7" />
      <ellipse cx="60" cy="102" rx="4" ry="2" fill="#7a55e8" opacity=".7" />

      {/* body */}
      <rect x="13" y="20" width="74" height="84" rx="36" fill={`url(#${id('b')})`} />
      {/* rim light */}
      <rect x="15" y="22" width="70" height="80" rx="34" fill="none" stroke="#e8ddff" strokeOpacity=".35" strokeWidth="1.2" />

      {/* face screen */}
      <ellipse cx="50" cy="55" rx="27.5" ry="22" fill={`url(#${id('f')})`} />
      <ellipse cx="50" cy="55" rx="27.5" ry="22" fill="none" stroke="#3d1c9e" strokeOpacity=".18" strokeWidth="1.5" />

      {/* eyes (blink together) */}
      <g className="zbuddy__eyes">
        <ellipse cx="40.5" cy="53" rx="5" ry="6.6" fill={`url(#${id('e')})`} />
        <ellipse cx="59.5" cy="53" rx="5" ry="6.6" fill={`url(#${id('e')})`} />
        <circle cx="42.2" cy="50.4" r="2" fill="#fff" />
        <circle cx="61.2" cy="50.4" r="2" fill="#fff" />
        <circle cx="39.2" cy="56.2" r=".9" fill="#fff" opacity=".7" />
        <circle cx="58.2" cy="56.2" r=".9" fill="#fff" opacity=".7" />
      </g>

      {/* cheeks + smile */}
      <ellipse cx="31.5" cy="62.5" rx="4.4" ry="2.6" fill="#ff86b6" opacity=".75" />
      <ellipse cx="68.5" cy="62.5" rx="4.4" ry="2.6" fill="#ff86b6" opacity=".75" />
      <path d="M43.5 62.5 Q50 71 56.5 62.5 Q50 65.6 43.5 62.5Z" fill="#1b1240" />
      <path d="M46.6 66.2 Q50 68.6 53.4 66.2 Q50 65.4 46.6 66.2Z" fill="#ff6f9f" />

      {/* lime chest badge */}
      <circle cx="50" cy="87" r="5.4" fill={`url(#${id('l')})`} />
      <path d="M47.6 85.2 H52.4 L47.6 88.8 H52.4" stroke="#3a4a00" strokeWidth="1.3" fill="none" strokeLinecap="round" strokeLinejoin="round" />

      {/* glossy highlight */}
      <ellipse cx="31" cy="34" rx="10" ry="5.6" fill="#fff" opacity=".5" transform="rotate(-32 31 34)" />
      <circle cx="42" cy="27" r="2.2" fill="#fff" opacity=".55" />

      {/* right arm — waving */}
      <g className="zbuddy__wave">
        <rect x="80" y="34" width="13" height="27" rx="6.5" fill={`url(#${id('a')})`} transform="rotate(30 86 60)" />
        <circle cx="99.5" cy="37" r="7.4" fill={`url(#${id('a')})`} />
        <ellipse cx="97.5" cy="34.4" rx="2.6" ry="1.6" fill="#fff" opacity=".45" />
      </g>
    </svg>
  );
}
