"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BookOpen, Check, ChevronDown, Copy, ExternalLink } from "lucide-react";
import { researchPublication } from "@/data/site";
import { EditorialReveal } from "./MotionProvider";

export function ResearchSection() {
  const [showBibtex, setShowBibtex] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopyBibtex = async () => {
    try {
      await navigator.clipboard.writeText(researchPublication.bibtex);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="research"
      aria-labelledby="research-heading"
      className="border-t border-hairline bg-paper py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1280px] px-6 md:px-10">
        <EditorialReveal>
          <div className="mb-12 flex flex-wrap items-baseline justify-between gap-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted">
              03 / Research Archive
            </p>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-slate-accent">
              Peer-Reviewed Publication · {researchPublication.year}
            </p>
          </div>
        </EditorialReveal>

        {/* Editorial academic spread */}
        <EditorialReveal delay={0.08}>
          <article className="border-y border-ink/20 bg-ivory px-6 py-10 sm:px-10 md:px-14 md:py-14">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
              {/* Left archival metadata rail */}
              <div className="lg:col-span-4 flex flex-col justify-between gap-8 lg:border-r lg:border-hairline lg:pr-10">
                <div className="space-y-6">
                  <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-slate-accent">
                    <BookOpen className="h-3.5 w-3.5" />
                    <span>Springer Research Chapter</span>
                  </div>

                  <dl className="space-y-5 border-t border-hairline pt-6">
                    <div>
                      <dt className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-ink-muted">
                        Publication Venue
                      </dt>
                      <dd className="mt-1 text-[14.5px] font-medium text-ink">
                        {researchPublication.venue}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-ink-muted">
                        Series
                      </dt>
                      <dd className="mt-1 text-[14px] leading-[1.5] text-ink-secondary">
                        {researchPublication.series}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-ink-muted">
                        Year
                      </dt>
                      <dd className="mt-1 font-mono text-[14px] text-ink">
                        {researchPublication.year}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-ink-muted">
                        Research Area
                      </dt>
                      <dd className="mt-1 text-[13.5px] leading-[1.55] text-ink-secondary">
                        {researchPublication.area}
                      </dd>
                    </div>
                  </dl>
                </div>

                <p className="font-mono text-[10.5px] leading-[1.6] text-ink-muted">
                  Only verified publication records are listed in this archive.
                </p>
              </div>

              {/* Right manuscript abstract & citation */}
              <div className="lg:col-span-8 flex flex-col justify-between">
                <div>
                  <h2
                    id="research-heading"
                    className="font-editorial text-[clamp(1.85rem,3.3vw,2.9rem)] leading-[1.14] tracking-[-0.02em] text-ink font-normal"
                  >
                    “{researchPublication.title}”
                  </h2>

                  <p className="mt-4 text-[14.5px] text-ink-secondary">
                    {researchPublication.authors}
                  </p>
                  <p className="mt-1 text-[12px] italic text-ink-muted">
                    {researchPublication.authorsNote}
                  </p>

                  <div className="mt-8 border-t border-hairline pt-7">
                    <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
                      Abstract / Summary
                    </h3>
                    <p className="mt-3 max-w-[64ch] text-[15.5px] leading-[1.8] text-ink-secondary">
                      {researchPublication.summary}
                    </p>
                  </div>

                  <div className="mt-7">
                    <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
                      Core Themes Examined
                    </h3>
                    <ul className="mt-3 space-y-2.5">
                      {researchPublication.keyThemes.map((theme, idx) => (
                        <li
                          key={idx}
                          className="flex items-baseline gap-3 text-[14.5px] leading-[1.6] text-ink-secondary"
                        >
                          <span className="font-mono text-[11px] text-slate-accent">
                            0{idx + 1}
                          </span>
                          <span>{theme}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Publication actions */}
                <div className="mt-10 border-t border-hairline pt-6">
                  <div className="flex flex-wrap items-center gap-4">
                    {researchPublication.publicationUrl ? (
                      <a
                        href={researchPublication.publicationUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 bg-ink px-5 py-2.5 text-[13.5px] font-medium text-ivory transition-colors hover:bg-slate-accent"
                      >
                        <span>Open publication</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    ) : (
                      <span className="inline-flex items-center gap-2 border border-dashed border-hairline-strong bg-paper/60 px-4 py-2.5 font-mono text-[11.5px] text-ink-secondary">
                        DOI pending — {researchPublication.doiPlaceholder}
                      </span>
                    )}

                    <button
                      type="button"
                      onClick={() => setShowBibtex((prev) => !prev)}
                      aria-expanded={showBibtex}
                      className="inline-flex items-center gap-2 border border-hairline-strong px-4 py-2.5 text-[13px] font-medium text-ink transition-colors hover:border-ink hover:bg-paper"
                    >
                      <span>Citation (BibTeX)</span>
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform duration-200 ${
                          showBibtex ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                  </div>

                  <AnimatePresence initial={false}>
                    {showBibtex && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="mt-4 border border-hairline bg-[#1E2226] p-4 text-[#EDEAE2]">
                          <div className="mb-3 flex items-center justify-between">
                            <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#9EA8B2]">
                              BibTeX Entry
                            </span>
                            <button
                              type="button"
                              onClick={handleCopyBibtex}
                              className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#D8D4CC] transition-colors hover:text-white"
                            >
                              {copied ? (
                                <>
                                  <Check className="h-3.5 w-3.5 text-[#8BC2A0]" />
                                  <span>Copied</span>
                                </>
                              ) : (
                                <>
                                  <Copy className="h-3.5 w-3.5" />
                                  <span>Copy</span>
                                </>
                              )}
                            </button>
                          </div>
                          <pre className="overflow-x-auto font-mono text-[12px] leading-[1.65] text-[#DDD9D0]">
                            <code>{researchPublication.bibtex}</code>
                          </pre>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </article>
        </EditorialReveal>
      </div>
    </section>
  );
}
