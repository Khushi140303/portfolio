'use client';
import { motion } from 'framer-motion';

const socials = [
  { label: 'Email', value: 'khushiagarwal3902@gmail.com', href: 'mailto:khushiagarwal3902@gmail.com' },
  { label: 'Resume', value: 'Download PDF', href: '/Khushi_Agarwal_Resume.pdf' },
  { label: 'GitHub', value: '@Khushi140303', href: 'https://github.com/Khushi140303' },
  { label: 'LinkedIn', value: 'Connect', href: 'https://www.linkedin.com/in/khushi-agarwal-13650a224/' },
];

export default function Contact() {
  return (
    <section id="contact" className="relative py-32 md:py-44 px-6 md:px-10 overflow-hidden">
      {/* Decorative big text background */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.025]">
        <div className="font-display text-[28vw] leading-none tracking-tighter text-cream italic whitespace-nowrap">
          hello
        </div>
      </div>

      <div className="max-w-[1600px] mx-auto relative">
        <div className="font-mono text-xs uppercase tracking-[0.25em] text-ember mb-4 flex items-center gap-3">
          <span>(05)</span>
          Contact
        </div>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="font-display text-[18vw] md:text-[14vw] leading-[0.85] tracking-tighter text-cream"
        >
          Let's <span className="italic text-ember">build</span>
          <br />
          something.
        </motion.h2>

        <div className="mt-16 md:mt-24 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {socials.map((s, i) => (
            <motion.a
              key={s.label}
              href={s.href}
              target={s.href.startsWith('http') || s.href.endsWith('.pdf') ? '_blank' : undefined}
              rel="noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              viewport={{ once: true }}
              data-cursor="hover"
              className="group block p-6 border border-white/10 rounded-2xl hover:border-ember/60 transition-all lift bg-white/[0.01] hover:bg-white/[0.03]"
            >
              <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-cream/60 mb-2">
                {s.label}
              </div>
              <div className="font-display text-xl lg:text-base xl:text-xl 2xl:text-2xl text-cream group-hover:text-ember transition-colors [overflow-wrap:anywhere]">
                {s.value.includes('@') && !s.value.startsWith('@') ? (<>{s.value.split('@')[0]}<wbr />@{s.value.split('@')[1]}</>) : s.value}
              </div>
            </motion.a>
          ))}
        </div>

        {/* Foot block */}
        <div className="mt-32 pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-start md:items-end gap-6 font-mono text-xs text-cream/60 uppercase tracking-[0.2em]">
          <div>
            <div>Khushi Agarwal</div>
            <div className="mt-1 text-cream/50">© 2026 · Made with React + Three.js</div>
          </div>
          <div className="text-right">
            <div className="flex items-center gap-2 justify-end mb-1">
              <span className="w-2 h-2 rounded-full bg-moss animate-pulse" />
              <span>New York · Open to new grad roles</span>
            </div>
            <div className="text-cream/50">Starting May 2027 · EST</div>
          </div>
        </div>
      </div>
    </section>
  );
}
