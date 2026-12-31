"use client";

import { motion } from "framer-motion";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/data/site";
import { InteractivePortrait } from "./InteractivePortrait";

export function HeroSection() {
  return (
    <section
      id="home"
      aria-label="Introduction"
      className="hero-canvas relative flex min-h-[100svh] flex-col justify-between pt-16"
    >
      {/* Main 3-column editorial poster — balanced around the larger untouched portrait */}
      <div className="mx-auto flex w-full max-w-[1440px] flex-1 items-end px-6 pt-8 md:px-10 lg:px-12 lg:pt-6">
        <div className="grid w-full grid-cols-1 items-end gap-8 lg:grid-cols-[minmax(220px,0.85fr)_minmax(480px,752px)_minmax(210px,0.85fr)] lg:gap-4 xl:gap-6">
          {/* LEFT SIDE: Expressive editorial typography */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex flex-col justify-center self-center pb-2 lg:-mr-10 lg:pb-16"
          >
            <h1 className="font-editorial text-[clamp(2.25rem,3.6vw,3.45rem)] leading-[0.98] tracking-[-0.03em] text-ink font-normal uppercase">
              <span className="block transition-transform duration-300 hover:translate-x-1">
                Building
              </span>
              <span className="block italic text-slate-accent transition-transform duration-300 hover:translate-x-1">
                ideas
              </span>
              <span className="block transition-transform duration-300 hover:translate-x-1">
                that move
              </span>
              <span className="block transition-transform duration-300 hover:translate-x-1">
                beyond
              </span>
              <span className="block transition-transform duration-300 hover:translate-x-1">
                the screen.
              </span>
            </h1>

            <p className="mt-6 font-mono text-[10.5px] uppercase tracking-[0.18em] text-ink-muted">
              AI &nbsp;/&nbsp; SOFTWARE &nbsp;/&nbsp; RESEARCH
            </p>
          </motion.div>

          {/* CENTRE: Dominant, untouched full-resolution portrait seamlessly blended into #212626 */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.8,
              delay: 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="order-first w-full lg:order-none lg:self-end"
          >
            <InteractivePortrait />
          </motion.div>

          {/* RIGHT SIDE: Personal intro + tasteful SEE MY WORK link */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.72,
              delay: 0.14,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative z-10 flex flex-col items-start justify-center self-center pb-8 lg:-ml-10 lg:items-end lg:pb-16 lg:text-right"
          >
            <p className="max-w-[28ch] text-[clamp(0.98rem,1.18vw,1.12rem)] leading-[1.68] font-light text-ink-secondary">
              Hi, I&apos;m Sparshi. I enjoy building technology, exploring ideas
              and turning experiments into real projects.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-6 lg:justify-end">
              <a
                href="#work"
                className="group inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-ink border-b border-ink pb-1 transition-colors hover:border-slate-accent hover:text-slate-accent"
              >
                <span>See my work</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            </div>

            <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
              {siteConfig.location} · B.Tech AI &amp; DS
            </p>
          </motion.div>
        </div>
      </div>

      {/* BOTTOM BAR: Social links + subtle scroll prompt along hairline rule */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.7, delay: 0.32 }}
        className="w-full border-t border-hairline bg-ivory"
      >
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-4 px-6 py-4 md:px-10 lg:px-12">
          <div className="flex flex-wrap items-center gap-6 font-mono text-[11px] uppercase tracking-[0.15em]">
            {siteConfig.contact.githubUrl ? (
              <a
                href={siteConfig.contact.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-ink-secondary transition-colors hover:text-ink"
              >
                <span>GitHub</span>
                <ArrowUpRight className="h-3 w-3" />
              </a>
            ) : (
              <a
                href="#contact"
                className="text-ink-muted transition-colors hover:text-ink"
              >
                GitHub
              </a>
            )}

            {siteConfig.contact.linkedinUrl ? (
              <a
                href={siteConfig.contact.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-ink-secondary transition-colors hover:text-ink"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="h-3 w-3" />
              </a>
            ) : (
              <a
                href="#contact"
                className="text-ink-muted transition-colors hover:text-ink"
              >
                LinkedIn
              </a>
            )}

            {siteConfig.contact.email ? (
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="text-ink-secondary transition-colors hover:text-ink"
              >
                Email
              </a>
            ) : (
              <a
                href="#contact"
                className="text-ink-muted transition-colors hover:text-ink"
              >
                Email
              </a>
            )}

            <a
              href={siteConfig.contact.cvPath}
              download={siteConfig.contact.cvDownloadName}
              className="text-ink-muted transition-colors hover:text-slate-accent"
            >
              CV
            </a>
          </div>

          <a
            href="#about"
            className="group inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted transition-colors hover:text-ink"
          >
            <span>Scroll to explore</span>
            <motion.span
              animate={{ y: [0, 3, 0] }}
              transition={{
                duration: 2.2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <ArrowDown className="h-3.5 w-3.5" />
            </motion.span>
          </a>
        </div>
      </motion.div>
    </section>
  );
}
