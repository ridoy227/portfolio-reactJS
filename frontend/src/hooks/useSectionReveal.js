import { useEffect } from 'react';

// Fades each top-level section up as it scrolls into view.
// The classes are added from JS, so without JS every section stays visible.
export const useSectionReveal = (containerRef) => {
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    // The header and the hero have their own load animations
    const targets = [...container.children].filter(
      (el) => el.tagName !== 'HEADER' && el.id !== 'home',
    );

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-revealed');
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0, rootMargin: '0px 0px -12% 0px' },
    );

    targets.forEach((el) => {
      // Already on screen (e.g. after a reload mid-page): show it without animating
      if (el.getBoundingClientRect().top < window.innerHeight) return;
      el.classList.add('reveal');
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, [containerRef]);
};
