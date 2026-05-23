'use client';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

export default function About() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [60, -60]);

  return (
    <section id="about" ref={ref} className="relative py-32 md:py-44 px-6 md:px-10 overflow-hidden">
      <div className="max-w-[1600px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
          {/* Left rail */}
          <div className="lg:col-span-3">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true, margin: '-100px' }}
              className="sticky top-32"
            >
              <div className="font-mono text-xs uppercase tracking-[0.25em] text-ember mb-4 flex items-center gap-3">
                <span>(01)</span>
                About
              </div>
              <h2 className="font-display text-5xl md:text-6xl text-cream leading-[0.95]">
                The <span className="italic">in-between</span>.
              </h2>
            </motion.div>
          </div>

          {/* Right content */}
          <div className="lg:col-span-9 lg:col-start-5 space-y-10">
            <motion.div
              style={{ y }}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 1 }}
              viewport={{ once: true, margin: '-100px' }}
            >
              <p className="font-display text-3xl md:text-5xl lg:text-6xl leading-[1.1] text-cream tracking-tight">
                I live between <span className="italic text-ember">three disciplines</span>: software
                engineering, machine learning, and quantitative finance. I'm
                happiest when a project asks me to draw from all of them at once.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 pt-10 border-t border-white/5">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                viewport={{ once: true }}
              >
                <div className="font-mono text-xs uppercase tracking-[0.2em] text-cream/40 mb-3">
                  Currently
                </div>
                <p className="text-cream/80 text-base md:text-lg leading-relaxed">
                  Pursuing a Master's in Computer Science at <span className="text-cream">NYU Tandon</span>{' '}
                  (graduating May 2027). Engineering full-stack HubSpot CMS work at GoElite and
                  administering data science & LeetCode bootcamps at NYU Tandon Career Hub.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
              >
                <div className="font-mono text-xs uppercase tracking-[0.2em] text-cream/40 mb-3">
                  Researching
                </div>
                <p className="text-cream/80 text-base md:text-lg leading-relaxed">
                  Quantitative strategies for commodity price prediction. Binary classifiers
                  (SVM, KNN, neural nets, ARIMAX) for WTI crude oil direction, and
                  momentum-based strategies (TSMOM, MAC) for investment design.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                viewport={{ once: true }}
              >
                <div className="font-mono text-xs uppercase tracking-[0.2em] text-cream/40 mb-3">
                  Previously
                </div>
                <p className="text-cream/80 text-base md:text-lg leading-relaxed">
                  Built distributed ETL pipelines in Scala/Spark on GCP, deployed full-stack
                  scheduling platforms on AWS, and shipped emotion-detection CNNs for audio.
                  Presidential Honors Scholar at NYU with research on ML-based box office prediction.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                viewport={{ once: true }}
              >
                <div className="font-mono text-xs uppercase tracking-[0.2em] text-cream/40 mb-3">
                  Off-screen
                </div>
                <p className="text-cream/80 text-base md:text-lg leading-relaxed">
                  When I'm not in a terminal: charting markets, mentoring friends through
                  their job searches, and occasionally arguing with myself about whether
                  finance is just applied probability theory in disguise.
                </p>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
