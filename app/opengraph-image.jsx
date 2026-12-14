/* eslint-disable @next/next/no-img-element */
import fs from 'node:fs';
import path from 'node:path';
import { ImageResponse } from 'next/og';
import { site } from '@/lib/site';

// Default share image (WhatsApp, LinkedIn, Facebook, X) for every page without its own:
// the BrandZaha logo, the home headline and three client sites in glass laptop frames.
export const alt = `${site.name}: AI-powered solutions for D2C, fintech and small businesses in the UAE & US`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

const file = (name, type) => `data:${type};base64,${fs.readFileSync(path.join(process.cwd(), 'public', 'og', name)).toString('base64')}`;
const services = ['AI agents', 'Chatbots', 'Virtual try-on', 'Shopify', 'Websites', 'Ads'];

export default function OpengraphImage() {
  const logo = file('logo-white.png', 'image/png');
  const shots = [
    { src: file('house-of-serene.jpg', 'image/jpeg'), x: 735, y: 205, r: -10 },
    { src: file('visionista.jpg', 'image/jpeg'), x: 905, y: 215, r: 10 },
    { src: file('the-cap-stack.jpg', 'image/jpeg'), x: 815, y: 150, r: 0 },
  ];
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', position: 'relative', background: '#0b0a10', color: '#f6f6f0', fontFamily: 'sans-serif' }}>
        {/* glows */}
        <div style={{ position: 'absolute', left: 520, top: -260, width: 900, height: 760, borderRadius: 900, background: 'radial-gradient(circle, rgba(155,90,255,.38), rgba(155,90,255,0) 62%)', display: 'flex' }} />
        <div style={{ position: 'absolute', left: -200, bottom: -320, width: 700, height: 620, borderRadius: 700, background: 'radial-gradient(circle, rgba(204,252,10,.20), rgba(204,252,10,0) 62%)', display: 'flex' }} />

        {/* client sites in glass laptops */}
        {shots.map((s, i) => (
          <div key={i} style={{ position: 'absolute', left: s.x, top: s.y, width: 300, height: 196, display: 'flex', flexDirection: 'column', transform: `rotate(${s.r}deg)` }}>
            <div style={{ display: 'flex', width: 300, height: 188, padding: 7, borderRadius: 14, background: 'rgba(255,255,255,.22)', border: '1.5px solid rgba(255,255,255,.55)', boxShadow: '0 24px 50px rgba(0,0,0,.55)' }}>
              <img alt="" src={s.src} width={286} height={174} style={{ borderRadius: 8, objectFit: 'cover' }} />
            </div>
            <div style={{ display: 'flex', alignSelf: 'center', width: 330, height: 8, marginTop: -1, borderRadius: '0 0 12px 12px', background: 'linear-gradient(180deg, #e8e4f2, #8f8aa6)' }} />
          </div>
        ))}

        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '54px 64px', width: '100%' }}>
          <img alt="BrandZaha" src={logo} width={304} height={84} />
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', fontSize: 19, letterSpacing: 5, textTransform: 'uppercase', color: '#ccfc0a', fontWeight: 700 }}>AI-Powered Solutions · UAE · USA</div>
            <div style={{ display: 'flex', fontSize: 66, fontWeight: 800, lineHeight: 1, letterSpacing: -1, marginTop: 16, textTransform: 'uppercase' }}>AI-powered</div>
            <div style={{ display: 'flex', fontSize: 66, fontWeight: 800, lineHeight: 1, letterSpacing: -1, textTransform: 'uppercase' }}>solutions for</div>
            <div style={{ display: 'flex', fontSize: 66, fontWeight: 800, lineHeight: 1, letterSpacing: -1, textTransform: 'uppercase', color: '#ccfc0a' }}>growing brands.</div>
            <div style={{ display: 'flex', gap: 10, marginTop: 26 }}>
              {services.map((s) => (
                <div key={s} style={{ display: 'flex', fontSize: 19, padding: '6px 14px', borderRadius: 40, border: '2px solid rgba(255,255,255,.2)', color: '#cfcdc6', background: 'rgba(255,255,255,.04)' }}>{s}</div>
              ))}
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', fontSize: 22, color: '#a9a7a0' }}>
            <span style={{ display: 'flex' }}>200+ projects since 2017 · brandzaha.in</span>
          </div>
        </div>
      </div>
    ),
    size,
  );
}
