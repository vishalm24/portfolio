"use client";

import { useEffect, useState } from "react";
import { profile } from "@/data/portfolio";
import ThemeToggle from "./ThemeToggle";

const NAV = [
  { href: "#expertise", label: "Expertise" },
  { href: "#experience", label: "Experience" },
  { href: "#work", label: "Work" },
  { href: "#contact", label: "Contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  // Close the mobile menu on Escape or when the screen grows past the mobile breakpoint.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const mq = window.matchMedia("(min-width: 768px)");
    const onWide = () => mq.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    mq.addEventListener("change", onWide);
    return () => {
      window.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onWide);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-bg/90 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-300 items-center justify-between gap-4 px-5 sm:px-8 md:h-[60px]">
        <a href="#" onClick={close} className="flex min-w-0 items-center gap-2.5 text-fg">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border-[1.5px] border-accent font-display text-sm font-extrabold text-accent-text">
            {profile.initials}
          </span>
          <span className="truncate font-display text-base font-bold tracking-tight">{profile.name}</span>
        </a>

        {/* Desktop / tablet nav */}
        <nav aria-label="Primary" className="hidden gap-6 text-sm font-medium md:flex lg:gap-7">
          {NAV.map((n) => (
            <a key={n.href} href={n.href} className="text-muted transition-colors hover:text-fg">
              {n.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <ThemeToggle />
          <a
            href={profile.resume}
            target="_blank"
            rel="noopener"
            className="lift-btn hidden rounded-full bg-accent px-4 py-2 text-sm font-semibold text-ink lg:inline-block"
          >
            Resume ↓
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          className="-mr-2 flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-lg text-fg md:hidden"
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </div>

      {/* Mobile menu panel */}
      <div
        id="mobile-menu"
        hidden={!open}
        className="absolute inset-x-0 top-full border-b border-line bg-bg shadow-[0_16px_32px_-16px_rgba(0,0,0,0.35)] md:hidden"
      >
        <nav aria-label="Mobile" className="flex flex-col px-5 pt-2 pb-5">
          {NAV.map((n) => (
            <a
              key={n.href}
              href={n.href}
              onClick={close}
              className="flex items-center justify-between border-b border-line py-3.5 font-display text-lg font-bold"
            >
              {n.label}
              <span aria-hidden className="text-accent-text">
                →
              </span>
            </a>
          ))}
          <div className="mt-5 flex flex-col gap-3">
            <ThemeToggle variant="menu" />
            <a
              href={profile.resume}
              target="_blank"
              rel="noopener"
              onClick={close}
              className="rounded-xl bg-accent py-3.5 text-center text-[15px] font-semibold text-ink"
            >
              Resume ↓
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
