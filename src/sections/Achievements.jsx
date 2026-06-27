import { FiCpu, FiSmartphone, FiLayers, FiStar } from "react-icons/fi";
import Reveal from "../components/Reveal";
import useCounter from "../hooks/useCounter";
import { ACHIEVEMENTS } from "../constants/data";

const ICONS = {
  brain: FiCpu,
  device: FiSmartphone,
  layers: FiLayers,
  star: FiStar,
};

function AchievementCard({ count, label, suffix = "", icon, delay }) {
  const [ref, value] = useCounter(count);
  const Icon = ICONS[icon];

  return (
    <Reveal delay={delay}>
      <div
        ref={ref}
        className="bg-panel border border-lineSoft rounded-card p-[30px_22px] text-center hover:-translate-y-1 hover:border-line transition-all"
      >
        <Icon className="w-9 h-9 mx-auto mb-4 text-amber" />
        <div className="font-sora text-[34px] font-bold">
          {value}
          {suffix}
        </div>
        <div className="text-xs text-inkFaint mt-2 leading-[1.4]">
          {label}
        </div>
      </div>
    </Reveal>
  );
}

export default function Achievements() {
  return (
    <section id="achievements" className="py-[130px]">
      <div className="max-w-[1140px] mx-auto px-8">
        <Reveal className="mb-16 max-w-[640px]">
          <span className="block font-mono text-xs text-blue mb-3.5 tracking-wide">
            05 / FOCUS
          </span>
          <h2 className="font-sora font-bold text-[clamp(28px,4vw,42px)] leading-[1.15]">
            What I&apos;ve been building on.
          </h2>
        </Reveal>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          {ACHIEVEMENTS.map((item, i) => (
            <AchievementCard key={item.label} {...item} delay={i * 0.08} />
          ))}
        </div>
      </div>
    </section>
  );
}
