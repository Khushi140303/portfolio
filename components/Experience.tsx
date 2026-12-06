'use client';
import { motion } from 'framer-motion';

const experiences = [
  {
    company: 'GoElite, Inc.',
    role: 'Software Engineering Intern',
    location: 'Pasadena, CA (Hybrid)',
    period: 'Jan 2026 to Present',
    bullets: [
      'Delivered 5,000+ live job listings to GoElite\'s iOS and Android apps by building a Flask REST API with full-text search.',
      'Cut first reply to new leads from 1 day to 2 minutes by shipping a production WhatsApp agent on Claude and HubSpot.',
      'Reduced dashboard build time from 20 hours to under 5 hours with a Claude agent that checks every metric before publishing.',
      'Recovered a 16% enrollment undercount and cut failed syncs by 90% by tracing duplicate records and adding retry/backoff.',
      'Translated marketing and business development needs into 20+ dashboard tabs for 25+ users by writing specs and working with global tech team members.',
    ],
  },
  {
    company: 'NYU Tandon Career Hub',
    role: 'Bootcamp Administrator',
    location: 'Brooklyn, NY',
    period: 'Sep 2025 to Present',
    bullets: [
      'Coached 30+ students on algorithms and secured 54 industry judges from 110+ alumni through 1:1 sessions and outreach.',
      'Trimmed admin work by 40% for bootcamps serving 500+ students by automating attendance and milestones in Python.',
    ],
  },
  {
    company: 'Galaxy Infocom Pvt. Ltd.',
    role: 'Full-Stack Developer',
    location: 'Jamshedpur, India',
    period: 'Dec 2025 to Jan 2026',
    bullets: [
      'Replaced manual stock lookups with a searchable Flask catalog of 4,700+ devices, cutting each search from 2 minutes to under 1 minute.',
      'Let staff update stock without a developer by adding role-based logins and an admin panel, then training 10+ staff on it.',
    ],
  },
  {
    company: 'Mitsui & Co.',
    role: 'SDE Intern',
    location: 'New Delhi, India',
    period: 'May 2025 to Aug 2025',
    bullets: [
      'Shortened shipment follow-up from 2 days to under 4 hours by replacing 10+ Excel files with a Flask app on SAP data.',
      'Generated 1,500+ trade documents a month with Python templates and SQL lookups, cutting entry errors about 80%.',
      'Gave 30+ managers across 5 business units same-day order and receivables status via REST APIs and Power BI.',
    ],
  },
  {
    company: 'NYU College of Arts and Science',
    role: 'Teaching Assistant, Causal Inference',
    location: 'New York, NY',
    period: 'Jan 2025 to May 2025',
    bullets: [
      'Taught 185 students causal inference by leading recitations, labs and concept workshops.',
      'Assessed students on A/B testing and randomized experiments by co-writing and grading exams.',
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
                <div className="font-mono text-xs uppercase tracking-[0.2em] text-cream/60 mb-2">
                  {exp.period}
                </div>
                <h3 className="font-display text-3xl md:text-4xl text-cream leading-tight">
                  {exp.role}
                </h3>
                <div className="text-ember font-mono text-sm mt-1">
                  {exp.company}
                </div>
                <div className="text-cream/60 text-xs font-mono mt-1">{exp.location}</div>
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
            <div className="font-mono text-xs uppercase tracking-[0.25em] text-cream/60 mb-3">
              Education
            </div>
            <h3 className="font-display text-3xl md:text-4xl text-cream leading-tight">
              M.S. Computer Science
            </h3>
            <div className="text-ember font-mono text-sm mt-2">NYU Tandon · 2025 to 2027 · 3.83 GPA</div>
            <p className="text-cream/60 text-base mt-3 leading-relaxed">
              Design and Analysis of Algorithms · Principles of Database Systems · Software Engineering · Information Visualization
            </p>
          </div>
          <div>
            <div className="font-mono text-xs uppercase tracking-[0.25em] text-cream/60 mb-3">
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
