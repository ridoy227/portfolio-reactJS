import React, { useEffect, useRef } from 'react';
import { LuArrowUpRight } from 'react-icons/lu';

// Interactive elements where the normal pointer is shown instead of the badge
const INTERACTIVE = 'a, button, [role="button"], .hero-tech-icon';

// A round "Hire me" badge that follows the mouse inside the hero.
// Clicking empty space in the hero scrolls to the contact section.
// Only active on devices with a precise pointer that can hover (not touch screens).
export const HeroCursor = ({ heroRef }) => {
  const cursorRef = useRef(null);

  useEffect(() => {
    const hero = heroRef.current;
    const cursor = cursorRef.current;
    if (!hero || !cursor) return undefined;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return undefined;

    const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const target = { x: 0, y: 0 };
    const pos = { x: 0, y: 0 };
    let frame = 0;
    let inside = false;

    const render = () => {
      // ease toward the pointer for a soft trailing effect
      pos.x += (target.x - pos.x) * (smooth ? 0.22 : 1);
      pos.y += (target.y - pos.y) * (smooth ? 0.22 : 1);
      cursor.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0) translate(-50%, -50%)`;
      const settled = Math.abs(target.x - pos.x) < 0.1 && Math.abs(target.y - pos.y) < 0.1;
      frame = inside && !settled ? requestAnimationFrame(render) : 0;
    };

    const onMove = (e) => {
      target.x = e.clientX;
      target.y = e.clientY;
      if (!inside) {
        // first move after entering: jump straight to the pointer
        inside = true;
        pos.x = target.x;
        pos.y = target.y;
      }
      const overInteractive = Boolean(e.target.closest(INTERACTIVE));
      cursor.classList.toggle('is-visible', !overInteractive);
      hero.classList.toggle('hero-cursor-active', !overInteractive);
      if (!frame) frame = requestAnimationFrame(render);
    };

    const onLeave = () => {
      inside = false;
      cursor.classList.remove('is-visible');
      hero.classList.remove('hero-cursor-active');
    };

    const onClick = (e) => {
      if (e.target.closest(INTERACTIVE)) return;
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    };

    // Scrolling moves the hero without a pointermove: hide the badge if the pointer is no longer over it
    const onScroll = () => {
      if (inside && !hero.contains(document.elementFromPoint(target.x, target.y))) onLeave();
    };

    hero.addEventListener('pointermove', onMove);
    window.addEventListener('scroll', onScroll, { passive: true });
    hero.addEventListener('pointerleave', onLeave);
    hero.addEventListener('click', onClick);
    return () => {
      cancelAnimationFrame(frame);
      hero.removeEventListener('pointermove', onMove);
      window.removeEventListener('scroll', onScroll);
      hero.removeEventListener('pointerleave', onLeave);
      hero.removeEventListener('click', onClick);
      hero.classList.remove('hero-cursor-active');
    };
  }, [heroRef]);

  return (
    <div className="hero-cursor" ref={cursorRef} aria-hidden="true">
      <div className="hero-cursor-badge">
        {/* "HIRE ME" repeated around the circle; the ring rotates continuously */}
        <svg className="hero-cursor-ring" viewBox="0 0 100 100">
          <defs>
            <path id="hero-cursor-circle" d="M 50 50 m -37 0 a 37 37 0 1 1 74 0 a 37 37 0 1 1 -74 0" />
          </defs>
          <text>
            <textPath href="#hero-cursor-circle" textLength="232" lengthAdjust="spacing">
              {/* trailing non-breaking space keeps a gap where the text meets its start */}
              {'HIRE ME • HIRE ME • HIRE ME •\u00A0'}
            </textPath>
          </text>
        </svg>
        <LuArrowUpRight className="hero-cursor-arrow" />
      </div>
    </div>
  );
};
