import { flow, otherSkills, primarySkill } from "@/data/portfolio";
import { card, Eyebrow, H2, section, Tag } from "./SectionHeading";

const kw = "text-[#C792EA]";
const fn = "text-[#82AAFF]";
const str = "text-[#F2A93B]";
const cm = "text-[#6B7383]";

function CodeCard() {
  return (
    <div className="lift-card flex min-w-0 flex-col overflow-hidden rounded-2xl border border-code-line bg-night text-[#D7DCE5] sm:rounded-3xl">
      <div className="flex items-center gap-2 border-b border-[#1F232C] px-4 py-3 sm:px-[18px] sm:py-3.5">
        <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]" />
        <span className="ml-2.5 truncate font-mono text-xs text-[#8B93A1]">LeaveController.cs</span>
      </div>
      <pre className="overflow-x-auto px-4 py-5 font-mono text-[11.5px] leading-[1.75] whitespace-pre sm:px-6 sm:py-[22px] sm:text-[13px]">
        <span className={cm}>{"// GET api/leave/balance/{employeeId}"}</span>
        {"\n"}
        <span className={kw}>public async</span> Task&lt;IActionResult&gt; <span className={fn}>GetBalance</span>(
        <span className={kw}>int</span> employeeId)
        {"\n{\n  "}
        <span className={kw}>var</span> balance = <span className={kw}>await</span> _db.LeaveBalances
        {"\n    ."}
        <span className={fn}>FromSqlInterpolated</span>(
        <span className={str}>{"$\"EXEC usp_GetLeaveBalance {employeeId}\""}</span>)
        {"\n    ."}
        <span className={fn}>AsNoTracking</span>()
        {"\n    ."}
        <span className={fn}>ToListAsync</span>();
        {"\n\n  "}
        <span className={kw}>return</span> <span className={fn}>Ok</span>(balance);
        {"\n}"}
      </pre>
    </div>
  );
}

export default function Expertise() {
  return (
    <section id="expertise" className={section}>
      <Eyebrow>01 / Expertise</Eyebrow>
      <H2 className="mb-8 max-w-[820px] sm:mb-12">
        Backend depth, frontend care, and{" "}
        <span className="serif-accent text-muted">the database</span> in between.
      </H2>

      <div className="grid gap-4 sm:gap-5 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
        {/* Primary skill */}
        <div className={`${card} flex flex-col gap-4`}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-xs text-muted">{primarySkill.label}</span>
            <span className="rounded-full bg-accent px-2.5 py-[5px] text-[10px] font-bold tracking-[0.08em] text-ink sm:text-[11px]">
              {primarySkill.badge}
            </span>
          </div>
          <h3 className="font-display text-2xl font-extrabold tracking-[-0.03em] sm:text-[28px]">
            {primarySkill.title}
          </h3>
          <p className="text-[15px] leading-[1.7] text-muted sm:text-base">{primarySkill.text}</p>
          <div className="mt-auto flex flex-wrap gap-2">
            {primarySkill.tags.map((t) => (
              <Tag key={t}>{t}</Tag>
            ))}
          </div>
        </div>

        <CodeCard />

        {/* Flow */}
        <div className={`${card} flex flex-col gap-5 sm:gap-6 lg:col-span-2`}>
          <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
            <h3 className="font-display text-xl font-extrabold tracking-[-0.03em] sm:text-2xl">{flow.title}</h3>
            <span className="font-mono text-[11px] text-muted sm:text-xs">{flow.caption}</span>
          </div>
          <ol className="flex flex-col gap-2 md:flex-row md:items-stretch md:gap-3">
            {flow.steps.map((f, i) => (
              <li key={f.step} className="flex flex-1 flex-col items-stretch gap-2 md:flex-row md:items-center md:gap-3">
                <div className="flex flex-1 flex-col gap-1.5 rounded-2xl border border-line bg-surface-2 px-5 py-4 sm:py-[18px]">
                  <span className="font-mono text-xs text-accent-text">{f.step}</span>
                  <span className="font-display text-lg font-bold">{f.title}</span>
                  <span className="text-sm leading-[1.55] text-muted">{f.text}</span>
                </div>
                {i < flow.steps.length - 1 && (
                  <span aria-hidden className="self-center text-xl text-accent-text max-md:rotate-90">
                    →
                  </span>
                )}
              </li>
            ))}
          </ol>
        </div>
      </div>

      {/* Other skills: 1 column on phones, 2 on tablets, 3 on desktop */}
      <div className="mt-4 grid gap-4 sm:mt-5 sm:gap-5 md:grid-cols-2 lg:grid-cols-3">
        {otherSkills.map((k, i) => (
          <div
            key={k.title}
            className={`${card} flex flex-col gap-3.5 ${
              i === otherSkills.length - 1 && otherSkills.length % 2 === 1 ? "md:col-span-2 lg:col-span-1" : ""
            }`}
          >
            <span className="font-mono text-xs text-muted">{k.label}</span>
            <h3 className="font-display text-xl font-extrabold tracking-[-0.03em] sm:text-2xl">{k.title}</h3>
            <p className="text-[15px] leading-[1.7] text-muted">{k.text}</p>
            <div className="mt-auto flex flex-wrap gap-2">
              {k.tags.map((t) => (
                <Tag key={t}>{t}</Tag>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
