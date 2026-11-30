'use client';

import { useEffect } from 'react';

export function PageMotion() {
  useEffect(() => {
    const root = document.documentElement;
    const oldRestoration = history.scrollRestoration;
    history.scrollRestoration = 'manual';
    if (location.hash) history.replaceState(null, '', location.pathname + location.search);
    window.scrollTo({top: 0, behavior: 'instant'});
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
          const distance = root.scrollHeight - innerHeight;
          const progress = distance > 0 ? Math.min(1, Math.max(0, scrollY / distance)) : 0;
          const spread = Math.sin(progress * Math.PI);
          root.style.setProperty('--reading-progress', String(progress));
          root.style.setProperty('--assembly-spread', `${spread * 100}px`);
          root.style.setProperty('--assembly-rz', `${-28 + progress * 170}deg`);
          root.style.setProperty('--assembly-rx', `${58 - Math.sin(progress * Math.PI * 2) * 20}deg`);
          root.style.setProperty('--assembly-scale', String(1 - spread * .12));
          root.style.setProperty('--stage-detail', String(.85 - spread * .5));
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
    return () => { cleanup(); history.scrollRestoration = oldRestoration; preference.removeEventListener('change', setup); };
  }, []);
  return <><div className="pointer-aura" aria-hidden="true"/><div className="reading-progress" aria-hidden="true"/></>;
}
