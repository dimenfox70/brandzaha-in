/* eslint-disable @next/next/no-img-element */
import { site } from '@/lib/site';

// Brand icons for BrandZaha's social profiles (files in public/social/).
const ICONS = { Instagram: 'instagram', LinkedIn: 'linkedin', Facebook: 'facebook', YouTube: 'youtube' };

export default function SocialIcons({ className = '', size = 40 }) {
  return (
    <ul className={`social-icons ${className}`.trim()} aria-label="BrandZaha on social media">
      {Object.entries(site.social).map(([name, url]) => (
        <li key={name}>
          <a href={url} className="social-icons__link" target="_blank" rel="noopener noreferrer" aria-label={`BrandZaha on ${name}`} title={name}>
            <img src={`/social/${ICONS[name] || name.toLowerCase()}.webp`} alt="" width={size} height={size} loading="lazy" decoding="async" />
          </a>
        </li>
      ))}
    </ul>
  );
}
