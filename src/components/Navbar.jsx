import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FiMenu, FiX } from "react-icons/fi";

const LINKS = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#timeline", label: "Education" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 30);
    }
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-300 ${
          scrolled
            ? "bg-[rgba(10,11,14,0.72)] backdrop-blur-md border-b border-lineSoft py-4"
            : "py-[22px] border-b border-transparent"
        }`}
      >
        <div className="max-w-[1140px] mx-auto px-8 flex items-center justify-between">
          <a href="#hero" className="font-sora font-bold text-lg">
            S<span className="text-blue">.</span>
          </a>

          <ul className="hidden md:flex gap-9 list-none">
            {LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-[13.5px] text-inkDim hover:text-ink transition-colors relative group"
                >
                  {link.label}
                  <span className="absolute left-0 -bottom-1 w-0 h-px bg-blue transition-all duration-300 group-hover:w-full" />
                </a>
              </li>
            ))}
          </ul>

          <a
            href="#contact"
            className="hidden md:inline-block text-[13px] border border-line px-[18px] py-[9px] rounded-full hover:border-blueDim hover:bg-[rgba(108,142,245,0.08)] transition-colors"
          >
            Let&apos;s talk
          </a>

          <button
            className="md:hidden text-ink"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
          >
            <FiMenu size={24} />
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed inset-0 bg-bg z-[99] flex flex-col items-center justify-center gap-7"
            initial={{ y: "-100%" }}
            animate={{ y: 0 }}
            exit={{ y: "-100%" }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          >
            <button
              className="absolute top-[26px] right-8 text-inkDim"
              onClick={() => setMenuOpen(false)}
              aria-label="Close menu"
            >
              <FiX size={26} />
            </button>
            {LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="font-sora text-2xl text-ink"
              >
                {link.label}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
