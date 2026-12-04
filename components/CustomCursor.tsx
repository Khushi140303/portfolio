'use client';
import { useEffect, useRef } from 'react';

/*
  Liquid cursor. A chain of blobs follows the mouse, each one lagging the one
  before it. An SVG "goo" filter blurs them together and sharpens the edge
  again, so they stretch, merge and split like a drop of liquid.
  Hovering a link or card swells the head of the drop.
*/

const BLOBS = 9;

export default function CustomCursor() {
  const wrap = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = wrap.current;
    if (!root) return;
    if (window.matchMedia('(pointer: coarse)').matches) {
      root.style.display = 'none';
      return;
    }
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const dots = Array.from(root.querySelectorAll<HTMLDivElement>('.goo-blob'));
    const pts = dots.map(() => ({ x: -100, y: -100 }));
    let mx = -100, my = -100;
    let hover = false;
    let raf = 0;

    const onMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
    };
    const onOver = (e: MouseEvent) => {
      hover = !!(e.target as HTMLElement).closest('a, button, [data-cursor="hover"]');
    };
    const onLeave = () => {
      mx = my = -100;
    };

    const tick = () => {
      let x = mx, y = my;
      pts.forEach((p, i) => {
        const ease = reduced ? 1 : i === 0 ? 0.35 : 0.42;
        p.x += (x - p.x) * ease;
        p.y += (y - p.y) * ease;
        const base = i === 0 ? (hover ? 46 : 18) : Math.max(4, 16 - i * 1.4);
        dots[i].style.transform = `translate(${p.x - base / 2}px, ${p.y - base / 2}px)`;
        dots[i].style.width = dots[i].style.height = `${base}px`;
        x = p.x;
        y = p.y;
      });
      raf = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseover', onOver);
    document.addEventListener('mouseleave', onLeave);
    raf = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseover', onOver);
      document.removeEventListener('mouseleave', onLeave);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      <svg width="0" height="0" className="absolute" aria-hidden="true">
        <defs>
          <filter id="goo">
            <feGaussianBlur in="SourceGraphic" stdDeviation="6" result="blur" />
            <feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -9" />
          </filter>
        </defs>
      </svg>
      <div ref={wrap} className="goo-cursor" aria-hidden="true">
        {Array.from({ length: BLOBS }, (_, i) => (
          <div key={i} className="goo-blob" />
        ))}
      </div>
    </>
  );
}
