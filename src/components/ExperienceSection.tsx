import { experienceEntries } from "@/data/site";
import { EditorialReveal } from "./MotionProvider";

export function ExperienceSection() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="border-t border-hairline bg-ivory py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1280px] px-6 md:px-10">
        <EditorialReveal>
          <div className="mb-10 flex flex-wrap items-baseline justify-between gap-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted">
              04 / Experience
            </p>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-slate-accent">
              Internships · Startup Ecosystem · Open Source
            </p>
          </div>

          <h2
            id="experience-heading"
            className="font-editorial text-[clamp(2.1rem,3.9vw,3.3rem)] leading-[1.1] tracking-[-0.025em] text-ink font-normal"
          >
            Where I&apos;ve contributed
          </h2>
        </EditorialReveal>

        <div className="mt-14 divide-y divide-hairline border-y border-hairline">
          {experienceEntries.map((entry, idx) => (
            <EditorialReveal key={entry.id} delay={idx * 0.06}>
              <article className="grid grid-cols-1 gap-6 py-10 md:grid-cols-12 md:gap-10">
                {/* Left column: Index, Role Type, Editable Duration */}
                <div className="md:col-span-4 space-y-2">
                  <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
                    <span className="text-slate-accent">{entry.index}</span>
                    <span>{entry.type}</span>
                  </div>
                  <h3 className="font-editorial text-[28px] leading-tight text-ink font-normal">
                    {entry.organization}
                  </h3>
                  <p className="text-[14.5px] font-medium text-ink-secondary">
                    {entry.role}
                  </p>
                  <p
                    className={`pt-1 font-mono text-[11.5px] ${
                      entry.isDurationPlaceholder
                        ? "italic text-ink-muted"
                        : "text-ink-secondary"
                    }`}
                  >
                    {entry.duration}
                  </p>
                </div>

                {/* Right column: Responsibilities & stack */}
                <div className="md:col-span-8">
                  <p className="max-w-[62ch] text-[15.5px] leading-[1.7] text-ink-secondary">
                    {entry.summary}
                  </p>

                  <ul className="mt-5 space-y-2.5">
                    {entry.responsibilities.map((item, i) => (
                      <li
                        key={i}
                        className="flex items-baseline gap-3 text-[14.5px] leading-[1.6] text-ink-secondary"
                      >
                        <span
                          aria-hidden="true"
                          className="h-1 w-1 shrink-0 translate-y-[-2px] rounded-full bg-slate-accent"
                        />
                        <span
                          className={
                            item.startsWith("Placeholder:")
                              ? "italic text-ink-muted"
                              : ""
                          }
                        >
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {entry.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="border border-hairline bg-paper/65 px-2.5 py-1 font-mono text-[11px] text-ink-secondary"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            </EditorialReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
