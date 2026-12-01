import Image from "next/image";
import portrait from "@/assets/portrait.webp";
import { profile, stats, workBadge } from "@/data/portfolio";

export default function Hero() {
  return (
    <section className="dot-grid">
      <div className="mx-auto grid max-w-300 items-start gap-8 px-5 pt-6 pb-14 sm:px-8 sm:pb-[72px] lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-14">
        {/* Copy — below the picture on phones/tablets, left column on desktop */}
        <div className="order-2 flex min-w-0 flex-col gap-6 sm:gap-7 lg:order-1 lg:pt-4">
          <p className="flex items-center gap-2.5 self-start rounded-full border border-line bg-surface py-2 pr-3.5 pl-3 text-xs font-medium sm:text-[13px]">
            <span className="h-2 w-2 shrink-0 animate-pulse-ring rounded-full bg-[#22C55E]" />
            {profile.status}
          </p>

          <h1 className="font-display text-[clamp(36px,calc(5vw+16px),74px)] leading-[1.04] font-extrabold tracking-[-0.045em]">
            Software developer crafting{" "}
            <span className="serif-accent text-accent-text" style={{ fontSize: "1.12em" }}>
              reliable
            </span>{" "}
            systems, from SQL to screen.
          </h1>

          <p className="max-w-[560px] text-base leading-[1.7] text-muted sm:text-lg">{profile.intro}</p>

          <div className="grid gap-3 min-[420px]:grid-cols-2 sm:flex sm:flex-wrap sm:gap-3.5">
            <a
              href={`mailto:${profile.email}`}
              className="lift-btn rounded-xl bg-accent px-6 py-[15px] text-center text-[15px] font-semibold text-ink"
            >
              Get in touch →
            </a>
            <a
              href="#work"
              className="lift-btn rounded-xl border border-line bg-surface px-6 py-[15px] text-center text-[15px] font-semibold text-fg"
            >
              Selected work
            </a>
          </div>
        </div>

        {/* Right column on desktop: picture with the stats right under it.
            On phones/tablets this wrapper is "contents", so the picture goes first and the stats go last. */}
        <div className="contents lg:order-2 lg:flex lg:flex-col lg:gap-6">
        <dl className="order-3 grid w-full grid-cols-3 divide-x divide-line border-t border-line pt-6 sm:flex sm:max-w-max lg:mx-auto lg:max-w-130 lg:justify-center">
          {stats.map((s, i) => (
            <div key={s.label} className={`min-w-0 ${i === 0 ? "pr-4 sm:pr-8" : "px-4 sm:px-8"}`}>
              <dt className="sr-only">{s.label}</dt>
              <dd className="font-display text-[22px] font-extrabold tracking-[-0.03em] whitespace-nowrap sm:text-[30px]">
                {s.value}
                {s.suffix && <span className="text-accent-text">{s.suffix}</span>}
              </dd>
              <dd aria-hidden className="mt-0.5 text-xs text-muted sm:text-[13px] sm:whitespace-nowrap">
                {s.label}
              </dd>
            </div>
          ))}
        </dl>

        {/* Portrait — tags are positioned against this wrapper, so they move with the picture. */}
        <div className="relative order-1 mx-auto w-full max-w-[290px] min-w-0 sm:max-w-[380px] lg:max-w-130">
          <Image
            src={portrait}
            alt={`Illustrated portrait of ${profile.name}`}
            priority
            sizes="(max-width: 640px) 290px, (max-width: 1024px) 380px, 520px"
            className="block h-auto w-full mask-[linear-gradient(to_bottom,#000_88%,transparent)]"
          />

          <div className="absolute bottom-[8%] -left-3 flex animate-float items-center gap-2 rounded-xl border border-line bg-glass px-2.5 py-2 backdrop-blur-md sm:-left-6 sm:gap-2.5 sm:rounded-[14px] sm:px-3.5 sm:py-2.5 lg:-left-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-accent sm:h-8 sm:w-8">
              <svg width="15" height="15" viewBox="0 0 24 24" aria-hidden="true">
                <path
                  d="M3 7h18v13H3z M8 7V4h8v3"
                  stroke="#0E1014"
                  strokeWidth="2"
                  fill="none"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            <span className="flex flex-col">
              <span className="font-mono text-[10px] text-muted sm:text-[11px]">{workBadge.label}</span>
              <span className="text-[13px] font-semibold sm:text-sm">{workBadge.company}</span>
            </span>
          </div>

          <span className="absolute top-[12%] -right-3 animate-float-late rounded-full border border-line bg-glass px-3 py-1.5 font-mono text-[11px] whitespace-nowrap backdrop-blur-md sm:-right-6 sm:px-3.5 sm:py-2 sm:text-xs lg:-right-2">
            {profile.floatingSkills}
          </span>
        </div>
        </div>
      </div>
    </section>
  );
}
