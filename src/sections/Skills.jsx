import { useEffect, useRef, useState } from "react";
import Reveal from "../components/Reveal";
import { SKILLS } from "../constants/data";
import { gsap, ensureGsapPlugins } from "../utils/gsapSetup";

function SkillItem({ name, level, delay }) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setTimeout(() => setInView(true), delay);
            observer.unobserve(el);
          }
        });
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [delay]);

  return (
    <li
      ref={ref}
      className="flex items-center justify-between text-[14.5px] transition-all duration-500"
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "translateX(0)" : "translateX(-10px)",
      }}
    >
      <span>{name}</span>
      <div className="flex-1 max-w-[90px] h-0.5 bg-lineSoft ml-3.5 rounded-full overflow-hidden">
        <div
          className="h-full bg-blue rounded-full transition-[width] duration-1000"
          style={{ width: inView ? `${level}%` : "0%" }}
        />
      </div>
    </li>
  );
}

const GROUPS = [
  { title: "LANGUAGES", items: SKILLS.languages },
  { title: "FRONTEND & BACKEND", items: SKILLS.web },
  { title: "AI / ML & DATA", items: SKILLS.aiml },
];

export default function Skills() {
  const gridRef = useRef(null);

  // GSAP ScrollTrigger drives a subtle parallax rise on the whole
  // skills grid as it scrolls through the viewport.
  useEffect(() => {
    ensureGsapPlugins();
    const el = gridRef.current;
    if (!el) return;

    const tween = gsap.fromTo(
      el,
      { y: 36 },
      {
        y: -16,
        ease: "none",
        scrollTrigger: {
          trigger: el,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      }
    );

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, []);

  return (
    <section
      id="skills"
      className="py-[130px] bg-panel border-t border-b border-lineSoft"
    >
      <div className="max-w-[1140px] mx-auto px-8">
        <Reveal className="mb-16 max-w-[640px]">
          <span className="block font-mono text-xs text-blue mb-3.5 tracking-wide">
            02 / SKILLS
          </span>
          <h2 className="font-sora font-bold text-[clamp(28px,4vw,42px)] leading-[1.15]">
            The stack I reach for.
          </h2>
        </Reveal>

        <div ref={gridRef} className="grid md:grid-cols-3 gap-px bg-lineSoft border border-lineSoft rounded-card overflow-hidden">
          {GROUPS.map((group) => (
            <div key={group.title} className="bg-bg p-[30px_28px]">
              <h4 className="font-mono text-[13px] text-inkFaint mb-[18px] tracking-wide">
                {group.title}
              </h4>
              <ul className="flex flex-col gap-[13px]">
                {group.items.map((item, i) => (
                  <SkillItem key={item.name} {...item} delay={i * 80} />
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
