import { useEffect, useRef, useState } from "react";

// Animates a number count-up from 0 to `target` once the element
// scrolls into view. Returns [ref, value] — attach ref to the element.
export default function useCounter(target, duration = 900) {
  const ref = useRef(null);
  const [value, setValue] = useState(0);
  const hasRun = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasRun.current) {
            hasRun.current = true;
            const start = performance.now();
            function tick(now) {
              const progress = Math.min(1, (now - start) / duration);
              setValue(Math.floor(progress * target));
              if (progress < 1) requestAnimationFrame(tick);
              else setValue(target);
            }
            requestAnimationFrame(tick);
            observer.unobserve(el);
          }
        });
      },
      { threshold: 0.4 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target, duration]);

  return [ref, value];
}
