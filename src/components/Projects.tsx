import { projects, type Tone } from "@/data/portfolio";
import { card, Eyebrow, H2, section } from "./SectionHeading";

const chip: Record<Tone, string> = {
  full: "bg-[var(--chip-full)] text-[var(--chip-full-text)]",
  back: "bg-[var(--chip-back)] text-[var(--chip-back-text)]",
  front: "bg-[var(--chip-front)] text-[var(--chip-front-text)]",
};

export default function Projects() {
  return (
    <section id="work" className={section}>
      <Eyebrow>03 / Selected work</Eyebrow>
      <H2 className="mb-8 sm:mb-12">
        Things I&apos;ve built <span className="serif-accent text-muted">recently.</span>
      </H2>

      <div className="grid gap-4 sm:gap-5 md:grid-cols-2">
        {projects.map((p) => (
          <article key={p.title} className={`${card} relative flex flex-col gap-3.5 overflow-hidden`}>
            <span
              aria-hidden
              className="outline-number absolute top-2 right-4 font-display text-6xl font-extrabold tracking-[-0.05em] sm:right-6 sm:text-8xl"
            >
              {p.n}
            </span>
            <span
              className={`relative mr-16 self-start rounded-full px-2.5 py-1.5 font-mono text-[10.5px] font-medium tracking-[0.06em] sm:mr-24 sm:px-[11px] sm:text-[11.5px] ${chip[p.tone]}`}
            >
              {p.type}
            </span>
            <h3 className="relative mt-1 pr-10 font-display text-[22px] leading-tight font-extrabold tracking-[-0.035em] sm:mt-2 sm:text-[28px]">
              {p.title}
            </h3>
            <p className="text-[15px] leading-[1.7] text-muted sm:text-[15.5px]">{p.text}</p>
            <ul className="flex flex-col gap-2">
              {p.points.map((pt) => (
                <li key={pt} className="flex gap-3 text-[14.5px] leading-[1.55] sm:text-[15px]">
                  <span aria-hidden className="text-accent-text">
                    ↳
                  </span>
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
            <div className="mt-auto flex flex-wrap gap-x-3 border-t border-line pt-2.5">
              {p.stack.map((s) => (
                <span key={s} className="py-1 font-mono text-[11.5px] text-muted sm:text-xs">
                  {s}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
