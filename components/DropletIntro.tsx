'use client';
import { AnimatePresence, motion, useAnimationControls } from 'framer-motion';
import { useEffect, useState } from 'react';
import Avatar from './Avatar';

/*
  Intro: the neon avatar traces itself in, types for a moment while code
  floats off the laptop, then a glow from the screen widens into a hole that
  reveals the site. Plays once per browser session, skips on click or key
  press, and is skipped entirely for people who prefer reduced motion.
*/

export default function DropletIntro() {
  const [show, setShow] = useState(false);
  const [phase, setPhase] = useState<'draw' | 'reveal'>('draw');
  const hole = useAnimationControls();

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let seen = false;
    try {
      seen = sessionStorage.getItem('avatar-intro') === '1';
    } catch {}
    if (reduced || seen) return;
    setShow(true);
    document.documentElement.style.overflow = 'hidden';

    const t1 = setTimeout(() => {
      setPhase('reveal');
      hole.start({ r: 1700, transition: { duration: 1.0, ease: [0.65, 0, 0.35, 1] } });
    }, 1500);
    const t2 = setTimeout(finish, 2600);

    const skip = () => finish();
    window.addEventListener('pointerdown', skip, { once: true });
    window.addEventListener('keydown', skip, { once: true });
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      window.removeEventListener('pointerdown', skip);
      window.removeEventListener('keydown', skip);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function finish() {
    try {
      sessionStorage.setItem('avatar-intro', '1');
    } catch {}
    document.documentElement.style.overflow = '';
    setShow(false);
  }

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="intro"
          className="fixed inset-0 z-[200]"
          exit={{ opacity: 0, transition: { duration: 0.3 } }}
          aria-hidden="true"
        >
          <svg className="absolute inset-0 w-full h-full" viewBox="-500 -500 1000 1000" preserveAspectRatio="xMidYMid slice">
            <defs>
              <mask id="intro-hole">
                <rect x="-2000" y="-2000" width="4000" height="4000" fill="white" />
                <motion.circle cx="0" cy="60" initial={{ r: 0 }} animate={hole} fill="black" />
              </mask>
            </defs>
            <rect x="-2000" y="-2000" width="4000" height="4000" fill="#06060a" mask="url(#intro-hole)" />
            {phase === 'reveal' && (
              <>
                <motion.circle cx="0" cy="60" fill="none" stroke="#22d3ff" strokeWidth="3" initial={{ r: 0, opacity: 1 }} animate={{ r: 700, opacity: 0 }} transition={{ duration: 1.1 }} />
                <motion.circle cx="0" cy="60" fill="none" stroke="#ff2bd6" strokeWidth="3" initial={{ r: 0, opacity: 1 }} animate={{ r: 520, opacity: 0 }} transition={{ duration: 1.1, delay: 0.1 }} />
              </>
            )}
          </svg>

          <motion.div
            className="absolute inset-0 flex items-center justify-center"
            animate={phase === 'reveal' ? { scale: 0.6, opacity: 0 } : { scale: 1, opacity: 1 }}
            transition={{ duration: 0.7, ease: [0.65, 0, 0.35, 1] }}
          >
            <Avatar draw className="w-[min(78vw,460px)]" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: phase === 'reveal' ? 0 : 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="absolute bottom-10 left-1/2 -translate-x-1/2 font-mono text-[10px] uppercase tracking-[0.35em] text-cream/60"
          >
            Khushi Agarwal · click to skip
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
