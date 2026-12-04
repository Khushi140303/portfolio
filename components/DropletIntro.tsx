'use client';
import { AnimatePresence, motion, useAnimationControls } from 'framer-motion';
import { useEffect, useState } from 'react';

/*
  Liquid droplet intro.
  A drop of ember falls, stretches, hits the surface and splashes. The impact
  sends ripples outward and a widening hole in the ink reveals the site.
  Plays once per browser session, skips on click or key press, and is
  skipped entirely for people who prefer reduced motion.
*/

const SPLASH = Array.from({ length: 10 }, (_, i) => {
  const angle = (-170 + (i * 160) / 9) * (Math.PI / 180); // fan upward
  const speed = 60 + ((i * 37) % 50);
  return { dx: Math.cos(angle) * speed * 2.2, dy: Math.sin(angle) * speed * 1.6, r: 3 + (i % 3) * 2 };
});

export default function DropletIntro() {
  const [show, setShow] = useState(false);
  const [phase, setPhase] = useState<'fall' | 'splash' | 'reveal'>('fall');
  const hole = useAnimationControls();

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let seen = false;
    try {
      seen = sessionStorage.getItem('droplet-intro') === '1';
    } catch {}
    if (reduced || seen) return;
    setShow(true);
    document.documentElement.style.overflow = 'hidden';

    const t1 = setTimeout(() => setPhase('splash'), 900);
    const t2 = setTimeout(() => {
      setPhase('reveal');
      hole.start({ r: 1600, transition: { duration: 1.1, ease: [0.65, 0, 0.35, 1] } });
    }, 1450);
    const t3 = setTimeout(finish, 2600);

    const skip = () => finish();
    window.addEventListener('pointerdown', skip, { once: true });
    window.addEventListener('keydown', skip, { once: true });

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      window.removeEventListener('pointerdown', skip);
      window.removeEventListener('keydown', skip);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function finish() {
    try {
      sessionStorage.setItem('droplet-intro', '1');
    } catch {}
    document.documentElement.style.overflow = '';
    setShow(false);
  }

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="intro"
          className="fixed inset-0 z-[200] pointer-events-auto"
          exit={{ opacity: 0, transition: { duration: 0.3 } }}
          aria-hidden="true"
        >
          <svg className="absolute inset-0 w-full h-full" viewBox="-500 -500 1000 1000" preserveAspectRatio="xMidYMid slice">
            <defs>
              <mask id="intro-hole">
                <rect x="-2000" y="-2000" width="4000" height="4000" fill="white" />
                <motion.circle cx="0" cy="0" initial={{ r: 0 }} animate={hole} fill="black" />
              </mask>
              <radialGradient id="drop-shine" cx="35%" cy="30%" r="70%">
                <stop offset="0%" stopColor="#ff9bee" />
                <stop offset="45%" stopColor="#ff2bd6" />
                <stop offset="100%" stopColor="#a3008a" />
              </radialGradient>
            </defs>

            {/* The ink surface, with a growing hole once the drop lands */}
            <rect x="-2000" y="-2000" width="4000" height="4000" fill="#06060a" mask="url(#intro-hole)" />

            {/* Falling drop */}
            {phase === 'fall' && (
              <motion.path
                d="M0,-34 C10,-18 22,-4 22,10 C22,24 12,34 0,34 C-12,34 -22,24 -22,10 C-22,-4 -10,-18 0,-34 Z"
                fill="url(#drop-shine)"
                initial={{ y: -560, scaleY: 0.9, scaleX: 0.9 }}
                animate={{ y: [-560, -40, 0], scaleY: [0.9, 1.35, 0.55], scaleX: [0.9, 0.85, 1.5] }}
                transition={{ duration: 0.9, times: [0, 0.8, 1], ease: ['easeIn', 'easeOut'] }}
              />
            )}

            {/* Splash: ripples plus flying droplets */}
            {phase !== 'fall' && (
              <g>
                {[0, 0.12, 0.26].map((d, i) => (
                  <motion.ellipse
                    key={i}
                    cx="0"
                    cy="0"
                    fill="none"
                    stroke={i === 1 ? '#22d3ff' : '#ff2bd6'}
                    strokeWidth={3 - i * 0.6}
                    initial={{ rx: 4, ry: 1.5, opacity: 0.9 }}
                    animate={{ rx: 520, ry: 170, opacity: 0 }}
                    transition={{ duration: 1.3, delay: d, ease: [0.22, 1, 0.36, 1] }}
                  />
                ))}
                {SPLASH.map((p, i) => (
                  <motion.circle
                    key={i}
                    r={p.r}
                    fill="#ff2bd6"
                    initial={{ cx: 0, cy: 0, opacity: 1 }}
                    animate={{ cx: [0, p.dx * 0.6, p.dx], cy: [0, p.dy, p.dy * 0.2 + 60], opacity: [1, 1, 0] }}
                    transition={{ duration: 0.85, ease: 'easeOut' }}
                  />
                ))}
                <motion.circle
                  cx="0"
                  cy="0"
                  fill="#ff2bd6"
                  initial={{ r: 26 }}
                  animate={{ r: 0 }}
                  transition={{ duration: 0.35, ease: 'easeIn' }}
                />
              </g>
            )}
          </svg>

          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: phase === 'reveal' ? 0 : 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="absolute bottom-10 left-1/2 -translate-x-1/2 font-mono text-[10px] uppercase tracking-[0.35em] text-cream/40"
          >
            Khushi Agarwal · click to skip
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
