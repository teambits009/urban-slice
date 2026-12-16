"use client";

import { useEffect } from "react";

const TARGETS = [
  ".feature-image-wrap",
  ".flavour-photo",
  ".feature-copy>*",
  ".collection-heading>*",
  ".occasion-card",
  ".showcase-heading>*",
  ".showcase-item",
  ".flavour-heading>*",
  ".flavour-list li",
  ".quote-band>*",
  ".ordering-list>*",
  ".visit-copy>*",
  ".visit-pin",
  ".contact-copy>*",
  ".contact-cake",
  ".gallery-wall li",
  ".gallery-occasions>*",
  ".catalogue-enquiry>*",
  ".footer-columns>*",
  ".footer-word",
].join(",");

/**
 * Plays an entrance as each piece scrolls into view. Only pieces still below the screen are hidden first,
 * so the page is complete without JavaScript and nothing already visible disappears.
 */
export function Reveal() {
  useEffect(() => {
    // Safari only shows pressed states once the page listens for touches.
    const touch = () => {};
    document.addEventListener("touchstart", touch, { passive: true });
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return () => document.removeEventListener("touchstart", touch);
    }

    const targets = [...document.querySelectorAll<HTMLElement>(TARGETS)].filter((element) => element.getClientRects().length);
    const observer = new IntersectionObserver(
      (entries) => {
        const arriving = entries.filter(
          ({ target, intersectionRatio }) => intersectionRatio >= (target.matches(".occasion-card") ? 0.35 : 0.1),
        );
        arriving.forEach(({ target }, i) => {
          const element = target as HTMLElement;
          element.style.setProperty("--delay", `${Math.min(i, 6) * 75}ms`);
          element.dataset.reveal = "in";
          observer.unobserve(element);
        });
      },
      // Anything above the screen counts as seen, so jumping down the page leaves no gaps behind.
      { rootMargin: "100000px 0px -6% 0px", threshold: [0.1, 0.35] },
    );
    for (const element of targets) {
      const { top, left } = element.getBoundingClientRect();
      if (top < innerHeight && left < innerWidth) continue;
      element.dataset.reveal = "wait";
      observer.observe(element);
    }

    return () => {
      document.removeEventListener("touchstart", touch);
      observer.disconnect();
      for (const element of targets) {
        delete element.dataset.reveal;
        element.style.removeProperty("--delay");
      }
    };
  }, []);

  return null;
}
