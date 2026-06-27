import { motion } from "framer-motion";

// Wraps any content with a fade-up reveal that triggers once
// when it scrolls into the viewport. Used throughout sections
// instead of repeating the same motion props everywhere.
export default function Reveal({
  children,
  delay = 0,
  y = 26,
  className = "",
  as = "div",
}) {
  const Tag = motion[as] || motion.div;
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </Tag>
  );
}
