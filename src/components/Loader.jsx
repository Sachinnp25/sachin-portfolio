import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

// Loading screen shown on first mount: animated logo mark,
// progress bar, and percentage counter, then fades out.
export default function Loader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    let raf;
    function tick() {
      setProgress((p) => {
        const next = Math.min(100, p + Math.random() * 14 + 4);
        if (next >= 100) {
          setTimeout(() => setDone(true), 300);
          return 100;
        }
        raf = setTimeout(tick, 110);
        return next;
      });
    }
    raf = setTimeout(tick, 110);
    return () => clearTimeout(raf);
  }, []);

  useEffect(() => {
    if (done) {
      const t = setTimeout(onComplete, 650);
      return () => clearTimeout(t);
    }
  }, [done, onComplete]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[999] bg-bg flex flex-col items-center justify-center"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
        >
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-mono text-[15px] font-medium tracking-[0.18em] text-inkDim mb-6"
          >
            SACHIN&nbsp;//&nbsp;PORTFOLIO
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.25 }}
            className="w-[220px] h-px bg-lineSoft relative overflow-hidden"
          >
            <div
              className="absolute inset-y-0 left-0 bg-blue transition-all duration-150"
              style={{ width: `${progress}%` }}
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.35 }}
            className="font-mono text-[11px] text-inkFaint mt-3.5"
          >
            {Math.floor(progress)}%
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
