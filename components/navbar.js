"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

export function Navbar({ businessName, navigation, ribbonText, ctaUrl }) {
  const [progress, setProgress] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const windowHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const nextProgress =
        windowHeight > 0 ? Math.min((scrollTop / windowHeight) * 100, 100) : 0;

      setProgress(nextProgress);
      setScrolled(scrollTop > 18);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setMenuOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <>
      <div className="fixed inset-x-0 top-0 z-[70] h-1 bg-black/5">
        <motion.div
          className="h-full origin-left bg-[linear-gradient(90deg,#173f4a_0%,#216272_48%,#4f93a0_100%)]"
          animate={{ width: `${progress}%` }}
        />
      </div>

      <div className="sticky top-0 z-[60]">
        <div className="border-b border-[color:var(--line)] bg-[color:var(--accent)] px-4 py-2 text-center text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-white sm:text-[0.74rem]">
          {ribbonText}
        </div>
        <div
          className={`transition-all duration-300 ${
            scrolled ? "border-b border-white/60 bg-white/82 backdrop-blur-xl" : "bg-transparent"
          }`}
        >
          <div className="container-shell flex items-center justify-between py-4">
            <a href="#top" className="flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-full border border-white/70 bg-white shadow-[0_12px_24px_rgba(33,98,114,0.18)]">
                <Image
                  src="/images/pet-world-logo.jpg"
                  alt="Pet World Clinic logo"
                  width={44}
                  height={44}
                  className="h-11 w-11 rounded-full object-cover"
                  priority
                />
              </span>
              <span className="flex flex-col">
                <span className="text-sm font-semibold uppercase tracking-[0.16em] text-[color:var(--muted)]">
                  Pet care
                </span>
                <span className="font-display text-2xl leading-none text-[color:var(--ink)]">
                  {businessName}
                </span>
              </span>
            </a>

            <div className="hidden items-center gap-8 lg:flex">
              {navigation.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="text-sm font-medium text-[color:var(--muted)] transition hover:text-[color:var(--ink)]"
                >
                  {item.label}
                </a>
              ))}
              <a
                href={ctaUrl}
                target="_blank"
                rel="noreferrer"
                className="rounded-full bg-[color:var(--primary)] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[color:var(--accent)]"
              >
                Book now
              </a>
            </div>

            <button
              type="button"
              className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[color:var(--line)] bg-white/85 text-[color:var(--ink)] lg:hidden"
              onClick={() => setMenuOpen((current) => !current)}
              aria-label="Toggle navigation menu"
              aria-expanded={menuOpen}
            >
              {menuOpen ? (
                <span className="text-xl font-semibold">X</span>
              ) : (
                <span className="flex flex-col gap-1.5">
                  <span className="block h-0.5 w-5 rounded-full bg-current" />
                  <span className="block h-0.5 w-5 rounded-full bg-current" />
                  <span className="block h-0.5 w-5 rounded-full bg-current" />
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            className="fixed inset-0 z-[65] bg-[rgba(55,33,20,0.28)] px-4 py-28 backdrop-blur-lg lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="container-shell glass-panel flex flex-col gap-4 p-6"
              initial={{ y: 24, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 20, opacity: 0 }}
            >
              {navigation.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="rounded-2xl border border-white/60 px-4 py-4 text-base font-medium text-[color:var(--ink)]"
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </a>
              ))}
              <a
                href={ctaUrl}
                target="_blank"
                rel="noreferrer"
                className="rounded-2xl bg-[color:var(--primary)] px-4 py-4 text-center text-base font-semibold text-white"
              >
                Book now
              </a>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
