'use client';
import { motion } from 'framer-motion';

export default function Education() {
  return (
    <section id="education" className="relative py-32 md:py-44 px-6 md:px-10">
      <div className="max-w-[1600px] mx-auto">
        <div className="mb-16 md:mb-20">
          <div className="font-mono text-xs uppercase tracking-[0.25em] text-ember mb-4 flex items-center gap-3">
            <span>(02)</span>
            Education
          </div>
          <h2 className="font-display text-6xl md:text-8xl text-cream leading-[0.9] tracking-tight">
            <span className="italic">Where</span> I've studied
            <span className="text-ember">.</span>
          </h2>
        </div>
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true }}
              className="grid grid-cols-1 md:grid-cols-2 gap-12"
            >
              <div>
                <div className="font-mono text-xs uppercase tracking-[0.25em] text-cream/60 mb-3">
                  Master's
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
                  Bachelor's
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
