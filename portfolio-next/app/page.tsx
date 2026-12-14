import { About } from '../components/About';
import { Contact } from '../components/Contact';
import { Credentials } from '../components/Credentials';
import { Ctf } from '../components/Ctf';
import { Experience } from '../components/Experience';
import { Footer } from '../components/Footer';
import { Header } from '../components/Header';
import { Hero } from '../components/Hero';
import { Projects } from '../components/Projects';
import { Resume } from '../components/Resume';
import { Skills } from '../components/Skills';

export default function Home() {
  return (
    <>
      <Header />
      <main id='top' className='flex-1'>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Ctf />
        <Credentials />
        <Resume />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
