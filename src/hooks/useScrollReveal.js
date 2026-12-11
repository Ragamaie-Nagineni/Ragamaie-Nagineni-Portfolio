import { useEffect } from "react";

/**
 * Observes `.reveal` elements across route changes and ensures elements never
 * stay permanently hidden on navigation or reduced-motion devices.
 */
export default function useScrollReveal(key) {
  useEffect(() => {
    const elements = Array.from(document.querySelectorAll(".reveal"));
    if (elements.length === 0) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion || typeof IntersectionObserver === "undefined") {
      elements.forEach((el) => el.classList.add("reveal-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("reveal-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
    );

    elements.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        el.classList.add("reveal-visible");
      } else {
        observer.observe(el);
      }
    });

    // Safety fallback so sections never remain invisible if scrolled quickly
    const fallbackTimer = setTimeout(() => {
      elements.forEach((el) => el.classList.add("reveal-visible"));
    }, 1200);

    return () => {
      clearTimeout(fallbackTimer);
      observer.disconnect();
    };
  }, [key]);
}
