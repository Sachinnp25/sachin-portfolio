import { useEffect, useRef } from "react";

// A soft radial glow that lazily follows the cursor across the page,
// purely decorative ambience (sits behind all interactive content).
export default function CursorGlow() {
  const glowRef = useRef(null);
  const pos = useRef({ mx: 0, my: 0, gx: 0, gy: 0 });

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    pos.current.mx = window.innerWidth / 2;
    pos.current.my = window.innerHeight / 2;
    pos.current.gx = pos.current.mx;
    pos.current.gy = pos.current.my;

    function handleMove(e) {
      pos.current.mx = e.clientX;
      pos.current.my = e.clientY;
    }
    window.addEventListener("mousemove", handleMove);

    let rafId;
    function loop() {
      const p = pos.current;
      p.gx += (p.mx - p.gx) * 0.08;
      p.gy += (p.my - p.gy) * 0.08;
      if (glowRef.current) {
        glowRef.current.style.left = `${p.gx}px`;
        glowRef.current.style.top = `${p.gy}px`;
      }
      rafId = requestAnimationFrame(loop);
    }
    rafId = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener("mousemove", handleMove);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      ref={glowRef}
      className="fixed w-[420px] h-[420px] rounded-full pointer-events-none z-[5] -translate-x-1/2 -translate-y-1/2"
      style={{
        left: "50%",
        top: "50%",
        background:
          "radial-gradient(circle, rgba(108,142,245,0.10) 0%, rgba(108,142,245,0) 70%)",
      }}
    />
  );
}
