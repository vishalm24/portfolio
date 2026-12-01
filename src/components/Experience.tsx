import { education, jobs } from "@/data/portfolio";
import { card, Eyebrow, H2, section } from "./SectionHeading";

export default function Experience() {
  return (
    <section id="experience" className={section}>
      <Eyebrow>02 / Experience</Eyebrow>
      <H2 className="mb-8 sm:mb-12">
        Shipping features across the <span className="serif-accent text-accent-text">whole</span> stack.
      </H2>

      <div className="flex flex-col gap-4 sm:gap-5">
        {jobs.map((j) => (
          <article
            key={j.company + j.dates}
            className={`${card} grid gap-6 md:grid-cols-[minmax(200px,0.8fr)_2fr] md:gap-10 lg:gap-14 lg:p-9`}
          >
            <div className="flex flex-col gap-2.5 sm:gap-3">
              <span className="self-start rounded-full border border-accent px-3 py-1.5 font-mono text-[11px] text-accent-text sm:text-xs">
                {j.dates}
              </span>
              <h3 className="mt-1 font-display text-[22px] leading-[1.15] font-extrabold tracking-[-0.03em] sm:mt-1.5 sm:text-[26px]">
                {j.role}
              </h3>
              <p className="text-base font-semibold">{j.company}</p>
              <p className="text-sm text-muted">{j.location}</p>
            </div>
            <ul className="flex flex-col gap-3.5 border-l-2 border-line pl-6 sm:gap-4">
              {j.points.map((d) => (
                <li key={d} className="relative text-[15px] leading-[1.65] text-muted sm:text-base">
                  <span className="absolute top-2 -left-[31px] h-2.5 w-2.5 rounded-full bg-accent shadow-[0_0_0_4px_var(--surface)]" />
                  {d}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      {/* Education: 1 column on phones, 2 on small tablets, 3 on desktop */}
      <div className="mt-4 grid gap-4 sm:mt-5 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
        {education.map((e, i) => (
          <div
            key={e.title}
            className={`lift-card flex flex-col gap-1.5 rounded-2xl border border-line bg-surface px-5 py-5 sm:rounded-[20px] sm:px-[26px] sm:py-6 ${
              i === education.length - 1 && education.length % 2 === 1 ? "sm:col-span-2 lg:col-span-1" : ""
            }`}
          >
            <span className="font-mono text-[11px] text-muted sm:text-xs">{e.tag}</span>
            <span className="font-display text-base font-bold sm:text-[17px]">{e.title}</span>
            <span className="text-sm text-muted">{e.org}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
