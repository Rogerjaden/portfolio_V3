import { motion } from 'framer-motion';
import FilmGrain from '../components/FilmGrain';
import SideNav from '../components/SideNav';
import FloatingSnippets from '../components/FloatingSnippets';
import Disclaimers from '../components/Disclaimers';
import Hero from '../components/Hero';
import Experience from '../components/Experience';
import Education from '../components/Education';
import Projects from '../components/Projects';
import Skills from '../components/Skills';
import Blog from '../components/Blog';
import Freelance from '../components/Freelance';
import SideQuests from '../components/SideQuests';
import Certifications from '../components/Certifications';
import Contact from '../components/Contact';
import Footer from '../components/Footer';

export default function HomePage() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: [0.25, 0.1, 0, 1] }}
    >
      <FilmGrain />
      <SideNav />
      <FloatingSnippets />
      <Disclaimers />

      <main id="main-content">
        <Hero />
        <Experience />
        <Education />
        <Projects />
        <Skills />
        <Blog />
        <Freelance />
        <SideQuests />
        <Certifications />
        <Contact />
      </main>

      <Footer />
    </motion.div>
  );
}
