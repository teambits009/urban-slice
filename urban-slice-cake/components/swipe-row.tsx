"use client";

import { useRef, type ReactNode } from "react";

/** A row that swipes sideways on phones, with a bar showing how far along it is. */
export function SwipeRow({ className, children }: { className: string; children: ReactNode }) {
  const bar = useRef<HTMLSpanElement>(null);

  return (
    <>
      <div
        className={className}
        onScroll={({ currentTarget: row }) => {
          const progress = row.scrollLeft / (row.scrollWidth - row.clientWidth);
          bar.current?.style.setProperty("--progress", String(Math.min(1, Math.max(0, progress))));
        }}
      >
        {children}
      </div>
      <div className="swipe-progress" aria-hidden="true">
        <span ref={bar} />
      </div>
    </>
  );
}
