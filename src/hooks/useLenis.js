import { useEffect } from "react";
import Lenis from "lenis";

// Initializes Lenis smooth scrolling for the whole page.
// Mount once at the App level.
export default function useLenis() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    const rafId = requestAnimationFrame(raf);

    // Respect reduced-motion preference: destroy smooth scroll, fall back to native.
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      lenis.destroy();
      cancelAnimationFrame(rafId);
    }

    return () => {
      lenis.destroy();
      cancelAnimationFrame(rafId);
    };
  }, []);
}
