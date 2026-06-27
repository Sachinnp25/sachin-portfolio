import { AnimatePresence, motion } from "framer-motion";
import { FiX } from "react-icons/fi";

// Popup modal showing a project's full case study, opened from
// the project cards in the Projects section.
export default function ProjectModal({ project, onClose }) {
  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="fixed inset-0 z-[200] flex items-center justify-center p-6 bg-[rgba(5,6,8,0.75)] backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <motion.div
            className="relative bg-panel border border-line rounded-2xl max-w-[480px] w-full p-8"
            initial={{ y: 16, scale: 0.98, opacity: 0 }}
            animate={{ y: 0, scale: 1, opacity: 1 }}
            exit={{ y: 16, scale: 0.98, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          >
            <button
              onClick={onClose}
              aria-label="Close"
              className="absolute top-4 right-5 text-inkFaint hover:text-ink transition-colors"
            >
              <FiX size={22} />
            </button>
            <h3 className="text-[21px] font-semibold mb-3.5">
              {project.title}
            </h3>
            <p className="text-[14.5px] text-inkDim leading-[1.75]">
              {project.caseStudy}
            </p>
            <div className="flex gap-1.5 flex-wrap mt-4">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-[11px] font-mono text-blue border border-blueDim px-2.5 py-1 rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
