import { useCinema } from './hooks/useCinema';
import { useParallax } from './hooks/useParallax';
import { useReveal } from './hooks/useReveal';
import { useScrollProgress } from './hooks/useScrollProgress';
import { useSmoothScroll } from './hooks/useSmoothScroll';
import { SceneCounter } from './components/cinema/SceneCounter';
import { Nav } from './components/nav/Nav';
import { Backdrop } from './components/ui/Backdrop';
import { Cursor } from './components/ui/Cursor';
import { ProgressBar } from './components/ui/ProgressBar';
import { SkipLink } from './components/ui/SkipLink';
import { About } from './sections/About';
import { Contact } from './sections/Contact';
import { Credentials } from './sections/Credentials';
import { Experience } from './sections/Experience';
import { Footer } from './sections/Footer';
import { Hero } from './sections/Hero';
import { Projects } from './sections/Projects';
import { Services } from './sections/Services';
import { Skills } from './sections/Skills';

export default function App() {
  useSmoothScroll();
  useCinema();
  useScrollProgress();
  useParallax();
  useReveal();
  return (
    <>
      <SkipLink />
      <ProgressBar />
      <Backdrop />
      <Cursor />
      <Nav />
      <main id="main">
        <Hero />
        <Services />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Credentials />
        <Contact />
      </main>
      <SceneCounter />
      <Footer />
    </>
  );
}
