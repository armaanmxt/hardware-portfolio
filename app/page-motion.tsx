'use client';

import { useEffect } from 'react';

export function PageMotion() {
  useEffect(() => {
    const root = document.documentElement;
    const preference = matchMedia('(prefers-reduced-motion: reduce)');
    let cleanup = () => {};
    function setup() {
      cleanup();
      if (preference.matches) return;
      let pointerFrame = 0, scrollFrame = 0;
      const fine = matchMedia('(pointer: fine)').matches;
      const onMove = (event: PointerEvent) => {
        cancelAnimationFrame(pointerFrame);
        pointerFrame = requestAnimationFrame(() => {
          root.style.setProperty('--pointer-x', `${event.clientX}px`);
          root.style.setProperty('--pointer-y', `${event.clientY}px`);
          root.style.setProperty('--chip-rx', `${(event.clientY / innerHeight - .5) * -7}deg`);
          root.style.setProperty('--chip-ry', `${(event.clientX / innerWidth - .5) * 9}deg`);
        });
      };
      const onScroll = () => {
        cancelAnimationFrame(scrollFrame);
        scrollFrame = requestAnimationFrame(() => {
          const hero = document.querySelector('.hero');
          const travel = hero ? Math.max(hero.getBoundingClientRect().height, 1) : innerHeight;
          const progress = Math.min(1, Math.max(0, scrollY / travel));
          root.style.setProperty('--chip-scroll-y', `${progress * 95}px`);
          root.style.setProperty('--chip-scroll-rz', `${-16 + progress * 54}deg`);
          root.style.setProperty('--chip-scroll-rx', `${progress * 38}deg`);
          root.style.setProperty('--chip-scroll-scale', String(1 - progress * .14));
          const distance = root.scrollHeight - innerHeight;
          root.style.setProperty('--reading-progress', String(distance > 0 ? scrollY / distance : 0));
        });
      };
      const observer = new IntersectionObserver(entries => entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.setAttribute('data-reveal', 'shown');
          observer.unobserve(entry.target);
        }
      }), {threshold: .08});
      const observe = () => {
        document.querySelectorAll('.section-top,.work-row,.experience-row').forEach(element => {
          if (element.hasAttribute('data-reveal')) return;
          element.setAttribute('data-reveal', 'pending');
          observer.observe(element);
        });
      };
      observe();
      const mutations = new MutationObserver(() => { observe(); onScroll(); });
      mutations.observe(document.querySelector('main')!, {childList: true, subtree: true});
      if (fine) addEventListener('pointermove', onMove, {passive:true});
      addEventListener('scroll', onScroll, {passive:true});
      addEventListener('resize', onScroll);
      onScroll();
      cleanup = () => {
        removeEventListener('pointermove', onMove);
        removeEventListener('scroll', onScroll);
        removeEventListener('resize', onScroll);
        observer.disconnect(); mutations.disconnect();
        cancelAnimationFrame(pointerFrame); cancelAnimationFrame(scrollFrame);
        document.querySelectorAll('[data-reveal]').forEach(el => el.removeAttribute('data-reveal'));
      };
    }
    setup();
    preference.addEventListener('change', setup);
    return () => { cleanup(); preference.removeEventListener('change', setup); };
  }, []);
  return <><div className="pointer-aura" aria-hidden="true"/><div className="reading-progress" aria-hidden="true"/></>;
}
