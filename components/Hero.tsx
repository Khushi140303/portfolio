'use client';
import dynamic from 'next/dynamic';
import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import Avatar from './Avatar';
import StaticSynthwave from './StaticSynthwave';

const HeroScene = dynamic(() => import('./HeroScene'), { ssr: false });

const TAGLINE = 'backend & data systems · M.S. CS @ NYU Tandon, May 2027';

function Typed({ text, delay = 0 }: { text: string; delay?: number }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setN(text.length);
      return;
    }
    let i = 0;
    let id: ReturnType<typeof setInterval>;
    const start = setTimeout(() => {
      id = setInterval(() => {
        i += 1;
        setN(i);
        if (i >= text.length) clearInterval(id);
      }, 32);
    }, delay);
    return () => {
      clearTimeout(start);
      clearInterval(id);
    };
  }, [text, delay]);
  return (
    <>
      {text.slice(0, n)}
      <span className="caret" aria-hidden="true">_</span>
    </>
  );
}

export default function Hero() {
  // Phones and touch devices get the CSS version of the scene instead of WebGL
  const [light, setLight] = useState(true);
  useEffect(() => {
    setLight(window.matchMedia('(max-width: 767px), (pointer: coarse)').matches);
  }, []);
  return (
    <section id="top" className="relative min-h-screen flex items-end overflow-hidden pb-16 md:pb-20">
      {light ? <StaticSynthwave /> : <HeroScene />}

      {/* Fade the scene into the page */}
      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-b from-transparent to-ink pointer-events-none" />
      <div className="absolute inset-0 scanlines pointer-events-none" />

      <div className="absolute top-28 left-6 md:left-10 font-mono text-[10px] uppercase tracking-[0.25em] text-sky/70 hidden md:block z-10">
        <div>Portfolio</div>
        <div>2026 · Vol. 02</div>
      </div>
      <div className="absolute top-28 right-6 md:right-10 font-mono text-[10px] uppercase tracking-[0.25em] text-ember/70 text-right hidden md:block z-10">
        <div>New York</div>
        <div>40.6943° N / 73.9249° W</div>
      </div>

      {/* Khushi at her laptop, sitting on the horizon to the right */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.4 }}
        className="absolute z-10 right-4 md:right-10 top-[18%] md:top-auto md:bottom-[30%] w-[38vw] max-w-[360px] min-w-[150px] pointer-events-none"
      >
        <Avatar />
      </motion.div>

      <div className="relative z-10 w-full max-w-[1600px] mx-auto px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="font-mono text-xs md:text-sm text-sky mb-5"
        >
          <span className="text-ember">&gt;</span> whoami
        </motion.div>

        <h1 className="font-neon leading-[0.9] tracking-tight select-none">
          <span className="block text-[15vw] md:text-[9.5vw] neon-pink flicker-on glitch" data-text="KHUSHI">
            KHUSHI
          </span>
          <span className="block text-[15vw] md:text-[9.5vw] neon-blue flicker-on glitch" data-text="AGARWAL" style={{ animationDelay: '0.35s' }}>
            AGARWAL
          </span>
        </h1>

        <div className="mt-6 font-mono text-sm md:text-base text-cream/80 min-h-[1.5em]">
          <span className="text-ember">~/</span>
          <Typed text={TAGLINE} delay={900} />
        </div>

        <div className="mt-8 flex flex-col md:flex-row md:items-end md:justify-between gap-8">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.8 }}
            className="text-cream/70 text-lg leading-relaxed max-w-xl"
          >
            I build the APIs, pipelines and dashboards teams rely on, and I measure whether they work.
            Software engineer at{' '}
            <a href="https://goelite.com" target="_blank" rel="noreferrer" className="text-cream link-underline">
              GoElite
            </a>
            .
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.4, duration: 0.6 }}
            className="flex flex-wrap gap-3"
          >
            <a href="#projects" className="btn-neon-pink font-mono text-xs uppercase tracking-[0.18em] px-5 py-3 rounded-full">
              View projects
            </a>
            <a
              href="/Khushi_Agarwal_Resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="btn-neon-blue font-mono text-xs uppercase tracking-[0.18em] px-5 py-3 rounded-full"
            >
              Resume
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
