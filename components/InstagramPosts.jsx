'use client';
import { useEffect, useRef, useState } from 'react';
import Icon from './Icon';

// Official Instagram embeds (photos, carousels and reels) for a list of post URLs.
// Instagram's embed.js is only loaded once the strip is about to scroll into view.
const EMBED_JS = 'https://www.instagram.com/embed.js';
let scriptPromise;

function loadEmbedScript() {
  if (window.instgrm) return Promise.resolve();
  scriptPromise ||= new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = EMBED_JS;
    s.async = true;
    s.onload = resolve;
    s.onerror = () => { scriptPromise = undefined; reject(); };
    document.body.appendChild(s);
  });
  return scriptPromise;
}

// Instagram swaps the blockquote for an iframe, so React must not own that node:
// it goes in as raw HTML inside a wrapper React does own.
const embedHtml = (url) => {
  const href = url.replace(/[?#].*$/, '').replace(/\/?$/, '/').replace(/"/g, '');
  return `<blockquote class="instagram-media" data-instgrm-permalink="${href}?utm_source=ig_embed" data-instgrm-version="14" style="margin:0;width:100%;min-width:0;max-width:100%;background:#fff;border:0;border-radius:12px;"><a href="${href}" target="_blank" rel="noopener noreferrer">View this post on Instagram</a></blockquote>`;
};

export default function InstagramPosts({ posts }) {
  const ref = useRef(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setNear(true); io.disconnect(); }
    }, { rootMargin: '600px 0px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!near) return;
    loadEmbedScript().then(() => window.instgrm?.Embeds.process()).catch(() => {});
  }, [near]);

  return (
    <div ref={ref} className="ig-strip">
      {posts.map((url) => (
        <div className="ig-cell" key={url}>
          {near ? (
            <div className="ig-embed" dangerouslySetInnerHTML={{ __html: embedHtml(url) }} />
          ) : (
            <a className="ig-placeholder" href={url} target="_blank" rel="noopener noreferrer">
              <Icon name="instagram" size={34} />
              <span>View on Instagram</span>
            </a>
          )}
        </div>
      ))}
    </div>
  );
}
