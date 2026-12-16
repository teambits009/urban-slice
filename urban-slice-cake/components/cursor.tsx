"use client";

import { useEffect, useRef } from "react";

const ENABLED = "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)";
const DARK = ".hero-content, .flavour-section, .quote-band, .visit-copy, .catalogue-enquiry, .site-footer";

/** A soft ring that trails the normal pointer. Mouse only; clicks always go to the page beneath. */
export function Cursor() {
  const root = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const media = matchMedia(ENABLED);
    const el = root.current!;
    const text = label.current!;
    let stop: (() => void) | undefined;

    const start = () => {
      const listeners = new AbortController();
      const options = { signal: listeners.signal, passive: true };
      const target = { x: 0, y: 0 };
      const ring = { x: 0, y: 0 };
      let frame = 0;
      let last = 0;

      const tick = (now: number) => {
        const elapsed = Math.min(Math.max(now - last, 0), 50);
        last = now;
        const pull = 1 - Math.exp(-elapsed / (el.dataset.state === "label" ? 28 : 70));
        ring.x += (target.x - ring.x) * pull;
        ring.y += (target.y - ring.y) * pull;
        const settled = Math.hypot(target.x - ring.x, target.y - ring.y) < 0.1;
        if (settled) Object.assign(ring, target);
        el.style.transform = `translate3d(${ring.x}px, ${ring.y}px, 0)`;
        frame = settled ? 0 : requestAnimationFrame(tick);
      };

      const hide = () => {
        el.dataset.state = "hidden";
      };

      const read = (node: EventTarget | null) => {
        if (!(node instanceof Element) || node.tagName === "IFRAME") return hide();
        const labelled = node.closest<HTMLElement>("[data-cursor]");
        el.dataset.tone = node.closest(DARK) ? "dark" : "light";
        if (labelled) {
          text.textContent = labelled.dataset.cursor!;
          el.dataset.state = "label";
        } else if (node.closest(".button, .header-order")) {
          el.dataset.state = "button";
        } else {
          el.dataset.state = node.closest("a, button, summary") ? "link" : "idle";
        }
      };

      const onMove = (event: PointerEvent) => {
        if (event.pointerType !== "mouse") return hide();
        target.x = event.clientX;
        target.y = event.clientY;
        if (el.dataset.state === "hidden") {
          Object.assign(ring, target);
          read(event.target);
        }
        if (!frame) {
          last = performance.now();
          frame = requestAnimationFrame(tick);
        }
      };

      const onOver = (event: PointerEvent) => {
        // The first move positions the ring, so it never flashes in from the corner.
        if (event.pointerType === "mouse" && el.dataset.state !== "hidden") read(event.target);
      };

      const press = (pressed: boolean) => () => {
        el.dataset.pressed = String(pressed);
      };

      document.addEventListener("pointermove", onMove, options);
      document.addEventListener("pointerover", onOver, options);
      document.addEventListener("pointerdown", press(true), options);
      for (const type of ["pointerup", "pointercancel", "dragend"]) {
        document.addEventListener(type, press(false), options);
      }
      document.documentElement.addEventListener("pointerleave", hide, options);

      return () => {
        listeners.abort();
        cancelAnimationFrame(frame);
        hide();
      };
    };

    const sync = () => {
      stop?.();
      stop = media.matches ? start() : undefined;
    };
    sync();
    media.addEventListener("change", sync);
    return () => {
      media.removeEventListener("change", sync);
      stop?.();
    };
  }, []);

  return (
    <div ref={root} className="cursor" data-state="hidden" data-tone="light" data-pressed="false" aria-hidden="true">
      <span className="cursor-ring" />
      <span ref={label} className="cursor-label" />
    </div>
  );
}
