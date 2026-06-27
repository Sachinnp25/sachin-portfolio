import Reveal from "../components/Reveal";
import useCounter from "../hooks/useCounter";
import { PROFILE, ABOUT_STATS } from "../constants/data";

function StatBox({ count, label }) {
  const [ref, value] = useCounter(count);
  return (
    <div
      ref={ref}
      className="flex-1 bg-panel border border-lineSoft rounded-card p-[22px_18px] text-left"
    >
      <div className="font-sora text-[30px] font-bold text-blue">
        {value}
      </div>
      <div className="text-xs text-inkFaint mt-1">{label}</div>
    </div>
  );
}

const infoCards = [
  { label: "UNIVERSITY", value: PROFILE.university },
  { label: "PROGRAM", value: "BCA — AI & Machine Learning" },
  { label: "LOCATION", value: PROFILE.location },
  { label: "CURRENTLY", value: "Open to internships" },
];

export default function About() {
  return (
    <section id="about" className="py-[130px] border-t border-lineSoft">
      <div className="max-w-[1140px] mx-auto px-8">
        <Reveal className="mb-16 max-w-[640px]">
          <span className="block font-mono text-xs text-blue mb-3.5 tracking-wide">
            01 / ABOUT
          </span>
          <h2 className="font-sora font-bold text-[clamp(28px,4vw,42px)] leading-[1.15]">
            Curious by default,
            <br />
            <span className="text-inkFaint">deliberate by practice.</span>
          </h2>
        </Reveal>

        <div className="grid md:grid-cols-[1.1fr_0.9fr] gap-16 items-start">
          <Reveal>
            <p className="text-base leading-[1.85] text-inkDim mb-[18px]">
              I&apos;m a <strong className="text-ink font-medium">BCA (Artificial Intelligence &amp; Machine Learning)</strong>{" "}
              student at <strong className="text-ink font-medium">{PROFILE.university}</strong>, set to
              graduate in {PROFILE.graduation}. My interest sits at the
              intersection of AI, machine learning, software development, and
              data science.
            </p>
            <p className="text-base leading-[1.85] text-inkDim mb-[18px]">
              I like building things that actually work — intelligent
              applications, modern web experiences, and small tools that
              solve real problems. Most of what I know, I&apos;ve learned by
              building: a chat app here, a prediction model there, an Android
              experiment in between.
            </p>
            <p className="text-base leading-[1.85] text-inkDim mb-[18px]">
              Right now I&apos;m looking for{" "}
              <strong className="text-ink font-medium">
                Software Engineering, AI, Machine Learning, and Data Science
                internships
              </strong>{" "}
              — somewhere I can keep learning fast and contribute from day
              one.
            </p>
            <div className="flex gap-3.5 mt-1.5 flex-wrap">
              {ABOUT_STATS.map((stat) => (
                <StatBox key={stat.label} {...stat} />
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.1} className="flex flex-col gap-3.5">
            {infoCards.map((card) => (
              <div
                key={card.label}
                className="bg-panel border border-lineSoft rounded-card px-[22px] py-5 hover:border-line hover:-translate-y-[3px] transition-all"
              >
                <div className="font-mono text-[11px] text-inkFaint mb-1.5">
                  {card.label}
                </div>
                <div className="text-[15.5px] font-medium">{card.value}</div>
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
