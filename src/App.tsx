import { useEffect } from 'react';
import { initSmooth, ScrollTrigger } from './lib/smooth';
import Rail from './components/Rail';
import Header from './components/Header';
import Hero from './components/Hero';
import Manifesto from './components/Manifesto';
import Mosaic from './components/Mosaic';
import Sessions from './components/Sessions';
import Platform from './components/Platform';
import Regulars from './components/Regulars';
import Club from './components/Club';
import Fifty from './components/Fifty';
import Contact from './components/Contact';
import Seam from './components/Seam';

export default function App() {
  useEffect(() => {
    const stop = initSmooth();
    // Fonts change line widths; re-measure triggers once they are in.
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
    return stop;
  }, []);

  return (
    <>
      <Rail />
      <Header />
      <main className="page">
        <Hero />
        <Manifesto />
        <Mosaic />
        <Sessions />
        <Platform />
        <Seam color="#012d19" variant="boil" seed={3} />
        <Regulars />
        <Seam color="#f6f3ea" variant="boil" seed={11} />
        <Club />
        <Fifty />
        <Contact />
      </main>
    </>
  );
}
