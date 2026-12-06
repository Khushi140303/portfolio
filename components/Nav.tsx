'use client';
import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

const links = [
  { href: '#about', label: 'About' },
  { href: '#education', label: 'Education' },
  { href: '#experience', label: 'Experience' },
  { href: '#projects', label: 'Projects' },
  { href: '#skills', label: 'Skills' },
  { href: '#contact', label: 'Contact' },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'py-3 backdrop-blur-xl bg-ink/60 border-b border-white/5' : 'py-5'
      }`}
    >
      <div className="max-w-[1600px] mx-auto px-6 md:px-10 flex items-center justify-between">
        <a href="#top" className="font-display text-2xl md:text-3xl italic text-cream tracking-tight">
          K<span className="text-ember">.</span>A
        </a>

        <ul className="hidden md:flex items-center gap-8 font-mono text-xs uppercase tracking-[0.18em] text-cream/70">
          {links.map((l, i) => (
            <li key={l.href}>
              <a href={l.href} className="link-underline hover:text-cream transition-colors">
                <span className="text-ember mr-1">0{i + 1}</span>
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <a
            href="/Khushi_Agarwal_Resume.pdf"
            target="_blank"
            rel="noreferrer"
            className="hidden sm:inline-flex font-mono text-xs uppercase tracking-[0.18em] px-4 py-2 border border-cream/20 rounded-full hover:bg-cream/10 transition-all duration-300 items-center gap-2"
          >
            <span className="text-ember">↓</span> Resume
          </a>
          <a
            href="mailto:khushiagarwal3902@gmail.com"
            className="font-mono text-xs uppercase tracking-[0.18em] px-4 py-2 border border-cream/20 rounded-full hover:bg-cream hover:text-ink transition-all duration-300"
          >
            Let's talk
          </a>
          {/* Menu button for phones, where the links above are hidden */}
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            className="md:hidden w-10 h-10 grid place-items-center border border-cream/20 rounded-full"
          >
            <span className="relative block w-4 h-3">
              <span className={`absolute left-0 right-0 h-px bg-cream transition-all ${open ? 'top-1.5 rotate-45' : 'top-0'}`} />
              <span className={`absolute left-0 right-0 top-1.5 h-px bg-cream transition-opacity ${open ? 'opacity-0' : ''}`} />
              <span className={`absolute left-0 right-0 h-px bg-cream transition-all ${open ? 'top-1.5 -rotate-45' : 'top-3'}`} />
            </span>
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden mx-4 mt-3 rounded-2xl border border-white/10 bg-ink/95 backdrop-blur-xl p-4">
          <ul className="flex flex-col">
            {links.map((l, i) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-3 py-3 text-base text-cream/90 border-b border-white/5"
                >
                  <span className="text-ember font-mono text-sm">0{i + 1}</span>
                  {l.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href="/Khushi_Agarwal_Resume.pdf"
                target="_blank"
                rel="noreferrer"
                onClick={() => setOpen(false)}
                className="flex items-center gap-3 py-3 text-base text-cream/90"
              >
                <span className="text-ember">↓</span> Resume
              </a>
            </li>
          </ul>
        </div>
      )}
    </motion.nav>
  );
}
