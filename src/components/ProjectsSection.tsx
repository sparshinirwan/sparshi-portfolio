"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import {
  projectCategories,
  projects,
  type ProjectCategory,
} from "@/data/site";
import { EditorialReveal } from "./MotionProvider";
import { ProjectPlate } from "./ProjectPlate";

export function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] =
    useState<ProjectCategory>("All");

  const filteredProjects =
    selectedCategory === "All"
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="border-t border-hairline bg-ivory py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1280px] px-6 md:px-10">
        {/* Section header & filters */}
        <EditorialReveal>
          <div className="mb-10 flex flex-wrap items-baseline justify-between gap-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted">
              02 / Selected Work
            </p>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-slate-accent">
              {filteredProjects.length}{" "}
              {filteredProjects.length === 1 ? "Project" : "Projects"}
            </p>
          </div>

          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <h2
              id="work-heading"
              className="font-editorial text-[clamp(2.2rem,4.2vw,3.6rem)] leading-[1.08] tracking-[-0.025em] text-ink font-normal"
            >
              Projects &amp; experiments
            </h2>

            {/* Category filter tabs */}
            <div
              role="tablist"
              aria-label="Filter projects by category"
              className="flex flex-wrap items-center gap-x-5 gap-y-2 border-b border-hairline pb-2"
            >
              {projectCategories.map((category) => {
                const isActive = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedCategory(category)}
                    className={`relative pb-2 text-[13px] transition-colors whitespace-nowrap ${
                      isActive
                        ? "text-ink font-medium"
                        : "text-ink-muted hover:text-ink"
                    }`}
                  >
                    {category}
                    {isActive && (
                      <motion.span
                        layoutId="work-filter-underline"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 32,
                        }}
                        className="absolute inset-x-0 -bottom-[9px] h-[2px] bg-slate-accent"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <p className="mt-5 max-w-[60ch] text-[13.5px] leading-[1.6] text-ink-muted">
            Each entry opens a dedicated case study with problem framing, implementation notes, and editable repository slots. Plates display conceptual schematics where real screenshots are pending.
          </p>
        </EditorialReveal>

        {/* Visually varied editorial showcase */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedCategory}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="mt-14 space-y-16"
          >
            {filteredProjects.map((project, idx) => {
              const isFeatured =
                selectedCategory === "All" && Boolean(project.featured);
              const isReverse = idx % 2 === 1;

              if (isFeatured) {
                return (
                  <article
                    key={project.id}
                    className="group border border-hairline bg-paper/45 transition-colors hover:border-hairline-strong"
                  >
                    <Link
                      href={`/work/${project.slug}`}
                      className="grid grid-cols-1 lg:grid-cols-12"
                    >
                      <div className="lg:col-span-7 border-b border-hairline lg:border-b-0 lg:border-r">
                        <ProjectPlate variant={project.plateVariant} />
                      </div>

                      <div className="lg:col-span-5 flex flex-col justify-between p-7 sm:p-10">
                        <div>
                          <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
                            <span>
                              {project.index} / Featured
                            </span>
                            <span>{project.yearLabel}</span>
                          </div>

                          <h3 className="mt-6 font-editorial text-[clamp(2rem,3vw,2.75rem)] leading-[1.08] tracking-[-0.025em] text-ink font-normal transition-colors group-hover:text-slate-accent">
                            {project.title}
                          </h3>
                          <p className="mt-2 font-editorial italic text-xl text-ink-secondary">
                            {project.subtitle}
                          </p>

                          <p className="mt-5 text-[15px] leading-[1.7] text-ink-secondary">
                            {project.shortDescription}
                          </p>

                          <div className="mt-6 flex flex-wrap gap-2">
                            {project.technologies.map((tech) => (
                              <span
                                key={tech}
                                className="border border-hairline bg-ivory px-2.5 py-1 font-mono text-[11px] text-ink-secondary"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="mt-10 flex items-center justify-between border-t border-hairline pt-5">
                          <span className="inline-flex items-center gap-2 text-[13.5px] font-medium text-ink transition-colors group-hover:text-slate-accent">
                            Read case study
                            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                          </span>
                          <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-ink-muted">
                            {project.status}
                          </span>
                        </div>
                      </div>
                    </Link>
                  </article>
                );
              }

              return (
                <article
                  key={project.id}
                  className="group border-t border-hairline pt-12"
                >
                  <Link
                    href={`/work/${project.slug}`}
                    className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12"
                  >
                    <div
                      className={`lg:col-span-6 overflow-hidden border border-hairline transition-colors group-hover:border-hairline-strong ${
                        isReverse ? "lg:order-2" : "lg:order-1"
                      }`}
                    >
                      <ProjectPlate variant={project.plateVariant} compact />
                    </div>

                    <div
                      className={`lg:col-span-6 flex flex-col justify-between ${
                        isReverse ? "lg:order-1" : "lg:order-2"
                      }`}
                    >
                      <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
                        <span>
                          {project.index} / {project.category}
                        </span>
                        <span>{project.status}</span>
                      </div>

                      <h3 className="mt-4 font-editorial text-[clamp(1.75rem,2.7vw,2.45rem)] leading-[1.12] tracking-[-0.02em] text-ink font-normal transition-colors group-hover:text-slate-accent">
                        {project.title}
                      </h3>
                      <p className="mt-1.5 font-editorial italic text-lg text-ink-secondary">
                        {project.subtitle}
                      </p>

                      <p className="mt-4 max-w-[52ch] text-[15px] leading-[1.7] text-ink-secondary">
                        {project.shortDescription}
                      </p>

                      <div className="mt-5 flex flex-wrap gap-2">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="border border-hairline bg-paper/60 px-2.5 py-1 font-mono text-[11px] text-ink-secondary"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="mt-7 flex items-center gap-6">
                        <span className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-ink transition-colors group-hover:text-slate-accent">
                          Open project view
                          <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </span>
                        {project.internalResearchLink && (
                          <span className="font-mono text-[11px] text-slate-accent">
                            Linked with Research Archive
                          </span>
                        )}
                      </div>
                    </div>
                  </Link>
                </article>
              );
            })}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
