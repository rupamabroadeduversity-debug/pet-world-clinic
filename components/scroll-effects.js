"use client";

import { useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function ScrollEffects() {
  useLayoutEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return undefined;
    }

    const ctx = gsap.context(() => {
      gsap.utils.toArray("[data-gsap-parallax]").forEach((item) => {
        gsap.to(item, {
          yPercent: -7,
          ease: "none",
          scrollTrigger: {
            trigger: item,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });
      });

      ScrollTrigger.matchMedia({
        "(min-width: 1024px)": () => {
          const pin = document.querySelector("#process-pin");
          const shell = document.querySelector("#process-shell");

          if (pin && shell) {
            ScrollTrigger.create({
              trigger: shell,
              start: "top top+=140",
              end: "bottom bottom-=110",
              pin,
              pinSpacing: true,
              invalidateOnRefresh: true,
            });
          }
        },
      });

      const handleRefresh = () => ScrollTrigger.refresh();
      window.addEventListener("load", handleRefresh);
      window.addEventListener("resize", handleRefresh);

      return () => {
        window.removeEventListener("load", handleRefresh);
        window.removeEventListener("resize", handleRefresh);
      };
    });

    return () => ctx.revert();
  }, []);

  return null;
}
