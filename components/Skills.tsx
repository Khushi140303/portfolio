'use client';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { useSkillFilter, projectMatchesSkill } from '@/lib/skillFilter';
import { projects } from '@/lib/projects';

// How many projects use a skill; skills with none are shown but not clickable
const projectCount = (skill: string) => projects.filter((p) => projectMatchesSkill(p.stack, skill)).length;

type Category = 'Languages' | 'ML & AI' | 'Big Data' | 'Cloud & Tools' | 'Data Science';

const skills: Record<Category, { name: string; level: number }[]> = {
  Languages: [
    { name: 'Python', level: 95 },
    { name: 'JavaScript / TypeScript', level: 90 },
    { name: 'SQL', level: 88 },
    { name: 'Java', level: 82 },
    { name: 'Scala', level: 78 },
    { name: 'C', level: 70 },
    { name: 'HTML / CSS', level: 92 },
  ],
  'ML & AI': [
    { name: 'scikit-learn', level: 92 },
    { name: 'TensorFlow / Keras', level: 86 },
    { name: 'PyTorch', level: 80 },
    { name: 'spaCy', level: 78 },
    { name: 'NLTK', level: 78 },
    { name: 'ARIMAX / Time Series', level: 82 },
  ],
  'Big Data': [
    { name: 'Apache Spark', level: 88 },
    { name: 'Hadoop / HDFS', level: 82 },
    { name: 'Hive', level: 76 },
    { name: 'Kafka', level: 72 },
    { name: 'HBase', level: 70 },
    { name: 'Presto', level: 70 },
    { name: 'CUDA', level: 65 },
  ],
  'Cloud & Tools': [
    { name: 'Google Cloud Platform', level: 85 },
    { name: 'AWS (Lambda, ECS Fargate)', level: 78 },
    { name: 'BigQuery', level: 88 },
    { name: 'Docker', level: 82 },
    { name: 'Git / GitHub', level: 95 },
    { name: 'Flask', level: 90 },
    { name: 'REST APIs', level: 88 },
    { name: 'HubSpot CMS / HubL', level: 85 },
  ],
  'Data Science': [
    { name: 'Pandas', level: 95 },
    { name: 'NumPy', level: 90 },
    { name: 'Seaborn', level: 85 },
    { name: 'Matplotlib', level: 88 },
    { name: 'Jupyter', level: 95 },
    { name: 'Power BI', level: 75 },
  ],
};

const categories = Object.keys(skills) as Category[];

export default function Skills() {
  const [active, setActive] = useState<Category>('Languages');
  const { activeSkill, setActiveSkill } = useSkillFilter();

  const handleSkillClick = (skillName: string) => {
    setActiveSkill(skillName);
    // Smooth scroll to projects after a tiny delay so the highlight is visible
    setTimeout(() => {
      const el = document.getElementById('projects');
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
  };

  return (
    <section id="skills" className="relative py-32 md:py-44 px-6 md:px-10 grid-bg">
      <div className="max-w-[1600px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4">
            <div className="font-mono text-xs uppercase tracking-[0.25em] text-ember mb-4 flex items-center gap-3">
              <span>(05)</span>
              Toolkit
            </div>
            <h2 className="font-display text-5xl md:text-7xl text-cream leading-[0.95] tracking-tight mb-8">
              The <span className="italic">stack</span>
              <span className="text-ember">.</span>
            </h2>
            <p className="text-cream/60 text-base md:text-lg leading-relaxed max-w-sm">
              A working catalog of what I reach for daily and what I've shipped to production.
              Click any skill to see the projects that use it.
            </p>

            {/* Category tabs */}
            <div className="mt-10 space-y-1">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onMouseEnter={() => setActive(cat)}
                  onClick={() => setActive(cat)}
                  data-cursor="hover"
                  className={`w-full text-left py-3 px-4 -mx-4 rounded-lg transition-all duration-300 flex items-center justify-between group ${
                    active === cat ? 'bg-cream/5' : 'hover:bg-white/[0.02]'
                  }`}
                >
                  <span
                    className={`font-display text-2xl md:text-3xl transition-colors ${
                      active === cat ? 'text-cream italic' : 'text-cream/60'
                    }`}
                  >
                    {cat}
                  </span>
                  <motion.span
                    animate={{ x: active === cat ? 0 : -8, opacity: active === cat ? 1 : 0 }}
                    className="text-ember font-mono text-sm"
                  >
                    →
                  </motion.span>
                </button>
              ))}
            </div>
          </div>

          {/* Skill bars */}
          <div className="lg:col-span-7 lg:col-start-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
                className="space-y-5"
              >
                {skills[active].map((s, i) => {
                  const count = projectCount(s.name);
                  return (
                  <motion.button
                    key={s.name}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    onClick={count > 0 ? () => handleSkillClick(s.name) : undefined}
                    disabled={count === 0}
                    data-cursor={count > 0 ? 'hover' : undefined}
                    className={`group w-full text-left transition-all duration-300 disabled:cursor-default ${
                      activeSkill === s.name ? 'opacity-100' : 'opacity-100 hover:opacity-100'
                    }`}
                  >
                    <div className="flex justify-between items-baseline mb-2">
                      <span className={`font-display text-2xl md:text-3xl transition-colors ${
                        activeSkill === s.name ? 'text-ember' : count > 0 ? 'text-cream group-hover:text-ember' : 'text-cream'
                      }`}>
                        {s.name}
                      </span>
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-cream/50 opacity-0 group-hover:opacity-100 transition-opacity">
                          {count > 0 ? `See ${count} ${count === 1 ? 'project' : 'projects'} →` : ''}
                        </span>
                        <span className="font-mono text-xs text-cream/60">{s.level}</span>
                      </div>
                    </div>
                    <div className="h-px bg-white/10 relative overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${s.level}%` }}
                        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                        className="absolute top-0 left-0 h-[2px] bg-ember -mt-[0.5px]"
                      />
                    </div>
                  </motion.button>
                  );
                })}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
