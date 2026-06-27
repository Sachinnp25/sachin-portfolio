import { Suspense, lazy, useState } from "react";
import Loader from "./components/Loader";
import CursorGlow from "./components/CursorGlow";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Hero from "./sections/Hero";
import useLenis from "./hooks/useLenis";

// Lazy-loaded below-the-fold sections: keeps the initial bundle small,
// since the hero (with the heaviest dependency, react-three-fiber)
// is the only thing that must be ready immediately.
const About = lazy(() => import("./sections/About"));
const Skills = lazy(() => import("./sections/Skills"));
const Projects = lazy(() => import("./sections/Projects"));
const Timeline = lazy(() => import("./sections/Timeline"));
const Achievements = lazy(() => import("./sections/Achievements"));
const Contact = lazy(() => import("./sections/Contact"));

function SectionFallback() {
  return <div className="h-[400px]" aria-hidden="true" />;
}

export default function App() {
  const [loading, setLoading] = useState(true);
  useLenis();

  return (
    <>
      <Loader onComplete={() => setLoading(false)} />
      {!loading && (
        <>
          <CursorGlow />
          <Navbar />
          <main>
            <Hero />
            <Suspense fallback={<SectionFallback />}>
              <About />
            </Suspense>
            <Suspense fallback={<SectionFallback />}>
              <Skills />
            </Suspense>
            <Suspense fallback={<SectionFallback />}>
              <Projects />
            </Suspense>
            <Suspense fallback={<SectionFallback />}>
              <Timeline />
            </Suspense>
            <Suspense fallback={<SectionFallback />}>
              <Achievements />
            </Suspense>
            <Suspense fallback={<SectionFallback />}>
              <Contact />
            </Suspense>
          </main>
          <Footer />
        </>
      )}
    </>
  );
}
