"use client";

import { useState } from "react";
import { siteConfig, skillGroups } from "@/data/site";
import { EditorialReveal } from "./MotionProvider";

export function AboutSection() {
  const [activeGroupId, setActiveGroupId] = useState<string | null>(null);

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-t border-hairline bg-ivory py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1280px] px-6 md:px-10">
        {/* Section header */}
        <EditorialReveal>
          <div className="mb-12 flex flex-wrap items-baseline justify-between gap-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted">
              01 / About
            </p>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-slate-accent">
              Profile &amp; Capabilities
            </p>
          </div>

          <h2
            id="about-heading"
            className="font-editorial max-w-[22ch] text-[clamp(2rem,3.9vw,3.35rem)] leading-[1.12] tracking-[-0.025em] text-ink font-normal"
          >
            {siteConfig.about.pullQuote}
          </h2>
        </EditorialReveal>

        {/* Asymmetric editorial narrative & quick facts ledger */}
        <div className="mt-14 grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-12">
          <EditorialReveal delay={0.08} className="lg:col-span-7 space-y-6">
            {siteConfig.about.paragraphs.map((paragraph, idx) => (
              <p
                key={idx}
                className="max-w-[62ch] text-[16px] leading-[1.78] text-ink-secondary"
              >
                {paragraph}
              </p>
            ))}

            {/* Approach to building projects */}
            <div className="pt-8 border-t border-hairline">
              <p className="mb-6 font-mono text-[11px] uppercase tracking-[0.15em] text-ink-muted">
                How I approach building
              </p>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
                {siteConfig.about.approach.map((item) => (
                  <div key={item.step} className="space-y-2">
                    <span className="font-mono text-[11px] text-slate-accent">
                      {item.step}
                    </span>
                    <h3 className="font-editorial text-xl text-ink font-normal">
                      {item.title}
                    </h3>
                    <p className="text-[13.5px] leading-[1.6] text-ink-secondary">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </EditorialReveal>

          {/* Editorial margin facts */}
          <EditorialReveal delay={0.14} className="lg:col-span-5">
            <div className="border-t border-ink/20 bg-paper/55 px-6 py-7 sm:px-8">
              <p className="mb-5 font-mono text-[11px] uppercase tracking-[0.15em] text-ink-muted">
                Academic &amp; Quick Facts
              </p>
              <dl className="divide-y divide-hairline">
                {siteConfig.about.facts.map((fact) => (
                  <div key={fact.label} className="py-3.5 first:pt-0 last:pb-0">
                    <dt className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-ink-muted">
                      {fact.label}
                    </dt>
                    <dd className="mt-1 text-[14.5px] leading-[1.5] text-ink">
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="mt-7 flex flex-wrap gap-5 border-t border-hairline pt-5 text-[13px]">
                <a href="#experience" className="editorial-link text-ink">
                  View experience timeline
                </a>
                <a href="#research" className="editorial-link text-slate-accent">
                  Jump to research
                </a>
              </div>
            </div>
          </EditorialReveal>
        </div>

        {/* Organized Skills Matrix — typography-first, zero percentage bars */}
        <EditorialReveal delay={0.1} className="mt-24 pt-14 border-t border-hairline">
          <div className="mb-10 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-ink-muted">
                Technical Index
              </p>
              <h3 className="mt-2 font-editorial text-3xl tracking-[-0.02em] text-ink font-normal">
                Tools, languages &amp; disciplines
              </h3>
            </div>
            <p className="max-w-[42ch] text-[13.5px] leading-[1.55] text-ink-muted">
              Organized by area of practice rather than arbitrary proficiency scores. Hover or tap a row to inspect.
            </p>
          </div>

          <div className="divide-y divide-hairline border-y border-hairline">
            {skillGroups.map((group) => {
              const isHighlighted = activeGroupId === group.id;
              const isDimmed =
                activeGroupId !== null && activeGroupId !== group.id;

              return (
                <div
                  key={group.id}
                  onMouseEnter={() => setActiveGroupId(group.id)}
                  onMouseLeave={() => setActiveGroupId(null)}
                  onFocus={() => setActiveGroupId(group.id)}
                  onBlur={() => setActiveGroupId(null)}
                  tabIndex={0}
                  className={`grid grid-cols-1 gap-4 py-6 transition-all duration-300 md:grid-cols-12 md:items-baseline md:gap-8 cursor-default ${
                    isHighlighted
                      ? "bg-paper/65 px-3 -mx-3"
                      : isDimmed
                      ? "opacity-55"
                      : "opacity-100"
                  }`}
                >
                  <div className="md:col-span-4 flex items-baseline gap-4">
                    <span
                      className={`font-mono text-[11px] transition-colors ${
                        isHighlighted ? "text-slate-accent" : "text-ink-muted"
                      }`}
                    >
                      {group.code}
                    </span>
                    <div>
                      <h4 className="font-editorial text-[22px] leading-snug text-ink font-normal">
                        {group.title}
                      </h4>
                      <p className="mt-1 text-[12.5px] leading-[1.5] text-ink-muted">
                        {group.note}
                      </p>
                    </div>
                  </div>

                  <div className="md:col-span-8 flex flex-wrap gap-x-3 gap-y-2.5">
                    {group.items.map((skill) => (
                      <span
                        key={skill}
                        className={`inline-flex items-center border px-3 py-1 text-[13px] transition-colors ${
                          isHighlighted
                            ? "border-slate-accent/45 bg-slate-soft/60 text-ink"
                            : "border-hairline bg-ivory text-ink-secondary"
                        }`}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </EditorialReveal>
      </div>
    </section>
  );
}
