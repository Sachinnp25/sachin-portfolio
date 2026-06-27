import { useRef, useState } from "react";
import { motion } from "framer-motion";

// A button that subtly follows the cursor within its bounds on hover —
// the "magnetic button" effect referenced in the design brief.
export default function MagneticButton({
  children,
  onClick,
  href,
  variant = "primary", // "primary" | "ghost"
  className = "",
  type = "button",
}) {
  const ref = useRef(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  function handleMouseMove(e) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    setPos({ x: x * 0.25, y: y * 0.25 });
  }

  function handleMouseLeave() {
    setPos({ x: 0, y: 0 });
  }

  const base =
    "relative inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full text-sm font-medium transition-colors";
  const styles =
    variant === "primary"
      ? "bg-ink text-bg"
      : "border border-line text-ink hover:border-blueDim";

  const Tag = href ? motion.a : motion.button;

  return (
    <Tag
      ref={ref}
      href={href}
      onClick={onClick}
      type={href ? undefined : type}
      target={href?.startsWith("http") ? "_blank" : undefined}
      rel={href?.startsWith("http") ? "noopener" : undefined}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: pos.x, y: pos.y }}
      transition={{ type: "spring", stiffness: 150, damping: 12, mass: 0.4 }}
      className={`${base} ${styles} ${className}`}
    >
      {children}
    </Tag>
  );
}
