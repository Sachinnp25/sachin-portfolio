import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import NeuralBackground from "../components/NeuralBackground";
import MagneticButton from "../components/MagneticButton";
import { PROFILE, TYPEWRITER_PHRASES } from "../constants/data";

const titleLines = [
  { text: "Building intelligent", accent: false },
  { text: "systems, one model", accent: false },
  { text: "at a time.", accent: true },
];

function useTypewriter(phrases) {
  const [text, setText] = useState("");
  useEffect(() => {
    let phraseIndex = 0;
    let charIndex = 0;
    let deleting = false;
    let timeoutId;

    function tick() {
      const word = phrases[phraseIndex];
      if (!deleting) {
        charIndex++;
        setText(word.slice(0, charIndex));
        if (charIndex === word.length) {
          deleting = true;
          timeoutId = setTimeout(tick, 1500);
          return;
        }
      } else {
        charIndex--;
        setText(word.slice(0, charIndex));
        if (charIndex === 0) {
          deleting = false;
          phraseIndex = (phraseIndex + 1) % phrases.length;
        }
      }
      timeoutId = setTimeout(tick, deleting ? 35 : 65);
    }
    timeoutId = setTimeout(tick, 700);
    return () => clearTimeout(timeoutId);
  }, [phrases]);
  return text;
}

export default function Hero() {
  const typed = useTypewriter(TYPEWRITER_PHRASES);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center pt-[90px] overflow-hidden"
    >
      <NeuralBackground />

      <div className="relative z-[2] max-w-[1140px] mx-auto px-8 w-full">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.5 }}
          className="inline-flex items-center gap-2.5 font-mono text-[12.5px] text-inkDim mb-6"
        >
          <span
            className="w-1.5 h-1.5 rounded-full bg-amber"
            style={{ animation: "pulseDot 2s infinite" }}
          />
          OPEN TO SOFTWARE / AI / ML INTERNSHIPS
        </motion.div>

        <h1 className="font-sora font-bold text-[clamp(40px,7vw,84px)] leading-[1.02] max-w-[880px]">
          {titleLines.map((line, i) => (
            <span key={line.text} className="block overflow-hidden">
              <motion.span
                className={`inline-block ${line.accent ? "text-blue" : ""}`}
                initial={{ y: "110%", opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{
                  delay: 0.2 + i * 0.15,
                  duration: 0.85,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                {line.text}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="mt-6 text-[17px] leading-[1.7] text-inkDim max-w-[560px]"
        >
          I&apos;m {PROFILE.name} — a {PROFILE.title} at {PROFILE.university}.
          I design and ship{" "}
          <span className="font-mono text-ink">{typed}</span>
          <span className="type-cursor" />
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.6 }}
          className="flex gap-4 mt-[42px] flex-wrap"
        >
          <MagneticButton href="#projects" variant="primary">
            View my work
          </MagneticButton>
          <MagneticButton href="#contact" variant="ghost">
            Get in touch
          </MagneticButton>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.6 }}
          className="flex gap-[18px] mt-[54px]"
        >
          {[
            { Icon: FiGithub, href: PROFILE.github, label: "GitHub" },
            { Icon: FiLinkedin, href: PROFILE.linkedin, label: "LinkedIn" },
            { Icon: FiMail, href: `mailto:${PROFILE.email}`, label: "Email" },
          ].map(({ Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel={href.startsWith("http") ? "noopener" : undefined}
              aria-label={label}
              className="w-[38px] h-[38px] border border-line rounded-full flex items-center justify-center text-inkDim hover:border-blueDim hover:text-blue hover:-translate-y-[3px] transition-all"
            >
              <Icon size={16} />
            </a>
          ))}
        </motion.div>
      </div>

      <div className="absolute bottom-[38px] left-8 flex items-center gap-2.5 font-mono text-[11px] text-inkFaint z-[2]">
        <span>SCROLL</span>
        <div className="w-px h-[34px] bg-line relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-[40%] bg-blue animate-[scrollDown_1.8s_ease_infinite]" />
        </div>
      </div>

      <style>{`
        @keyframes scrollDown {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(250%); }
        }
      `}</style>
    </section>
  );
}
