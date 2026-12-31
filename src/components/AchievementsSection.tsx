import { ArrowUpRight } from "lucide-react";
import { achievementEntries } from "@/data/site";
import { EditorialReveal } from "./MotionProvider";

export function AchievementsSection() {
  return (
    <section
      id="achievements"
      aria-labelledby="achievements-heading"
      className="border-t border-hairline bg-paper/65 py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1280px] px-6 md:px-10">
        <EditorialReveal>
          <div className="mb-10 flex flex-wrap items-baseline justify-between gap-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted">
              05 / Achievements
            </p>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-slate-accent">
              Academic &amp; Recognition Ledger
            </p>
          </div>

          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <h2
              id="achievements-heading"
              className="font-editorial text-[clamp(2.1rem,3.9vw,3.3rem)] leading-[1.1] tracking-[-0.025em] text-ink font-normal"
            >
              Milestones &amp; recognition
            </h2>
            <p className="max-w-[40ch] text-[13.5px] leading-[1.6] text-ink-muted">
              Selected verified academic, competition, and research milestones — without inflated badges.
            </p>
          </div>
        </EditorialReveal>

        <div className="mt-14 divide-y divide-hairline-strong/60 border-y border-hairline-strong/60">
          {achievementEntries.map((item, idx) => (
            <EditorialReveal key={item.id} delay={idx * 0.05}>
              <div className="grid grid-cols-1 gap-4 py-8 md:grid-cols-12 md:items-baseline md:gap-8">
                <div className="md:col-span-3 flex items-baseline gap-4">
                  <span className="font-mono text-[11px] text-ink-muted">
                    {item.index}
                  </span>
                  <span className="font-editorial text-[22px] text-slate-accent font-normal">
                    {item.label}
                  </span>
                </div>

                <div className="md:col-span-6 space-y-2">
                  <h3 className="font-editorial text-[24px] leading-snug text-ink font-normal">
                    {item.title}
                  </h3>
                  <p
                    className={`max-w-[58ch] text-[14.5px] leading-[1.68] ${
                      item.description.startsWith("Placeholder:")
                        ? "italic text-ink-muted"
                        : "text-ink-secondary"
                    }`}
                  >
                    {item.description}
                  </p>
                </div>

                <div className="md:col-span-3 flex flex-col items-start md:items-end md:text-right gap-2">
                  <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
                    {item.yearOrTerm}
                  </span>
                  {item.evidenceUrl ? (
                    <a
                      href={item.evidenceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="editorial-link text-[13px] text-ink"
                    >
                      <span>View proof</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  ) : item.relatedHref ? (
                    <a
                      href={item.relatedHref}
                      className="editorial-link text-[13px] text-slate-accent"
                    >
                      <span>Open archive</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  ) : (
                    <span className="font-mono text-[10.5px] italic text-ink-muted">
                      {item.evidenceNote}
                    </span>
                  )}
                </div>
              </div>
            </EditorialReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
