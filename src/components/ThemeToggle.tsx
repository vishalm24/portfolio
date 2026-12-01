"use client";

import { useEffect, useSyncExternalStore, type ReactNode } from "react";

type Mode = "system" | "light" | "dark";

const svg = (children: ReactNode) => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
    {children}
  </svg>
);

const MODES: { id: Mode; label: string; icon: ReactNode }[] = [
  {
    id: "system",
    label: "Auto",
    icon: svg(
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor" />
      </>,
    ),
  },
  {
    id: "light",
    label: "Light",
    icon: svg(
      <>
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
      </>,
    ),
  },
  {
    id: "dark",
    label: "Dark",
    icon: svg(<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />),
  },
];

const KEY = "theme";
const EVENT = "theme-change";

function readMode(): Mode {
  const saved = localStorage.getItem(KEY);
  return saved === "light" || saved === "dark" ? saved : "system";
}

function subscribe(cb: () => void) {
  window.addEventListener(EVENT, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(EVENT, cb);
    window.removeEventListener("storage", cb);
  };
}

function apply(mode: Mode) {
  const dark =
    mode === "dark" ||
    (mode === "system" && window.matchMedia("(prefers-color-scheme: dark)").matches);
  document.documentElement.dataset.theme = dark ? "dark" : "light";
}

/**
 * header: icon-only on tablets, icon + label on large screens.
 * menu:   full-width row with icon + label (used in the mobile menu).
 */
export default function ThemeToggle({ variant = "header" }: { variant?: "header" | "menu" }) {
  // Server render assumes "system"; the inline script in <head> has already applied the real theme.
  const mode = useSyncExternalStore(subscribe, readMode, () => "system" as Mode);

  // Apply the theme, and follow the OS setting live while in Auto mode.
  useEffect(() => {
    apply(mode);
    if (mode !== "system") return;
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = () => apply("system");
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, [mode]);

  const pick = (m: Mode) => {
    localStorage.setItem(KEY, m);
    window.dispatchEvent(new Event(EVENT));
  };

  const menu = variant === "menu";

  return (
    <div
      role="group"
      aria-label="Theme"
      className={`flex gap-0.5 rounded-full border border-line bg-surface p-[3px] ${menu ? "w-full" : ""}`}
    >
      {MODES.map((m) => {
        const on = m.id === mode;
        return (
          <button
            key={m.id}
            type="button"
            onClick={() => pick(m.id)}
            aria-pressed={on}
            aria-label={`${m.label} theme`}
            title={`${m.label} theme`}
            className={`flex cursor-pointer items-center justify-center gap-1.5 rounded-full font-mono text-xs transition-colors ${
              menu ? "min-h-10 flex-1" : "h-8 w-8 lg:w-auto lg:px-3"
            } ${on ? "bg-pill-on text-pill-on-text" : "bg-transparent text-muted hover:text-fg"}`}
          >
            <span className={menu ? "" : "lg:hidden"}>{m.icon}</span>
            <span className={menu ? "" : "hidden lg:inline"}>{m.label}</span>
          </button>
        );
      })}
    </div>
  );
}
