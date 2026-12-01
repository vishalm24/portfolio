import type { ReactNode } from "react";

export function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="mb-3 font-mono text-xs text-accent-text sm:mb-3.5 sm:text-[13px]">{children}</p>;
}

export function H2({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <h2
      className={`font-display text-[clamp(28px,calc(3vw+16px),52px)] leading-[1.1] font-extrabold tracking-[-0.04em] ${className}`}
    >
      {children}
    </h2>
  );
}

export function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="rounded-full bg-surface-2 px-3 py-1.5 text-xs font-medium sm:py-[7px] sm:text-[13px]">
      {children}
    </span>
  );
}

/** Shared card surface used by most sections. */
export const card = "lift-card rounded-2xl border border-line bg-surface p-6 sm:rounded-3xl sm:p-8";

/** Shared section wrapper spacing. */
export const section = "mx-auto max-w-300 px-5 pt-20 pb-6 sm:px-8 sm:pt-24 sm:pb-10";
