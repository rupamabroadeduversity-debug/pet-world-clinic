"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";

export function MagneticButton({
  href,
  children,
  className = "",
  variant = "primary",
  external = false,
  ariaLabel,
}) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 180, damping: 14, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 180, damping: 14, mass: 0.4 });

  const variants = {
    primary:
      "bg-[color:var(--primary)] text-white shadow-[0_16px_30px_rgba(33,98,114,0.22)] hover:bg-[color:var(--accent)]",
    secondary:
      "border border-[color:var(--line)] bg-white/80 text-[color:var(--ink)] hover:bg-white",
    ghost:
      "text-[color:var(--ink)] underline decoration-[color:var(--primary)] underline-offset-6 hover:text-[color:var(--accent)]",
  };

  const handleMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const offsetX = event.clientX - rect.left - rect.width / 2;
    const offsetY = event.clientY - rect.top - rect.height / 2;
    x.set(offsetX * 0.14);
    y.set(offsetY * 0.14);
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.a
      href={href}
      aria-label={ariaLabel}
      className={`inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold transition-colors duration-300 ${variants[variant]} ${className}`}
      target={external ? "_blank" : undefined}
      rel={external ? "noreferrer" : undefined}
      style={{ x: springX, y: springY }}
      whileTap={{ scale: 0.98 }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
    >
      {children}
    </motion.a>
  );
}
