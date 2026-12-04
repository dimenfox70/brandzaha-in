'use client';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

// Phones: under every card rail (see "MOBILE CAROUSELS" in globals.css) add small dots that
// show which card is in view. Purely visual; the rails themselves are plain CSS scrollers.
const RAILS = '.steps3, .work-list, .pf-grid, .svc-grid, .process, .brand-grid, .shop-grid, .zh-caps, .zh-ints, .zh-plans, .faq-notes, .cw__wall, .grow-problem__list, .grow-who__grid';

export default function RailDots() {
  const pathname = usePathname();
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 699px)');
    if (!mq.matches) return;
    const cleanups = [];
    document.querySelectorAll(RAILS).forEach((rail) => {
      const items = [...rail.children];
      if (items.length < 2 || rail.nextElementSibling?.classList.contains('rail-dots')) return;
      const dots = document.createElement('div');
      dots.className = 'rail-dots';
      dots.setAttribute('aria-hidden', 'true');
      items.forEach(() => dots.appendChild(document.createElement('span')));
      rail.after(dots);
      const update = () => {
        const x = rail.scrollLeft + rail.clientWidth * 0.3;
        let on = 0;
        items.forEach((it, i) => { if (it.offsetLeft - rail.offsetLeft <= x) on = i; });
        if (rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 4) on = items.length - 1;
        [...dots.children].forEach((d, i) => d.classList.toggle('is-on', i === on));
      };
      update();
      rail.addEventListener('scroll', update, { passive: true });
      cleanups.push(() => { rail.removeEventListener('scroll', update); dots.remove(); });
    });
    return () => cleanups.forEach((c) => c());
  }, [pathname]);
  return null;
}
