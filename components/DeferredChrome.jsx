'use client';
import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';

// Nice-to-have extras (smooth scroll, custom cursor, the Zaha chat widget, WebMCP tools) load
// after the page is up and the browser is idle, so they never compete with the
// first paint or the first tap.
const SmoothScroll = dynamic(() => import('./SmoothScroll'), { ssr: false });
const Cursor = dynamic(() => import('./Cursor'), { ssr: false });
const Chatbot = dynamic(() => import('./Chatbot'), { ssr: false });
const RailDots = dynamic(() => import('./RailDots'), { ssr: false });

export default function DeferredChrome() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    let id;
    const go = () => {
      const ric = window.requestIdleCallback || ((cb) => setTimeout(cb, 200));
      id = ric(() => setReady(true), { timeout: 2500 });
    };
    if (document.readyState === 'complete') go();
    else window.addEventListener('load', go, { once: true });
    return () => window.removeEventListener('load', go);
  }, []);
  if (!ready) return null;
  return (
    <>
      <SmoothScroll />
      <Cursor />
      <Chatbot />
      <RailDots />
    </>
  );
}
