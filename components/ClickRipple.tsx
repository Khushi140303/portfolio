'use client';
import { useEffect } from 'react';

/*
  Tap anywhere and the page ripples like water: two rings spread from the
  click point and a few droplets jump out. Pure DOM + CSS keyframes, so it
  costs nothing when idle.
*/

export default function ClickRipple() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const onDown = (e: PointerEvent) => {
      const layer = document.createElement('div');
      layer.className = 'ripple-layer';
      layer.style.left = `${e.clientX}px`;
      layer.style.top = `${e.clientY}px`;

      for (let i = 0; i < 2; i++) {
        const ring = document.createElement('span');
        ring.className = 'ripple-ring';
        ring.style.animationDelay = `${i * 110}ms`;
        layer.appendChild(ring);
      }
      for (let i = 0; i < 6; i++) {
        const drop = document.createElement('span');
        drop.className = 'ripple-drop';
        const a = (Math.PI * 2 * i) / 6 + Math.random() * 0.5;
        const d = 22 + Math.random() * 22;
        drop.style.setProperty('--dx', `${Math.cos(a) * d}px`);
        drop.style.setProperty('--dy', `${Math.sin(a) * d}px`);
        layer.appendChild(drop);
      }
      document.body.appendChild(layer);
      setTimeout(() => layer.remove(), 900);
    };

    window.addEventListener('pointerdown', onDown);
    return () => window.removeEventListener('pointerdown', onDown);
  }, []);

  return null;
}
