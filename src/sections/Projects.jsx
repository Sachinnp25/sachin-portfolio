import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { FiGithub, FiExternalLink, FiInfo } from "react-icons/fi";
import Reveal from "../components/Reveal";
import ProjectModal from "../components/ProjectModal";
import { PROJECTS } from "../constants/data";

function ProjectCard({ project, onOpenCaseStudy, index }) {
  const ref = useRef(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  function handleMouseMove(e) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: py * -6, y: px * 6 });
  }

  function handleMouseLeave() {
    setTilt({ x: 0, y: 0 });
  }

  return (
    <Reveal delay={index * 0.08}>
      <motion.div
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        animate={{ rotateX: tilt.x, rotateY: tilt.y, y: tilt.x !== 0 || tilt.y !== 0 ? -6 : 0 }}
        transition={{ type: "spring", stiffness: 200, damping: 20 }}
        style={{ transformStyle: "preserve-3d", perspective: 800 }}
        className="bg-panel border border-lineSoft rounded-[18px] overflow-hidden flex flex-col hover:border-blueDim transition-colors"
      >
        <div className="h-[170px] relative flex items-center justify-center bg-gradient-to-br from-panel2 to-bg border-b border-lineSoft overflow-hidden">
          <div
            className="absolute inset-0 opacity-50"
            style={{
              backgroundImage:
                "linear-gradient(#1D1F26 1px, transparent 1px), linear-gradient(90deg, #1D1F26 1px, transparent 1px)",
              backgroundSize: "22px 22px",
            }}
          />
          <svg
            width="54"
            height="54"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#6C8EF5"
            strokeWidth="1.6"
            className="relative z-[1] opacity-90"
          >
            <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
          </svg>
        </div>

        <div className="p-[24px_26px_26px] flex flex-col flex-1">
          <h3 className="text-lg font-semibold mb-2.5">{project.title}</h3>
          <p className="text-sm leading-[1.65] text-inkDim mb-[18px] flex-1">
            {project.description}
          </p>
          <div className="flex gap-1.5 flex-wrap mb-5">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="text-[11px] font-mono text-inkFaint border border-lineSoft px-2.5 py-1 rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>
          <div className="flex gap-2.5">
            <button
              onClick={() => onOpenCaseStudy(project)}
              className="flex-1 border border-line text-inkDim hover:border-blueDim hover:text-ink px-2.5 py-2.5 rounded-[10px] text-xs flex items-center justify-center gap-1.5 transition-colors"
            >
              <FiInfo size={14} /> Case study
            </button>
            <a
              href={project.github}
              target="_blank"
              rel="noopener"
              className="flex-1 border border-line text-inkDim hover:border-blueDim hover:text-ink px-2.5 py-2.5 rounded-[10px] text-xs flex items-center justify-center gap-1.5 transition-colors"
            >
              <FiGithub size={14} /> Code
            </a>
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener"
                className="flex-1 border border-line text-inkDim hover:border-blueDim hover:text-ink px-2.5 py-2.5 rounded-[10px] text-xs flex items-center justify-center gap-1.5 transition-colors"
              >
                <FiExternalLink size={14} /> Demo
              </a>
            )}
          </div>
        </div>
      </motion.div>
    </Reveal>
  );
}

export default function Projects() {
  const [activeProject, setActiveProject] = useState(null);

  return (
    <section id="projects" className="py-[130px]">
      <div className="max-w-[1140px] mx-auto px-8">
        <Reveal className="mb-16 max-w-[640px]">
          <span className="block font-mono text-xs text-blue mb-3.5 tracking-wide">
            03 / PROJECTS
          </span>
          <h2 className="font-sora font-bold text-[clamp(28px,4vw,42px)] leading-[1.15]">
            Things I&apos;ve built
            <br />
            <span className="text-inkFaint">to learn by doing.</span>
          </h2>
        </Reveal>

        <div className="grid md:grid-cols-3 gap-6">
          {PROJECTS.map((project, i) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={i}
              onOpenCaseStudy={setActiveProject}
            />
          ))}
        </div>
      </div>

      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </section>
  );
}
