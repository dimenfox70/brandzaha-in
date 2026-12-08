// Flat illustrations for each service card on the home page deck. Where it fits, the device in
// the picture shows a real website we built (screenshots from /public/brands/ring).
const G = { lime: '#d8ff36', g1: '#6aa82a', g2: '#3f7a12', ink: '#1d1f22', grey: '#c9ccd3', grey2: '#e6e8ec', white: '#ffffff' };
const shot = (name) => `/brands/ring/${name}-sm.webp`;

function Laptop({ x = 60, y = 30, w = 200, img, id }) {
  const h = w * 0.6;
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="8" fill={G.ink} />
      <clipPath id={id}><rect x={x + 7} y={y + 7} width={w - 14} height={h - 12} rx="3" /></clipPath>
      <rect x={x + 7} y={y + 7} width={w - 14} height={h - 12} fill={G.white} />
      {img && <image href={img} x={x + 7} y={y + 7} width={w - 14} height={h - 12} preserveAspectRatio="xMidYMin slice" clipPath={`url(#${id})`} />}
      <path d={`M${x - 16} ${y + h + 2} h${w + 32} l-8 10 h${-(w + 16)} z`} fill={G.grey} />
      <rect x={x + w / 2 - 22} y={y + h + 2} width="44" height="4" rx="2" fill="#aeb2bb" />
    </g>
  );
}

function Phone({ x, y, w = 70, img, id }) {
  const h = w * 2;
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="12" fill={G.ink} />
      <clipPath id={id}><rect x={x + 4} y={y + 4} width={w - 8} height={h - 8} rx="9" /></clipPath>
      <rect x={x + 4} y={y + 4} width={w - 8} height={h - 8} rx="9" fill={G.white} />
      {img && <image href={img} x={x + 4} y={y + 4} width={w - 8} height={h - 8} preserveAspectRatio="xMidYMid slice" clipPath={`url(#${id})`} />}
      <rect x={x + w / 2 - 12} y={y + 7} width="24" height="6" rx="3" fill={G.ink} />
    </g>
  );
}

const Check = ({ x, y, r = 13 }) => (
  <g><circle cx={x} cy={y} r={r} fill={G.g1} stroke={G.white} strokeWidth="3" /><path d={`M${x - 5} ${y} l4 4 l7 -8`} fill="none" stroke={G.white} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></g>
);

const ART = {
  'ai-agents': (
    <g>
      <g stroke={G.g2} strokeWidth="2.5" strokeDasharray="4 5" opacity=".7">
        <line x1="160" y1="100" x2="72" y2="52" /><line x1="160" y1="100" x2="248" y2="52" />
        <line x1="160" y1="100" x2="72" y2="152" /><line x1="160" y1="100" x2="248" y2="152" />
      </g>
      <circle cx="160" cy="100" r="34" fill={G.ink} />
      <circle cx="160" cy="100" r="26" fill={G.lime} />
      <path d="M160 84 l4.5 11 l11.5 1 l-9 7.5 l3 11 l-10 -6.5 l-10 6.5 l3 -11 l-9 -7.5 l11.5 -1 z" fill={G.ink} />
      {[[72, 52], [248, 52], [72, 152], [248, 152]].map(([cx, cy], i) => (
        <g key={i}>
          <rect x={cx - 26} y={cy - 22} width="52" height="44" rx="12" fill={G.white} stroke={G.ink} strokeWidth="2.5" />
          <circle cx={cx - 9} cy={cy - 2} r="4" fill={G.ink} /><circle cx={cx + 9} cy={cy - 2} r="4" fill={G.ink} />
          <rect x={cx - 9} y={cy + 9} width="18" height="4" rx="2" fill={i % 2 ? G.g1 : G.g2} />
          <line x1={cx} y1={cy - 22} x2={cx} y2={cy - 31} stroke={G.ink} strokeWidth="2.5" /><circle cx={cx} cy={cy - 33} r="4" fill={G.lime} stroke={G.ink} strokeWidth="2" />
        </g>
      ))}
    </g>
  ),
  'cro-websites': (
    <g>
      <rect x="34" y="26" width="196" height="148" rx="10" fill={G.white} stroke={G.ink} strokeWidth="3" />
      <rect x="34" y="26" width="196" height="20" rx="10" fill={G.ink} />
      <circle cx="48" cy="36" r="3.5" fill="#ff6b5b" /><circle cx="60" cy="36" r="3.5" fill="#ffc531" /><circle cx="72" cy="36" r="3.5" fill={G.g1} />
      <clipPath id="sa-cro"><rect x="37" y="46" width="190" height="125" /></clipPath>
      <image href={shot('the-cap-stack')} x="37" y="46" width="190" height="125" preserveAspectRatio="xMidYMin slice" clipPath="url(#sa-cro)" />
      <g transform="translate(206 60)">
        <path d="M0 0 h86 l-14 28 h-58 z" fill={G.g2} /><path d="M14 32 h58 l-12 26 h-34 z" fill={G.g1} /><path d="M26 62 h34 l-8 22 h-18 z" fill={G.lime} stroke={G.ink} strokeWidth="2" />
        <rect x="24" y="90" width="38" height="18" rx="9" fill={G.ink} /><text x="43" y="103" textAnchor="middle" fontSize="10" fontWeight="800" fill={G.lime} fontFamily="Arial, sans-serif">SALE</text>
      </g>
      <path d="M50 160 l40 -18 l30 8 l46 -34" fill="none" stroke={G.lime} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M166 116 l-12 0 m12 0 l0 12" fill="none" stroke={G.lime} strokeWidth="5" strokeLinecap="round" />
      <path d="M150 140 l8 22 l4 -8 l8 -3 z" fill={G.white} stroke={G.ink} strokeWidth="2.5" strokeLinejoin="round" />
    </g>
  ),
  'meta-ads': (
    <g>
      <Phone x={118} y={14} w={86} img={shot('vro')} id="sa-meta" />
      <rect x="126" y="150" width="70" height="20" rx="6" fill={G.white} opacity=".95" />
      <rect x="132" y="155" width="34" height="4" rx="2" fill={G.grey} /><rect x="132" y="162" width="22" height="3" rx="1.5" fill={G.grey} />
      <rect x="170" y="154" width="20" height="12" rx="4" fill={G.g1} />
      <g transform="translate(42 54)">
        <circle r="34" fill={G.white} stroke={G.ink} strokeWidth="3" /><circle r="22" fill={G.lime} stroke={G.ink} strokeWidth="3" /><circle r="9" fill={G.ink} />
        <path d="M0 0 L38 -30" stroke={G.g2} strokeWidth="4" strokeLinecap="round" /><path d="M38 -30 l-2 -10 m2 10 l10 -2" stroke={G.g2} strokeWidth="4" strokeLinecap="round" />
      </g>
      <g transform="translate(248 66)">
        <rect x="-30" y="-20" width="60" height="38" rx="12" fill={G.g1} /><path d="M-8 18 l-8 12 l18 -12" fill={G.g1} />
        <path d="M0 9 c-14 -9 -16 -20 -7 -22 c4 -1 6 2 7 4 c1 -2 3 -5 7 -4 c9 2 7 13 -7 22 z" fill={G.white} />
      </g>
      <g transform="translate(262 140)"><circle r="20" fill={G.white} stroke={G.ink} strokeWidth="2.5" /><path d="M-8 -2 h16 m-16 6 h11" stroke={G.ink} strokeWidth="3" strokeLinecap="round" /></g>
    </g>
  ),
  'seo-aeo-geo': (
    <g>
      <rect x="30" y="20" width="260" height="34" rx="17" fill={G.white} stroke={G.ink} strokeWidth="3" />
      <circle cx="54" cy="37" r="8" fill="none" stroke={G.ink} strokeWidth="3" /><line x1="60" y1="43" x2="66" y2="49" stroke={G.ink} strokeWidth="3" strokeLinecap="round" />
      <rect x="76" y="32" width="110" height="10" rx="5" fill={G.grey} />
      <g transform="translate(30 66)">
        <rect width="170" height="38" rx="9" fill={G.lime} stroke={G.ink} strokeWidth="2.5" />
        <rect x="10" y="8" width="18" height="22" rx="5" fill={G.ink} /><text x="19" y="24" textAnchor="middle" fontSize="12" fontWeight="800" fill={G.lime} fontFamily="Arial, sans-serif">1</text>
        <rect x="36" y="10" width="110" height="7" rx="3.5" fill={G.ink} /><rect x="36" y="22" width="80" height="6" rx="3" fill={G.g2} opacity=".6" />
        <rect y="46" width="170" height="30" rx="8" fill={G.white} stroke={G.grey} strokeWidth="2" /><rect x="12" y="55" width="100" height="6" rx="3" fill={G.grey} /><rect x="12" y="65" width="70" height="5" rx="2.5" fill={G.grey2} />
        <rect y="84" width="170" height="30" rx="8" fill={G.white} stroke={G.grey} strokeWidth="2" /><rect x="12" y="93" width="90" height="6" rx="3" fill={G.grey} /><rect x="12" y="103" width="60" height="5" rx="2.5" fill={G.grey2} />
      </g>
      <g transform="translate(214 72)">
        <rect width="80" height="86" rx="14" fill={G.ink} />
        <path d="M16 18 l3 7 l7 1 l-5.5 4.5 l2 7 l-6.5 -4 l-6.5 4 l2 -7 l-5.5 -4.5 l7 -1 z" fill={G.lime} />
        <text x="40" y="30" fontSize="10" fontWeight="700" fill={G.white} fontFamily="Arial, sans-serif">AI</text>
        <rect x="12" y="44" width="56" height="5" rx="2.5" fill="#5a5e66" /><rect x="12" y="54" width="46" height="5" rx="2.5" fill="#5a5e66" />
        <rect x="12" y="66" width="38" height="10" rx="5" fill={G.lime} />
      </g>
    </g>
  ),
  'shopify-development': (
    <g>
      <Laptop x={60} y={40} w={200} img={shot('house-of-serene')} id="sa-shop" />
      <g>
        {Array.from({ length: 8 }, (_, i) => (
          <path key={i} d={`M${48 + i * 28} 32 h28 v14 a14 14 0 0 1 -28 0 z`} fill={i % 2 ? G.white : G.g1} stroke={i % 2 ? G.grey : G.g2} strokeWidth="1.5" />
        ))}
        <path d="M54 22 h212 l18 10 h-248 z" fill={G.g2} />
      </g>
      <Check x={246} y={70} />
      <rect x="196" y="128" width="54" height="22" rx="6" fill={G.g2} /><text x="223" y="144" textAnchor="middle" fontSize="13" fontWeight="800" fill={G.white} fontFamily="Arial, sans-serif">BUY</text>
      <g transform="translate(36 130)"><path d="M0 0 h8 l8 26 h26 l6 -18 h-36" fill="none" stroke={G.ink} strokeWidth="3.5" strokeLinejoin="round" /><circle cx="20" cy="32" r="3.5" fill={G.ink} /><circle cx="38" cy="32" r="3.5" fill={G.ink} /></g>
    </g>
  ),
  'social-media': (
    <g>
      <Phone x={120} y={12} w={86} img={shot('bulachey')} id="sa-social" />
      <circle cx="163" cy="98" r="18" fill="rgba(0,0,0,.45)" /><path d="M157 88 l16 10 l-16 10 z" fill={G.white} />
      <g transform="translate(34 40)">
        <rect width="72" height="72" rx="12" fill={G.white} stroke={G.ink} strokeWidth="2.5" />
        <rect width="72" height="18" rx="9" fill={G.g2} />
        {Array.from({ length: 9 }, (_, i) => <rect key={i} x={10 + (i % 3) * 18} y={26 + Math.floor(i / 3) * 14} width="14" height="10" rx="3" fill={[2, 4, 7].includes(i) ? G.lime : G.grey2} />)}
      </g>
      <g transform="translate(252 58)"><path d="M0 14 c-20 -13 -22 -28 -10 -31 c6 -1 9 3 10 6 c1 -3 4 -7 10 -6 c12 3 10 18 -10 31 z" fill="#ff4f6d" /></g>
      <g transform="translate(240 120)"><rect x="-22" y="-14" width="44" height="32" rx="7" fill={G.ink} /><circle r="9" cy="2" fill={G.lime} /><rect x="-8" y="-19" width="16" height="6" rx="2" fill={G.ink} /></g>
    </g>
  ),
  'brand-management': (
    <g>
      <rect x="26" y="20" width="268" height="160" rx="14" fill={G.white} stroke={G.ink} strokeWidth="3" />
      {[G.ink, G.g2, G.g1, G.lime, '#f3efe6'].map((c, i) => <rect key={c} x={44 + i * 34} y="38" width="28" height="44" rx="7" fill={c} stroke={G.ink} strokeWidth="1.5" />)}
      <text x="44" y="138" fontSize="54" fontWeight="700" fill={G.ink} fontFamily="Georgia, serif">Aa</text>
      <rect x="120" y="104" width="70" height="7" rx="3.5" fill={G.grey} /><rect x="120" y="118" width="54" height="7" rx="3.5" fill={G.grey2} /><rect x="120" y="132" width="62" height="7" rx="3.5" fill={G.grey2} />
      <circle cx="244" cy="60" r="26" fill={G.lime} stroke={G.ink} strokeWidth="3" /><path d="M232 66 q12 -26 24 0" fill="none" stroke={G.ink} strokeWidth="4" strokeLinecap="round" /><circle cx="244" cy="54" r="5" fill={G.ink} />
      <g transform="translate(244 136)"><circle r="24" fill="#f1e3d3" stroke={G.ink} strokeWidth="2.5" /><circle cy="-6" r="8" fill={G.ink} /><path d="M-14 16 a14 12 0 0 1 28 0" fill={G.ink} /></g>
      <Check x={264} y={118} r={10} />
    </g>
  ),
  'ai-automation': (
    <g>
      {/* phone: a store page with the Zaha AI assistant open */}
      <rect x="22" y="6" width="104" height="188" rx="14" fill={G.ink} />
      <clipPath id="sa-zaha"><rect x="26" y="10" width="96" height="180" rx="11" /></clipPath>
      <g clipPath="url(#sa-zaha)">
        <rect x="26" y="10" width="96" height="180" fill="#f3f1ec" />
        <image href="/brands/zaha/look.webp" x="26" y="10" width="96" height="114" preserveAspectRatio="xMidYMin slice" />
        <rect x="26" y="96" width="96" height="94" rx="10" fill={G.white} />
        <rect x="26" y="96" width="96" height="20" rx="10" fill="#0f1220" />
        <path d="M37 101 l4 5 l-4 5 l-4 -5 z" fill="#3b82f6" />
        <text x="46" y="110" fontSize="8" fontWeight="700" fill={G.white} fontFamily="Arial, sans-serif">Zaha AI</text>
        <rect x="32" y="121" width="70" height="13" rx="6.5" fill={G.grey2} /><rect x="37" y="125.5" width="54" height="4" rx="2" fill={G.grey} />
        <rect x="32" y="139" width="84" height="34" rx="7" fill={G.white} stroke={G.grey} strokeWidth="1.2" />
        <image href="/brands/zaha/kurta.webp" x="35" y="142" width="16" height="28" preserveAspectRatio="xMidYMid slice" />
        <rect x="55" y="145" width="40" height="4" rx="2" fill={G.ink} /><rect x="55" y="152" width="26" height="3.5" rx="1.75" fill={G.grey} />
        <rect x="55" y="159" width="34" height="10" rx="5" fill={G.lime} stroke={G.ink} strokeWidth="1" />
        <text x="72" y="166.5" textAnchor="middle" fontSize="6" fontWeight="800" fill={G.ink} fontFamily="Arial, sans-serif">TRY ON</text>
        <rect x="32" y="177" width="84" height="9" rx="4.5" fill={G.grey2} />
      </g>
      <rect x="62" y="13" width="24" height="6" rx="3" fill={G.ink} />
      {/* virtual try-on: the product, then the shopper wearing it */}
      <g transform="translate(140 26)">
        <rect width="164" height="128" rx="14" fill={G.white} stroke={G.ink} strokeWidth="2.5" />
        <text x="12" y="20" fontSize="9" fontWeight="800" fill={G.ink} fontFamily="Arial, sans-serif">VIRTUAL TRY-ON</text>
        <clipPath id="sa-try1"><rect x="12" y="30" width="54" height="86" rx="8" /></clipPath>
        <rect x="12" y="30" width="54" height="86" rx="8" fill="#efece6" />
        <image href="/brands/zaha/kurta.webp" x="12" y="30" width="54" height="86" preserveAspectRatio="xMidYMid slice" clipPath="url(#sa-try1)" />
        <path d="M72 73 h14 m-5 -5 l5 5 l-5 5" stroke={G.g2} strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <clipPath id="sa-try2"><rect x="92" y="30" width="60" height="86" rx="8" /></clipPath>
        <rect x="92" y="30" width="60" height="86" rx="8" fill="#efece6" />
        <image href="/brands/zaha/look.webp" x="92" y="30" width="60" height="86" preserveAspectRatio="xMidYMin slice" clipPath="url(#sa-try2)" />
        <path d="M146 28 l2.5 5.5 l5.5 2.5 l-5.5 2.5 l-2.5 5.5 l-2.5 -5.5 l-5.5 -2.5 l5.5 -2.5 z" fill={G.lime} stroke={G.ink} strokeWidth="1.2" />
      </g>
      {/* WhatsApp automation */}
      <g transform="translate(276 170)">
        <circle r="17" fill="#25d366" stroke={G.white} strokeWidth="3" />
        <path d="M-6 0 l4 4 l8 -9" fill="none" stroke={G.white} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <g transform="translate(150 176)" fill={G.lime} stroke={G.ink} strokeWidth="2" strokeLinejoin="round"><path d="M3 -16 l-11 18 h8 l-3 14 l12 -19 h-8 z" /></g>
    </g>
  ),
};

export default function ServiceArt({ slug }) {
  return (
    <svg viewBox="0 0 320 200" width="100%" height="100%" aria-hidden="true" preserveAspectRatio="xMidYMid meet">
      {ART[slug] || ART['shopify-development']}
    </svg>
  );
}
