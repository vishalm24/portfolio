import { profile } from "@/data/portfolio";

const links = [
  { label: "LinkedIn", href: profile.linkedin, icon: "↗" },
  { label: "GitHub", href: profile.github, icon: "↗" },
  { label: "Resume (PDF)", href: profile.resume, icon: "↓" },
];

export default function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-300 px-5 pt-20 pb-16 sm:px-8 sm:py-24">
      <div className="relative grid items-end gap-8 overflow-hidden rounded-3xl bg-night bg-[radial-gradient(rgba(255,255,255,0.07)_1px,transparent_1.2px)] bg-size-[22px_22px] p-6 text-paper sm:gap-10 sm:rounded-4xl sm:p-12 lg:grid-cols-[minmax(0,1fr)_240px] lg:p-20">
        <div className="flex min-w-0 flex-col gap-4 sm:gap-5">
          <p className="font-mono text-xs text-amber sm:text-[13px]">04 / Contact</p>
          <h2 className="font-display text-[clamp(32px,calc(4.5vw+14px),68px)] leading-[1.04] font-extrabold tracking-[-0.045em]">
            Let&apos;s build something{" "}
            <span className="serif-accent text-amber" style={{ fontSize: "1.12em" }}>
              reliable
            </span>{" "}
            together.
          </h2>
          <a
            href={`mailto:${profile.email}`}
            className="lift-btn mt-2 rounded-[14px] bg-amber px-5 py-4 text-center font-display text-[clamp(15px,calc(1.6vw+9px),26px)] font-bold wrap-anywhere text-ink sm:self-start sm:px-6.5 sm:text-left"
          >
            {profile.email}<span className="hidden min-[400px]:inline"> ↗</span>
          </a>
        </div>
        <div className="grid gap-2.5 sm:grid-cols-3 lg:grid-cols-1">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              target="_blank"
              rel="noopener"
              className="lift-btn flex items-center justify-between rounded-xl border border-[#2A2E38] px-4.5 py-3.5 font-semibold text-paper hover:border-amber sm:py-3.75"
            >
              {l.label}
              <span className="text-amber">{l.icon}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
