import Header from '@/components/header';
import Hero from '@/components/sections/hero';
import About from '@/components/sections/about';
import Education from '@/components/sections/education';
import SkillsShowcase from '@/components/sections/skills-showcase';
import Projects from '@/components/sections/projects';
import SkillsBadges from '@/components/sections/skills-badges';
import Achievements from '@/components/sections/achievements';
import Footer from '@/components/footer';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow">
        <div className="container mx-auto px-4 py-16 md:py-24 space-y-24 md:space-y-32">
          <Hero />
          <About />
          <SkillsShowcase />
          <Education />
          <Projects />
          <SkillsBadges />
          <Achievements />
        </div>
      </main>
      <Footer />
    </div>
  );
}
