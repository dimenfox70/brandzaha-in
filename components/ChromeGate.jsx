'use client';
import { usePathname } from 'next/navigation';

// Site chrome (header, footer, chat, cursor, preloader…) is not shown in /admin.
export default function ChromeGate({ children }) {
  return usePathname()?.startsWith('/admin') ? null : children;
}
