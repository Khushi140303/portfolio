'use client';
import dynamic from 'next/dynamic';
import { motion } from 'framer-motion';

const HeroScene = dynamic(() => import('./HeroScene'), { ssr: false });

const reveal = {
  hidden: { y: '110%', opacity: 0 },
  show: (i: number) => ({
    y: 0,
    opacity: 1,
    transition: { duration: 0.9, delay: 0.2 + i * 0.08, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function Hero() {
  return (
    <section id="top" className="relative min-h-screen flex items-end overflow-hidden pb-20">
      {/* 3D Scene background */}
      <HeroScene />

      {/* Radial vignette */}
      <div className="absolute inset-0 bg-gradient-to-b from-ink/10 via-transparent to-ink pointer-events-none" />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at center, transparent 0%, transparent 40%, rgba(10,10,15,0.85) 100%)',
        }}
      />

      {/* Meta info top corners */}
      <div className="absolute top-28 left-6 md:left-10 font-mono text-[10px] uppercase tracking-[0.25em] text-cream/40 hidden md:block z-10">
        <div>Portfolio</div>
        <div>2026 · Vol. 01</div>
      </div>
      <div className="absolute top-28 right-6 md:right-10 font-mono text-[10px] uppercase tracking-[0.25em] text-cream/40 text-right hidden md:block z-10">
        <div>New York</div>
        <div>40.6943° N / 73.9249° W</div>
      </div>

      {/* Main content */}
      <div className="relative z-10 w-full max-w-[1600px] mx-auto px-6 md:px-10">
        <div className="overflow-hidden">
          <motion.div variants={reveal} initial="hidden" animate="show" custom={0}>
            <div className="font-mono text-xs uppercase tracking-[0.3em] text-ember mb-4 flex items-center gap-3">
              Khushi Agarwal
            </div>
          </motion.div>
        </div>

        <h1 className="font-display text-[16vw] md:text-[10vw] leading-[0.85] tracking-tighter text-cream">
          <span className="block overflow-hidden">
            <motion.span variants={reveal} initial="hidden" animate="show" custom={1} className="block">
              Engineer.
            </motion.span>
          </span>
          <span className="block overflow-hidden">
            <motion.span variants={reveal} initial="hidden" animate="show" custom={2} className="block italic text-cream/90">
              Researcher.
            </motion.span>
          </span>
          <span className="block overflow-hidden">
            <motion.span variants={reveal} initial="hidden" animate="show" custom={3} className="block">
              <span className="text-ember">Caffeine</span>-compiled.
            </motion.span>
          </span>
        </h1>

        <div className="mt-10 flex flex-col md:flex-row md:items-end md:justify-between gap-8">
          <div className="overflow-hidden max-w-xl">
            <motion.p
              variants={reveal}
              initial="hidden"
              animate="show"
              custom={5}
              className="text-cream/70 text-lg md:text-xl leading-relaxed"
            >
              CS grad student at NYU Tandon building backend and data systems, with a soft spot
              for machine learning and quant finance. Software engineer at{' '}
              <span className="text-cream link-underline">
                <a href="https://goelite.com" target="_blank" rel="noreferrer">GoElite</a>
              </span>.
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.4, duration: 1 }}
            className="font-mono text-[10px] uppercase tracking-[0.3em] text-cream/40 flex items-center gap-3"
          >
            <span className="w-2 h-2 rounded-full bg-moss animate-pulse" />
            Scroll to explore
          </motion.div>
        </div>
      </div>
    </section>
  );
}
