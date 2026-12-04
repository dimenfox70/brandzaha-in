'use client';
import { useEffect, useState } from 'react';

// Light / dark switch. The choice is saved in the visitor's browser; light is the default.
// The script in app/layout.jsx applies a saved choice before the page paints (no flash).
export const THEME_KEY = 'bz-theme';
const THEME_COLOR = { light: '#f5f3ee', dark: '#0a0a0a' };

export function applyTheme(theme) {
  const root = document.documentElement;
  root.dataset.theme = theme;
  root.style.colorScheme = theme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', THEME_COLOR[theme]);
}

export default function ThemeToggle({ className = '' }) {
  const [theme, setTheme] = useState('light');
  useEffect(() => {
    const saved = document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
    if (saved === 'dark') applyTheme('dark'); // also sets the browser bar colour
    setTheme(saved);
  }, []);

  const toggle = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    // A short cross-fade instead of a hard cut (skipped for reduced motion).
    const root = document.documentElement;
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      root.classList.add('theme-fade');
      setTimeout(() => root.classList.remove('theme-fade'), 450);
    }
    applyTheme(next);
    try { localStorage.setItem(THEME_KEY, next); } catch { /* private mode: still switches for this visit */ }
    setTheme(next);
  };

  const dark = theme === 'dark';
  return (
    <button
      type="button"
      className={`theme-toggle ${dark ? 'is-dark' : ''} ${className}`}
      onClick={toggle}
      aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
      aria-pressed={dark}
      title={dark ? 'Light mode' : 'Dark mode'}
    >
      <span className="theme-toggle__track" aria-hidden="true">
        <span className="theme-toggle__knob">
          <svg className="theme-toggle__sun" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <circle cx="12" cy="12" r="4.2" /><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6" />
          </svg>
          <svg className="theme-toggle__moon" viewBox="0 0 24 24" width="14" height="14" fill="currentColor">
            <path d="M20.5 14.6A8.6 8.6 0 0 1 9.4 3.5a8.6 8.6 0 1 0 11.1 11.1z" />
          </svg>
        </span>
      </span>
    </button>
  );
}
