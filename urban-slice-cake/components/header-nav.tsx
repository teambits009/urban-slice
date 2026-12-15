"use client";

import Link from "next/link";
import { useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";

export type NavLink = { href: string; label: string };

function onScrollFrame(callback: () => void) {
  let frame = 0;
  const schedule = () => {
    frame ||= requestAnimationFrame(() => {
      frame = 0;
      callback();
    });
  };
  schedule();
  addEventListener("scroll", schedule, { passive: true });
  addEventListener("resize", schedule);
  return () => {
    cancelAnimationFrame(frame);
    removeEventListener("scroll", schedule);
    removeEventListener("resize", schedule);
  };
}

export function HeaderShell({ children }: { children: ReactNode }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => onScrollFrame(() => setScrolled(scrollY > 8)), []);

  return (
    <header className="site-header" data-scrolled={scrolled}>
      {children}
    </header>
  );
}

/** The in-page link whose section covers the reading line, or undefined between linked sections. */
function currentSection(links: NavLink[]) {
  const line = innerHeight * 0.45;
  const sections = links
    .filter((link) => link.href.startsWith("#"))
    .flatMap(({ href }) => {
      // Next keeps the previous route mounted but hidden, so the same id can exist twice.
      const section = [...document.querySelectorAll(`[id="${href.slice(1)}"]`)].find((el) => el.getClientRects().length);
      return section ? [{ href, rect: section.getBoundingClientRect() }] : [];
    });
  const atEnd = scrollY > 0 && scrollY + innerHeight >= document.documentElement.scrollHeight - 4;
  const last = sections.at(-1);
  if (atEnd && last && last.rect.bottom > 0 && last.rect.top < innerHeight) return last.href;
  return sections.find(({ rect }) => rect.top <= line && rect.bottom > line)?.href;
}

export function DesktopNav({ label, links }: { label: string; links: NavLink[] }) {
  const nav = useRef<HTMLElement>(null);
  const indicator = useRef<HTMLSpanElement>(null);
  const [active, setActive] = useState<string>();
  const [pointed, setPointed] = useState<string>();
  const shown = pointed ?? active;

  useEffect(() => onScrollFrame(() => setActive(currentSection(links))), [links]);

  useLayoutEffect(() => {
    const bar = indicator.current!;
    const place = () => {
      const item = nav.current!.querySelectorAll("a")[links.findIndex((link) => link.href === shown)];
      if (!item) {
        bar.dataset.visible = "false";
        return;
      }
      // Fade in under the first link; slide only when moving from one link to another.
      const appearing = bar.dataset.visible !== "true";
      if (appearing) bar.style.transition = "opacity .3s";
      bar.style.transform = `translateX(${item.offsetLeft}px) scaleX(${item.offsetWidth})`;
      bar.dataset.visible = "true";
      if (appearing) {
        void bar.offsetWidth;
        bar.style.transition = "";
      }
    };
    place();
    addEventListener("resize", place);
    return () => removeEventListener("resize", place);
  }, [links, shown]);

  return (
    <nav
      ref={nav}
      aria-label={label}
      className="desktop-nav"
      onPointerLeave={() => setPointed(undefined)}
      onBlur={() => setPointed(undefined)}
    >
      {links.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          aria-current={active === link.href ? "location" : undefined}
          onPointerEnter={() => setPointed(link.href)}
          onFocus={() => setPointed(link.href)}
        >
          {link.label}
        </Link>
      ))}
      <span ref={indicator} className="nav-indicator" aria-hidden="true" />
    </nav>
  );
}

export function MobileMenu({ name, links, children }: { name: string; links: NavLink[]; children: ReactNode }) {
  const menu = useRef<HTMLDetailsElement>(null);
  const close = () => {
    menu.current!.open = false;
  };

  useEffect(() => {
    const details = menu.current!;
    const onPointerDown = (event: PointerEvent) => {
      if (!details.contains(event.target as Node)) details.open = false;
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      details.open = false;
    };
  }, []);

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key !== "Escape" || !menu.current!.open) return;
    close();
    menu.current!.querySelector("summary")!.focus();
  };

  return (
    <details
      ref={menu}
      className="mobile-menu"
      onKeyDown={onKeyDown}
      onBlur={(event) => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) close();
      }}
    >
      <summary aria-label={`${name} navigation`}>
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <path d="M3 8h18" />
          <path d="M3 16h18" />
        </svg>
      </summary>
      <nav
        className="mobile-menu-panel"
        aria-label={`Mobile ${name.toLowerCase()} navigation`}
        onClick={(event) => {
          if ((event.target as Element).closest("a")) close();
        }}
      >
        {links.map((link) => (
          <Link key={link.href} href={link.href}>
            {link.label}
          </Link>
        ))}
        {children}
      </nav>
    </details>
  );
}
