"use client";

import { useEffect, useRef } from "react";

const ENABLED = "(prefers-reduced-motion: no-preference)";
const DARK = ".hero-content, .flavour-section, .quote-band, .visit-copy, .catalogue-enquiry, .site-footer";

/**
 * A soft ring that trails the mouse, or the finger on a touch screen, where a tap also sends out a ripple.
 * Clicks and taps always go to the page beneath.
 */
export function Cursor() {
  const root = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);
  const ripple = useRef<HTMLSpanElement>(null);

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
      let timer = 0;
      let touchStart: { x: number; y: number; node: Element } | undefined;

      const tick = (now: number) => {
        const elapsed = Math.min(Math.max(now - last, 0), 50);
        last = now;
        // Phones report a scrolling finger less often, so its ring glides a little longer between reports.
        const glide = el.dataset.input === "touch" ? 110 : el.dataset.state === "label" ? 28 : 70;
        const pull = 1 - Math.exp(-elapsed / glide);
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

      const follow = () => {
        if (frame) return;
        last = performance.now();
        frame = requestAnimationFrame(tick);
      };

      const onMove = (event: PointerEvent) => {
        if (event.pointerType !== "mouse") return;
        clearTimeout(timer);
        el.dataset.input = "mouse";
        target.x = event.clientX;
        target.y = event.clientY;
        if (el.dataset.state === "hidden") {
          Object.assign(ring, target);
          read(event.target);
        }
        follow();
      };

      const onOver = (event: PointerEvent) => {
        // The first move positions the ring, so it never flashes in from the corner.
        if (event.pointerType === "mouse" && el.dataset.state !== "hidden") read(event.target);
      };

      const press = (pressed: boolean) => (event: Event) => {
        if (event instanceof PointerEvent && event.pointerType !== "mouse") return;
        el.dataset.pressed = String(pressed);
      };

      const toneAt = (node: Element | null) => {
        el.dataset.tone = node?.closest(`${DARK}, .button, .header-order, .order-bar`) ? "dark" : "light";
      };

      const showTouchLabel = () => {
        const labelled = touchStart?.node.closest<HTMLElement>("[data-cursor]");
        if (!labelled) return;
        text.textContent = labelled.dataset.cursor!;
        // Sits clear of the fingertip and inside the screen.
        text.style.setProperty("--lift", target.y < 170 ? "92px" : "-92px");
        text.style.setProperty("--shift", `${Math.max(54 - target.x, Math.min(0, innerWidth - 54 - target.x))}px`);
        el.dataset.state = "label";
      };

      const onTouchStart = (event: TouchEvent) => {
        clearTimeout(timer);
        touchStart = undefined;
        if (event.touches.length > 1 || !(event.target instanceof Element)) return hide();
        const { clientX: x, clientY: y } = event.touches[0];
        touchStart = { x, y, node: event.target };
        Object.assign(target, { x, y });
        Object.assign(ring, target);
        el.dataset.input = "touch";
        el.dataset.state = "idle";
        toneAt(event.target);
        follow();
        timer = window.setTimeout(showTouchLabel, 110);
      };

      const onTouchMove = (event: TouchEvent) => {
        if (el.dataset.input !== "touch" || event.touches.length > 1) return;
        const { clientX: x, clientY: y } = event.touches[0];
        Object.assign(target, { x, y });
        if (touchStart && Math.hypot(x - touchStart.x, y - touchStart.y) > 10) {
          clearTimeout(timer);
          touchStart = undefined;
          el.dataset.state = "idle";
        }
        if (!touchStart) toneAt(document.elementFromPoint(x, y));
        follow();
      };

      const onTouchEnd = () => {
        clearTimeout(timer);
        if (!touchStart) return hide();
        showTouchLabel();
        touchStart = undefined;
        ripple.current!.animate(
          [
            { opacity: 0.9, scale: 0.35 },
            { opacity: 0, scale: 1 },
          ],
          { duration: 620, easing: "cubic-bezier(.22,1,.36,1)" },
        );
        timer = window.setTimeout(hide, el.dataset.state === "label" ? 380 : 90);
      };

      const onTouchCancel = () => {
        clearTimeout(timer);
        touchStart = undefined;
        hide();
      };

      document.addEventListener("pointermove", onMove, options);
      document.addEventListener("pointerover", onOver, options);
      document.addEventListener("pointerdown", press(true), options);
      for (const type of ["pointerup", "pointercancel", "dragend"]) {
        document.addEventListener(type, press(false), options);
      }
      document.documentElement.addEventListener(
        "pointerleave",
        (event) => {
          if (event.pointerType === "mouse") hide();
        },
        options,
      );
      document.addEventListener("touchstart", onTouchStart, options);
      document.addEventListener("touchmove", onTouchMove, options);
      document.addEventListener("touchend", onTouchEnd, options);
      document.addEventListener("touchcancel", onTouchCancel, options);

      return () => {
        listeners.abort();
        cancelAnimationFrame(frame);
        clearTimeout(timer);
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
      <span ref={ripple} className="cursor-ripple" />
      <span ref={label} className="cursor-label" />
    </div>
  );
}
