import { useEffect, useRef, useState } from "react";
import Reveal from "../components/Reveal";
import { TIMELINE } from "../constants/data";

function TimelineItem({ year, title, desc, isLast }) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setInView(true);
            observer.unobserve(el);
          }
        });
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`relative ${isLast ? "" : "pb-[54px]"} transition-all duration-700`}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "translateX(0)" : "translateX(-16px)",
      }}
    >
      <div
        className="absolute -left-9 top-0.5 w-[13px] h-[13px] rounded-full bg-bg border-2 transition-all duration-500"
        style={{
          borderColor: inView ? "#6C8EF5" : "#4A5FB0",
          backgroundColor: inView ? "#6C8EF5" : "#0A0B0E",
          boxShadow: inView ? "0 0 0 4px rgba(108,142,245,0.15)" : "none",
        }}
      />
      <div className="font-mono text-blue text-[13px] mb-1.5">{year}</div>
      <div className="text-lg font-semibold mb-1.5">{title}</div>
      <div className="text-sm text-inkDim leading-[1.6]">{desc}</div>
    </div>
  );
}

export default function Timeline() {
  return (
    <section
      id="timeline"
      className="py-[130px] bg-panel border-t border-b border-lineSoft"
    >
      <div className="max-w-[1140px] mx-auto px-8">
        <Reveal className="mb-16 max-w-[640px]">
          <span className="block font-mono text-xs text-blue mb-3.5 tracking-wide">
            04 / EDUCATION
          </span>
          <h2 className="font-sora font-bold text-[clamp(28px,4vw,42px)] leading-[1.15]">
            How I got here.
          </h2>
        </Reveal>

        <div className="relative max-w-[680px] mx-auto pl-9">
          <div className="absolute left-1.5 top-1.5 bottom-1.5 w-px bg-line" />
          {TIMELINE.map((item, i) => (
            <TimelineItem
              key={item.year}
              {...item}
              isLast={i === TIMELINE.length - 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
