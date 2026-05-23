'use client';
import { motion } from 'framer-motion';
import { useRef, useState } from 'react';
import { projects, type Project } from '@/lib/projects';

const accentMap = {
  ember: { color: '#ff5436', text: 'text-ember', border: 'hover:border-ember/60', bg: 'bg-ember/5' },
  sky: { color: '#5db3ff', text: 'text-sky', border: 'hover:border-sky/60', bg: 'bg-sky/5' },
  moss: { color: '#7cc18d', text: 'text-moss', border: 'hover:border-moss/60', bg: 'bg-moss/5' },
  violet: { color: '#b794f4', text: 'text-violet', border: 'hover:border-violet/60', bg: 'bg-violet/5' },
};

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState('translate(0px, 0px)');
  const accent = accentMap[project.accent];

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    setTransform(`translate(${x * 0.04}px, ${y * 0.04}px)`);
  };

  const reset = () => setTransform('translate(0px, 0px)');

  const isLarge = project.featured;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: (index % 4) * 0.06, ease: [0.22, 1, 0.36, 1] }}
      viewport={{ once: true, margin: '-80px' }}
      onMouseMove={handleMouseMove}
      onMouseLeave={reset}
      data-cursor="hover"
      className={`relative group border border-white/8 rounded-2xl p-6 md:p-8 bg-gradient-to-br from-white/[0.02] to-transparent ${accent.border} transition-colors duration-500 overflow-hidden ${
        isLarge ? 'lg:col-span-2 lg:row-span-1' : ''
      }`}
      style={{ minHeight: isLarge ? 360 : 320 }}
    >
      {/* Accent glow blob */}
      <div
        className="absolute -top-20 -right-20 w-60 h-60 rounded-full opacity-0 group-hover:opacity-30 blur-3xl transition-opacity duration-700 pointer-events-none"
        style={{ background: accent.color }}
      />

      {/* Number + category */}
      <div className="flex items-start justify-between mb-6 relative" style={{ transform }}>
        <div className={`font-mono text-xs uppercase tracking-[0.25em] ${accent.text}`}>
          {project.num} / {project.category}
        </div>
        <div className="font-mono text-xs text-cream/40">{project.year}</div>
      </div>

      {/* Title */}
      <div style={{ transform }}>
        <h3 className={`font-display ${isLarge ? 'text-5xl md:text-6xl' : 'text-4xl md:text-5xl'} text-cream leading-[0.95] mb-3`}>
          {project.title}
        </h3>
        <p className="text-cream/60 text-base md:text-lg italic font-display mb-5">{project.tagline}</p>
      </div>

      {/* Description */}
      <p className="text-cream/70 text-base leading-relaxed mb-6 max-w-prose">
        {project.description}
      </p>

      {/* Stack pills */}
      <div className="flex flex-wrap gap-2 mb-6">
        {project.stack.map((s) => (
          <span
            key={s}
            className="font-mono text-[10px] uppercase tracking-wider px-2.5 py-1 border border-white/10 rounded-full text-cream/60"
          >
            {s}
          </span>
        ))}
      </div>

      {/* Links */}
      <div className="flex gap-4 font-mono text-xs uppercase tracking-[0.18em] absolute bottom-6 md:bottom-8 left-6 md:left-8">
        {project.github && (
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            className={`link-underline ${accent.text} flex items-center gap-2`}
          >
            <span>→</span> GitHub
          </a>
        )}
        {project.live && (
          <a
            href={project.live}
            target="_blank"
            rel="noreferrer"
            className="link-underline text-cream/80 flex items-center gap-2"
          >
            <span>→</span> Live
          </a>
        )}
        {!project.github && !project.live && (
          <span className="text-cream/40">Private. Ask me about it</span>
        )}
      </div>
    </motion.div>
  );
}

export default function Projects() {
  return (
    <section id="work" className="relative py-32 md:py-44 px-6 md:px-10">
      <div className="max-w-[1600px] mx-auto">
        {/* Section header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 md:mb-24 gap-6">
          <div>
            <div className="font-mono text-xs uppercase tracking-[0.25em] text-ember mb-4 flex items-center gap-3">
              <span>(02)</span>
              Selected Work
            </div>
            <h2 className="font-display text-6xl md:text-8xl text-cream leading-[0.9] tracking-tight">
              Things <span className="italic">I've built</span>
              <span className="text-ember">.</span>
            </h2>
          </div>
          <a
            href="https://github.com/Khushi140303"
            target="_blank"
            rel="noreferrer"
            className="font-mono text-xs uppercase tracking-[0.2em] text-cream/70 hover:text-cream link-underline self-start md:self-end"
          >
            → All on GitHub
          </a>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-5">
          {projects.map((p, i) => (
            <ProjectCard key={p.num} project={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
