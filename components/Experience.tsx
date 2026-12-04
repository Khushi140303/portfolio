'use client';
import { motion } from 'framer-motion';

const experiences = [
  {
    company: 'GoElite, Inc.',
    role: 'Software Engineering Intern',
    location: 'Pasadena, CA',
    period: 'Jan 2026 to Dec 2026',
    bullets: [
      'Delivered 5,000+ live job listings to GoElite\'s iOS and Android apps by building a Flask REST API on Cloud Run and Cloud SQL (PostgreSQL) with 13 filters and full-text search, fed by a daily pipeline that vets 2,100+ postings a week.',
      'Launched the university listing and detail pages of GoElite\'s student-facing website by building HubSpot CMS templates on 6 HubDB tables with filters, gated overlays and OAuth sign-in, with 2 engineers and the global tech team.',
      'Automated GoElite\'s B2B creator-collaboration system in HubSpot by turning the team\'s needs into specs and building workflows that refresh Instagram, YouTube, TikTok and X follower counts daily.',
      'Translated marketing and business development needs into 20+ dashboard tabs used by 25+ people by sitting with each team to write down their requirements and auditing 11 Looker Studio dashboards.',
      'Recovered a 16% enrollment undercount and cut failed sync jobs by 90% by tracing duplicate partner-university records that broke batch syncs, then shipping a schema fix with retry/backoff.',
      'Cut median first reply to new leads from about a day to 2 minutes across 142 leads by building a production WhatsApp agent on Claude and HubSpot that answers only from school data.',
    ],
  },
  {
    company: 'NYU Tandon Career Hub',
    role: 'Bootcamp Administrator',
    location: 'Brooklyn, NY',
    period: 'Sep 2025 to Present',
    bullets: [
      'Tracked attendance and project milestones for 500+ graduate students over 3 semesters by running each cohort from setup to final presentations.',
      'Trimmed admin work by 40% by building Python and Google Sheets automations and dashboards.',
      'Secured 54 industry judges from 110+ alumni contacted by running direct outreach for midpoint and final presentations.',
    ],
  },
  {
    company: 'Galaxy Infocom Pvt. Ltd.',
    role: 'Full-Stack Developer (Winter Internship)',
    location: 'Jamshedpur, India',
    period: 'Dec 2025 to Jan 2026',
    bullets: [
      'Sped up product lookup from about 2 minutes to under 1 for 25+ staff and customers across 4,700+ device models by gathering requirements on site, then building and deploying a Flask catalog web app with 4 REST APIs, role-based login, an admin panel and pytest tests.',
      'Onboarded 10+ staff to the system by training them on site after launch.',
      'Hosted the system in-house for staff and customers by deploying and configuring the Flask app on Galaxy Infocom\'s own server.',
    ],
  },
  {
    company: 'Mitsui & Co. India Pvt. Ltd.',
    role: 'Human Resources Data Intern',
    location: 'New Delhi, India',
    period: 'May 2025 to Sep 2025',
    bullets: [
      'Cut screening time by 40% for a 500+ applicant pipeline by automating resume parsing and duplicate detection in Python.',
      'Tracked 8 hiring-funnel metrics across 3 regional offices for global HR leadership by building dashboards and presenting the findings.',
    ],
  },
  {
    company: 'NYU College of Arts and Science',
    role: 'Teaching Assistant, Causal Inference',
    location: 'New York, NY',
    period: 'Jan 2025 to May 2025',
    bullets: [
      'Taught 185 students in NYU\'s Causal Inference course by leading recitations, labs and workshops.',
      'Assessed students on A/B testing and hypothesis testing by co-writing and grading exams.',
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
            <div className="text-ember font-mono text-sm mt-2">NYU Tandon · 2025 to 2027 · 3.83 GPA</div>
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
