'use client';
import { motion, AnimatePresence } from 'framer-motion';
import { useRef, useState } from 'react';
import { projects, projectGroups, type Project } from '@/lib/projects';
import { useSkillFilter, projectMatchesSkill } from '@/lib/skillFilter';

const accentMap = {
  ember: { color: '#ff2bd6', text: 'text-ember', border: 'hover:border-ember/60', bg: 'bg-ember/5' },
  sky: { color: '#22d3ff', text: 'text-sky', border: 'hover:border-sky/60', bg: 'bg-sky/5' },
  moss: { color: '#7b8cff', text: 'text-moss', border: 'hover:border-moss/60', bg: 'bg-moss/5' },
  violet: { color: '#b46bff', text: 'text-violet', border: 'hover:border-violet/60', bg: 'bg-violet/5' },
};

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState('translate(0px, 0px)');
  const accent = accentMap[project.accent];
  const { activeSkill } = useSkillFilter();

  const isFiltered = activeSkill !== null;
  const isMatch = isFiltered && projectMatchesSkill(project.stack, activeSkill);
  const isDimmed = isFiltered && !isMatch;

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    setTransform(`translate(${x * 0.04}px, ${y * 0.04}px)`);
    ref.current.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    ref.current.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  const reset = () => setTransform('translate(0px, 0px)');


  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      animate={{
        opacity: isDimmed ? 0.25 : 1,
        scale: isMatch ? 1.015 : 1,
      }}
      transition={{ duration: 0.7, delay: (index % 4) * 0.06, ease: [0.22, 1, 0.36, 1] }}
      viewport={{ once: true, margin: '-80px' }}
      onMouseMove={handleMouseMove}
      onMouseLeave={reset}
      data-cursor="hover"
      className={`relative group border rounded-2xl p-6 md:p-8 pb-20 md:pb-24 bg-gradient-to-br from-white/[0.02] to-transparent transition-all duration-500 overflow-hidden ${
        isMatch ? 'border-current' : isDimmed ? 'border-white/5' : `border-white/10 ${accent.border}`
      }`}
      style={{
        minHeight: 340,
        boxShadow: isMatch ? `0 0 0 1px ${accent.color}, 0 0 60px -10px ${accent.color}80` : undefined,
        borderColor: isMatch ? accent.color : undefined,
      }}
    >
      {/* Ink drop spreading from the cursor */}
      <span className="ink-spread" style={{ background: accent.color }} />

      {/* Persistent match glow when filtered */}
      {isMatch && (
        <div
          className="absolute -top-20 -right-20 w-60 h-60 rounded-full blur-3xl pointer-events-none"
          style={{ background: accent.color, opacity: 0.25 }}
        />
      )}

      {/* Hover glow (only when not filtered) */}
      {!isFiltered && (
        <div
          className="absolute -top-20 -right-20 w-60 h-60 rounded-full opacity-0 group-hover:opacity-30 blur-3xl transition-opacity duration-700 pointer-events-none"
          style={{ background: accent.color }}
        />
      )}

      {/* Number + category */}
      <div className="flex items-start justify-between mb-6 relative" style={{ transform }}>
        <div className={`font-mono text-xs uppercase tracking-[0.25em] ${accent.text}`}>
          [{project.num}]
        </div>
        <div className="font-mono text-xs text-cream/60">{project.year}</div>
      </div>

      {/* Title */}
      <div style={{ transform }}>
        <h3 className="font-display text-3xl md:text-4xl text-cream leading-[1.05] mb-2">
          {project.title}
        </h3>
        <p className={`font-display text-lg md:text-xl ${accent.text} mb-5`}>{project.tagline}</p>
      </div>

      {/* Description */}
      <p className="text-cream/70 text-base leading-relaxed mb-6 max-w-prose">
        {project.description}
      </p>

      {/* Stack pills */}
      <div className="flex flex-wrap gap-2 mb-6">
        {project.stack.map((s) => {
          const pillMatches = isFiltered && projectMatchesSkill([s], activeSkill);
          return (
            <span
              key={s}
              className="font-mono text-[10px] uppercase tracking-wider px-2.5 py-1 border rounded-full transition-all duration-300"
              style={{
                borderColor: pillMatches ? accent.color : 'rgba(255,255,255,0.1)',
                color: pillMatches ? accent.color : 'rgba(238, 240, 255,0.6)',
                background: pillMatches ? `${accent.color}15` : 'transparent',
              }}
            >
              {s}
            </span>
          );
        })}
      </div>

      {/* How it works */}
      {project.how && (
        <details className="group/how mb-2">
          <summary className={`list-none cursor-pointer font-mono text-[11px] uppercase tracking-[0.2em] ${accent.text} inline-flex items-center gap-2`}>
            <span className="transition-transform group-open/how:rotate-90">▸</span> How it works
          </summary>
          <ul className="mt-4 space-y-2 text-cream/75 text-sm leading-relaxed max-w-prose">
            {project.how.map((h) => (
              <li key={h} className="flex gap-3">
                <span className={accent.text} aria-hidden="true">›</span>
                <span>{h}</span>
              </li>
            ))}
          </ul>
        </details>
      )}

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
          <span className="text-cream/60">Private. Ask me about it</span>
        )}
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const { activeSkill, setActiveSkill } = useSkillFilter();
  const matchCount = activeSkill
    ? projects.filter((p) => projectMatchesSkill(p.stack, activeSkill)).length
    : 0;

  return (
    <section id="work" className="relative py-32 md:py-44 px-6 md:px-10 grid-bg">
      <div className="max-w-[1600px] mx-auto">
        {/* Section header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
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

        {/* Filter banner */}
        <AnimatePresence>
          {activeSkill && (
            <motion.div
              initial={{ opacity: 0, y: -10, height: 0 }}
              animate={{ opacity: 1, y: 0, height: 'auto' }}
              exit={{ opacity: 0, y: -10, height: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="mb-10 overflow-hidden"
            >
              <div className="flex items-center justify-between gap-4 p-5 border border-ember/30 rounded-2xl bg-ember/[0.04]">
                <div className="flex items-baseline gap-4 flex-wrap">
                  <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-ember">
                    Filtering by skill
                  </span>
                  <span className="font-display text-2xl md:text-3xl text-cream italic">
                    {activeSkill}
                  </span>
                  <span className="font-mono text-xs text-cream/50">
                    {matchCount} {matchCount === 1 ? 'project' : 'projects'}
                  </span>
                </div>
                <button
                  onClick={() => setActiveSkill(null)}
                  data-cursor="hover"
                  className="font-mono text-xs uppercase tracking-[0.18em] text-cream/70 hover:text-cream px-3 py-2 border border-white/15 rounded-full hover:border-cream/40 transition-all flex items-center gap-2 shrink-0"
                >
                  Clear <span className="text-base leading-none">×</span>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Grouped grids: one row of same-size cards per group */}
        <div>
          {projectGroups.map((group) => {
            const items = projects.filter((p) => p.category === group);
            return (
              <div key={group} className="mb-20 last:mb-0">
                <div className="flex items-center gap-4 mb-6">
                  <h3 className="font-mono text-xs md:text-sm uppercase tracking-[0.25em] text-cream/80">{group}</h3>
                  <span className="h-px flex-1 bg-white/10" />
                  <span className="font-mono text-xs text-cream/50">{items.length} projects</span>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                  {items.map((p, i) => (
                    <ProjectCard key={p.num} project={p} index={i} />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
