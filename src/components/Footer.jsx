import { FiGithub, FiLinkedin, FiMail, FiArrowUp } from "react-icons/fi";
import { PROFILE } from "../constants/data";

export default function Footer() {
  function scrollTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <footer className="py-12 border-t border-lineSoft">
      <div className="max-w-[1140px] mx-auto px-8 flex items-center justify-between flex-wrap gap-4.5">
        <div className="font-mono text-[13px] text-inkFaint">
          © 2026 {PROFILE.name}. Built with care.
        </div>
        <div className="flex items-center gap-5.5">
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener"
            className="text-[13px] text-inkFaint hover:text-ink transition-colors flex items-center gap-1.5"
          >
            <FiGithub size={14} /> GitHub
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener"
            className="text-[13px] text-inkFaint hover:text-ink transition-colors flex items-center gap-1.5"
          >
            <FiLinkedin size={14} /> LinkedIn
          </a>
          <a
            href={`mailto:${PROFILE.email}`}
            className="text-[13px] text-inkFaint hover:text-ink transition-colors flex items-center gap-1.5"
          >
            <FiMail size={14} /> Email
          </a>
          <button
            onClick={scrollTop}
            aria-label="Back to top"
            className="w-9 h-9 border border-line rounded-full flex items-center justify-center text-inkDim hover:border-blueDim hover:-translate-y-0.5 transition-all"
          >
            <FiArrowUp size={14} />
          </button>
        </div>
      </div>
    </footer>
  );
}
