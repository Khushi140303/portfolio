'use client';
import { animate, motion, useInView } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';

/*
  Numbers that fill up like liquid. Each card holds a wave that rises to its
  level as it scrolls into view while the number counts up beside it.
*/

type Stat = { value: number; prefix?: string; suffix: string; label: string; fill: number; color: string };

const stats: Stat[] = [
  { value: 5000, suffix: '+', label: 'live job listings served by my API', fill: 0.82, color: '#22d3ff' },
  { value: 2, suffix: ' min', label: 'median first reply, down from about a day', fill: 0.64, color: '#ff2bd6' },
  { value: 90, suffix: '%', label: 'fewer failed data syncs after my fix', fill: 0.9, color: '#7b8cff' },
  { value: 85, suffix: '%', label: 'GraphRAG accuracy vs. 35% without retrieval', fill: 0.85, color: '#b46bff' },
];

function Counter({ to, play }: { to: number; play: boolean }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!play) return;
    const c = animate(0, to, { duration: 1.8, ease: [0.22, 1, 0.36, 1], onUpdate: (v) => setN(Math.round(v)) });
    return () => c.stop();
  }, [play, to]);
  return <>{n.toLocaleString('en-US')}</>;
}

function Wave({ color, level, play }: { color: string; level: number; play: boolean }) {
  return (
    <motion.div
      className="absolute inset-x-0 bottom-0 pointer-events-none"
      initial={{ height: '0%' }}
      animate={{ height: play ? `${level * 100}%` : '0%' }}
      transition={{ duration: 2, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="absolute inset-0 top-3" style={{ background: `${color}1f` }} />
      <svg className="wave-svg absolute left-0 -top-1 w-[200%] h-4" viewBox="0 0 1200 20" preserveAspectRatio="none">
        <path
          d="M0 10 Q 75 0 150 10 T 300 10 T 450 10 T 600 10 T 750 10 T 900 10 T 1050 10 T 1200 10 V 20 H 0 Z"
          fill={`${color}1f`}
        />
        <path
          d="M0 10 Q 75 0 150 10 T 300 10 T 450 10 T 600 10 T 750 10 T 900 10 T 1050 10 T 1200 10"
          fill="none"
          stroke={color}
          strokeOpacity="0.7"
          strokeWidth="1.5"
        />
      </svg>
    </motion.div>
  );
}

export default function Stats() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-120px' });

  return (
    <section className="relative py-24 md:py-32 px-6 md:px-10">
      <div ref={ref} className="max-w-[1600px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: i * 0.1 }}
            data-cursor="hover"
            className="relative overflow-hidden rounded-2xl border border-white/10 p-6 md:p-8 min-h-[220px] flex flex-col justify-between bg-white/[0.01]"
          >
            <Wave color={s.color} level={s.fill} play={inView} />
            <div className="relative font-display text-6xl md:text-7xl text-cream leading-none" style={{ color: s.color, textShadow: `0 0 16px ${s.color}88` }}>
              <Counter to={s.value} play={inView} />
              <span className="text-4xl md:text-5xl">{s.suffix}</span>
            </div>
            <p className="relative text-cream/70 text-base leading-snug max-w-[16rem]">{s.label}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
