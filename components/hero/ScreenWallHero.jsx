import fs from 'node:fs';
import path from 'node:path';
import ScreenWall from './ScreenWall';

// Server side of the screen-wall hero: picks the sharpest screenshot sizes that exist on disk.
const exists = (p) => p && fs.existsSync(path.join(process.cwd(), 'public', p));

export default function ScreenWallHero({ projects = [], ...rest }) {
  const items = projects.filter((p) => p.thumb || p.image).map((p) => {
    const ring = (p.thumb || '').replace('/brands/', '/brands/ring/').replace('-sm.webp', '.webp');
    const src = exists(ring) ? ring : p.thumb || p.image;
    const sm = src.replace(/\.webp$/, '-sm.webp');
    return {
      slug: p.slug, title: p.title, tag: p.tag || '', summary: p.summary || '', accent: p.accent || '#d8ff36',
      liveUrl: p.liveUrl || '', src, sm: exists(sm) ? sm : null, thumb: p.thumb || src, image: p.image || null,
    };
  });
  return <ScreenWall items={items} {...rest} />;
}
