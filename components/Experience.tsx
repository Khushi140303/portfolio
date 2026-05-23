'use client';
import { motion } from 'framer-motion';

const experiences = [
  {
    company: 'GoElite, Inc',
    role: 'Software Engineering Intern',
    location: 'Remote, moving to Pasadena, CA for the summer (May to Aug 2026)',
    period: 'Jan 2026 to Present',
    bullets: [
      'Develop custom modules and dynamic components in HubSpot CMS using JavaScript, HTML/CSS, and backend logic for reusable, scalable page architecture.',
      'Build content pipelines and modular tooling to support structured content workflows and improve maintainability across production deployments.',
      'Lead university detail page template work integrating six HubDB tables with client-side filtering, sticky subnav, and accordion program cards.',
    ],
  },
  {
    company: 'NYU Tandon Career Hub',
    role: 'Bootcamp Administrator',
    location: 'Brooklyn, NY',
    period: 'Sep 2025 to Present',
    bullets: [
      'Built Python automation scripts and Google Sheets dashboards to manage attendance and performance analytics for 100+ graduate students across two technical bootcamps.',
      'Designed standardized feedback workflows between mentors and judges, improving review turnaround and operational efficiency.',
    ],
  },
  {
    company: 'Galaxy Infocom Pvt Ltd',
    role: 'Full Stack Developer',
    location: 'Jamshedpur, India',
    period: 'Dec 2025 to Feb 2026',
    bullets: [
      'Designed and developed a full-stack inventory and product catalog system using Flask for device comparison across models, pricing, and technical features.',
      'Implemented backend APIs and structured database models for inventory tracking and catalog management.',
    ],
  },
  {
    company: 'Mitsui & Co. India Pvt. Ltd',
    role: 'Human Resources Data Intern',
    location: 'New Delhi, India',
    period: 'May 2025 to Jul 2025',
    bullets: [
      'Built Python automation for resume parsing and duplicate detection using pandas and regex across structured recruitment datasets.',
      'Developed hiring analytics dashboards tracking candidate pipeline metrics and reporting KPIs.',
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="relative py-32 md:py-44 px-6 md:px-10">
      <div className="max-w-[1600px] mx-auto">
        <div className="mb-16 md:mb-24">
          <div className="font-mono text-xs uppercase tracking-[0.25em] text-ember mb-4 flex items-center gap-3">
            <span>(04)</span>
            Experience
          </div>
          <h2 className="font-display text-6xl md:text-8xl text-cream leading-[0.9] tracking-tight">
            <span className="italic">Where</span> I've worked
            <span className="text-ember">.</span>
          </h2>
        </div>

        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-3 md:left-1/2 top-0 bottom-0 w-px bg-white/10 md:-translate-x-px" />

          {experiences.map((exp, i) => (
            <motion.div
              key={exp.company}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: i * 0.1 }}
              viewport={{ once: true, margin: '-100px' }}
              className={`relative pl-12 md:pl-0 mb-16 md:grid md:grid-cols-2 md:gap-12 ${
                i % 2 === 0 ? '' : 'md:[&>div:first-child]:order-2'
              }`}
            >
              {/* Dot */}
              <div className="absolute left-3 md:left-1/2 top-2 w-3 h-3 -translate-x-1/2 rounded-full bg-ember ring-8 ring-ink" />

              <div className={i % 2 === 0 ? 'md:text-right md:pr-12' : 'md:pl-12'}>
                <div className="font-mono text-xs uppercase tracking-[0.2em] text-cream/40 mb-2">
                  {exp.period}
                </div>
                <h3 className="font-display text-3xl md:text-4xl text-cream leading-tight">
                  {exp.role}
                </h3>
                <div className="text-ember font-mono text-sm mt-1">
                  {exp.company}
                </div>
                <div className="text-cream/40 text-xs font-mono mt-1">{exp.location}</div>
              </div>

              <div className={i % 2 === 0 ? 'md:pl-12 mt-4 md:mt-0' : 'md:pr-12 md:text-right mt-4 md:mt-0'}>
                <ul className="space-y-2 text-cream/70 text-base leading-relaxed">
                  {exp.bullets.map((b, j) => (
                    <li key={j} className="relative pl-4">
                      <span className="absolute left-0 top-2.5 w-1 h-1 rounded-full bg-ember/60" />
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Education block */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="mt-24 pt-16 border-t border-white/5 grid grid-cols-1 md:grid-cols-2 gap-12"
        >
          <div>
            <div className="font-mono text-xs uppercase tracking-[0.25em] text-cream/40 mb-3">
              Education
            </div>
            <h3 className="font-display text-3xl md:text-4xl text-cream leading-tight">
              M.S. Computer Science
            </h3>
            <div className="text-ember font-mono text-sm mt-2">NYU Tandon · 2025 to 2027</div>
            <p className="text-cream/60 text-base mt-3 leading-relaxed">
              Design and Analysis of Algorithms · Principles of Database Systems · Software Engineering · Information Visualization
            </p>
          </div>
          <div>
            <div className="font-mono text-xs uppercase tracking-[0.25em] text-cream/40 mb-3">
              Education
            </div>
            <h3 className="font-display text-3xl md:text-4xl text-cream leading-tight">
              B.A. Computer Science & Data Science
            </h3>
            <div className="text-ember font-mono text-sm mt-2">
              NYU CAS · 2021 to 2025 · 3.62 GPA
            </div>
            <p className="text-cream/60 text-base mt-3 leading-relaxed">
              Dean's List (2021-22, 2023-24) · Presidential Honors Scholar with ML/NLP research on box office prediction
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
