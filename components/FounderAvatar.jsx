/* eslint-disable @next/next/no-img-element */
// Himanshi's animated illustrated avatar (9 poses: think, smile, read, peace, code, coffee,
// idea, cheer, wave). Visitors who ask for reduced motion get the still "wave" pose.
export default function FounderAvatar({ size = 120, className = '', alt = '', bubble }) {
  return (
    <span className={`f-avatar ${className}`.trim()} style={{ '--av': `${size}px` }}>
      <picture>
        <source media="(prefers-reduced-motion: reduce)" srcSet="/founder-avatar-still.webp" />
        <img src="/founder-avatar.webp" alt={alt} width={436} height={387} loading="lazy" decoding="async" />
      </picture>
      {bubble ? <span className="f-avatar__bubble">{bubble}</span> : null}
    </span>
  );
}
