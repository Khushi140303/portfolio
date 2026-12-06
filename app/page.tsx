import Nav from '@/components/Nav';
import Hero from '@/components/Hero';
import Marquee from '@/components/Marquee';
import About from '@/components/About';
import Stats from '@/components/Stats';
import Projects from '@/components/Projects';
import Skills from '@/components/Skills';
import Experience from '@/components/Experience';
import Education from '@/components/Education';
import Contact from '@/components/Contact';
import { SkillFilterProvider } from '@/lib/skillFilter';

export default function Home() {
  return (
    <SkillFilterProvider>
      <main className="relative">
        <Nav />
        <Hero />
        <Marquee />
        <About />
        <Stats />
        <Education />
        <Experience />
        <Projects />
        <Skills />
        <Contact />
      </main>
    </SkillFilterProvider>
  );
}
