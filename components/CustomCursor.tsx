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
      wake();
    };
    const onOver = (e: MouseEvent) => {
      hover = !!(e.target as HTMLElement).closest('a, button, [data-cursor="hover"]');
      wake();
    };
    const onLeave = () => {
      mx = my = -100;
      wake();
    };

    // The goo filter only runs inside a small box that follows the drop,
    // and the loop stops once the drop has caught up with the mouse.
    const BOX = 320;
    let running = false;
    const tick = () => {
      let x = mx, y = my;
      let moving = false;
      const hx = pts[0].x, hy = pts[0].y;
      root.style.transform = `translate(${hx - BOX / 2}px, ${hy - BOX / 2}px)`;
      pts.forEach((p, i) => {
        const ease = reduced ? 1 : i === 0 ? 0.35 : 0.42;
        const dx = x - p.x, dy = y - p.y;
        if (Math.abs(dx) > 0.3 || Math.abs(dy) > 0.3) moving = true;
        p.x += dx * ease;
        p.y += dy * ease;
        const base = i === 0 ? (hover ? 46 : 18) : Math.max(4, 16 - i * 1.4);
        dots[i].style.transform = `translate(${p.x - hx + BOX / 2 - base / 2}px, ${p.y - hy + BOX / 2 - base / 2}px)`;
        dots[i].style.width = dots[i].style.height = `${base}px`;
        x = p.x;
        y = p.y;
      });
      if (moving) raf = requestAnimationFrame(tick);
      else running = false;
    };
    const wake = () => {
      if (!running) {
        running = true;
        raf = requestAnimationFrame(tick);
      }
    };

    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseover', onOver);
    document.addEventListener('mouseleave', onLeave);
    wake();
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
