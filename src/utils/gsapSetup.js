import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

let registered = false;

// Registers the ScrollTrigger plugin exactly once across the app,
// since calling gsap.registerPlugin repeatedly in StrictMode/dev
// mode is harmless but unnecessary.
export function ensureGsapPlugins() {
  if (!registered) {
    gsap.registerPlugin(ScrollTrigger);
    registered = true;
  }
}

export { gsap, ScrollTrigger };
