'use client';
import { useEffect, useRef, useState } from 'react';

// Founder portrait. Pass src={null} when there is no photo: a soft placeholder with the
// initials shows instead (also if the image fails to load, even before hydration).
export default function FounderPhoto({ src = null, alt, initials = 'HS' }) {
  const [ok, setOk] = useState(Boolean(src));
  const imgRef = useRef(null);

  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth === 0) setOk(false);
  }, []);

  return (
    <div className={`founder__photo ${ok ? '' : 'is-empty'}`}>
      {ok ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img ref={imgRef} src={src} alt={alt} width={900} height={1200} loading="lazy" decoding="async" onError={() => setOk(false)} />
      ) : (
        <div className="founder__placeholder" role="img" aria-label={alt}><span>{initials}</span></div>
      )}
    </div>
  );
}
