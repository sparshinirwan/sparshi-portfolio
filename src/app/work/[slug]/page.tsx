import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";

function GitHubMark({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
    </svg>
  );
}
import { ContactFooter } from "@/components/ContactFooter";
import {
  EditorialReveal,
  MotionProvider,
  ScrollProgressRule,
} from "@/components/MotionProvider";
import { Navbar } from "@/components/Navbar";
import { ProjectPlate } from "@/components/ProjectPlate";
import { projects } from "@/data/site";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return { title: "Project Not Found" };

  return {
    title: `${project.title} — ${project.subtitle}`,
    description: project.shortDescription,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const currentIndex = projects.findIndex((p) => p.slug === slug);

  if (currentIndex === -1) {
    notFound();
  }

  const project = projects[currentIndex];
  const nextProject = projects[(currentIndex + 1) % projects.length];

  return (
    <MotionProvider>
      <ScrollProgressRule />
      <Navbar />
      <main id="main-content" className="pt-28 pb-20 md:pt-36">
        <div className="mx-auto max-w-[1160px] px-6 md:px-10">
          {/* Return to gallery */}
          <EditorialReveal>
            <Link
              href="/#work"
              className="editorial-link text-[13px] text-ink-secondary transition-colors hover:text-ink"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back to Selected Work</span>
            </Link>

            <div className="mt-10 flex flex-wrap items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.15em] text-ink-muted">
              <span>
                {project.index} / {project.category}
              </span>
              <span>{project.status}</span>
            </div>

            <h1 className="mt-4 font-editorial text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.04] tracking-[-0.03em] text-ink font-normal">
              {project.title}
            </h1>
            <p className="mt-3 font-editorial italic text-[clamp(1.25rem,2.2vw,1.75rem)] text-slate-accent">
              {project.subtitle}
            </p>
            <p className="mt-6 max-w-[62ch] text-[17px] leading-[1.68] text-ink-secondary">
              {project.shortDescription}
            </p>

            {/* Primary action bar */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              {project.githubUrl ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-ink px-5 py-2.5 text-[13.5px] font-medium text-ivory transition-colors hover:bg-slate-accent"
                >
                  <GitHubMark className="h-4 w-4" />
                  <span>View on GitHub</span>
                </a>
              ) : (
                <span className="inline-flex items-center gap-2 border border-dashed border-hairline-strong bg-paper/70 px-4 py-2.5 font-mono text-[11.5px] text-ink-secondary">
                  <GitHubMark className="h-3.5 w-3.5 text-slate-accent" />
                  <span>{project.githubNote}</span>
                </span>
              )}

              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-hairline-strong px-5 py-2.5 text-[13.5px] font-medium text-ink transition-colors hover:border-ink hover:bg-paper"
                >
                  <ExternalLink className="h-4 w-4" />
                  <span>Open live project</span>
                </a>
              ) : (
                <span className="inline-flex items-center gap-2 border border-hairline bg-ivory px-4 py-2.5 font-mono text-[11px] text-ink-muted">
                  {project.liveNote}
                </span>
              )}
            </div>
          </EditorialReveal>

          {/* Visual Plate */}
          <EditorialReveal delay={0.1} className="mt-12">
            <div className="overflow-hidden border border-hairline">
              <div className="min-h-[300px] sm:min-h-[380px]">
                <ProjectPlate variant={project.plateVariant} />
              </div>
            </div>
            <p className="mt-3 font-mono text-[11px] leading-[1.6] text-ink-muted">
              {project.mediaNote}
            </p>
          </EditorialReveal>

          {/* Case study details */}
          <div className="mt-16 grid grid-cols-1 gap-12 border-t border-hairline pt-12 lg:grid-cols-12">
            <EditorialReveal delay={0.08} className="lg:col-span-8 space-y-12">
              <section aria-labelledby="problem-heading">
                <h2
                  id="problem-heading"
                  className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted"
                >
                  01 / Problem Being Addressed
                </h2>
                <p className="mt-4 text-[16px] leading-[1.78] text-ink-secondary">
                  {project.problem}
                </p>
              </section>

              <section aria-labelledby="contribution-heading">
                <h2
                  id="contribution-heading"
                  className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted"
                >
                  02 / My Contribution
                </h2>
                <p className="mt-4 text-[16px] leading-[1.78] text-ink-secondary">
                  {project.contribution}
                </p>
              </section>

              <section aria-labelledby="implementation-heading">
                <h2
                  id="implementation-heading"
                  className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted"
                >
                  03 / Implementation &amp; Technical Notes
                </h2>
                <ul className="mt-5 space-y-3">
                  {project.implementationNotes.map((note, i) => (
                    <li
                      key={i}
                      className="flex items-baseline gap-3 text-[15.5px] leading-[1.68] text-ink-secondary"
                    >
                      <span className="font-mono text-[11px] text-slate-accent">
                        0{i + 1}
                      </span>
                      <span>{note}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-7 border-l-2 border-slate-accent bg-paper/75 px-5 py-4">
                  <p className="font-mono text-[10.5px] uppercase tracking-[0.13em] text-slate-accent">
                    Editable Technical Detail Slot
                  </p>
                  <p className="mt-1.5 text-[13.5px] leading-[1.6] text-ink-secondary">
                    {project.technicalDecisionsPlaceholder}
                  </p>
                </div>
              </section>
            </EditorialReveal>

            {/* Metadata rail */}
            <EditorialReveal delay={0.14} className="lg:col-span-4">
              <div className="border-t border-ink/20 bg-paper/55 px-6 py-7 space-y-7">
                <div>
                  <h3 className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-ink-muted">
                    Category
                  </h3>
                  <p className="mt-1.5 text-[14.5px] text-ink">
                    {project.category}
                  </p>
                </div>

                <div className="border-t border-hairline pt-5">
                  <h3 className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-ink-muted">
                    Technologies Used
                  </h3>
                  <div className="mt-3 flex flex-wrap gap-2">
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

                {project.internalResearchLink && (
                  <div className="border-t border-hairline pt-5">
                    <h3 className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-ink-muted">
                      Related Publication
                    </h3>
                    <Link
                      href="/#research"
                      className="editorial-link mt-2 text-[13.5px] text-slate-accent"
                    >
                      Open Springer Research Archive
                    </Link>
                  </div>
                )}

                <div className="border-t border-hairline pt-5">
                  <h3 className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-ink-muted">
                    Factual Accuracy
                  </h3>
                  <p className="mt-1.5 text-[12.5px] leading-[1.6] text-ink-muted">
                    No fabricated screenshots, user counts, or synthetic model accuracy metrics are included on this page.
                  </p>
                </div>
              </div>
            </EditorialReveal>
          </div>

          {/* Next project navigation */}
          <div className="mt-20 border-t border-hairline pt-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-ink-muted">
                Next Project
              </p>
              <Link
                href={`/work/${nextProject.slug}`}
                className="group mt-2 inline-flex items-baseline gap-3 font-editorial text-3xl text-ink transition-colors hover:text-slate-accent"
              >
                <span>{nextProject.title}</span>
                <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>

            <Link
              href="/#work"
              className="editorial-link text-[13.5px] text-ink-secondary hover:text-ink"
            >
              All Selected Work
            </Link>
          </div>
        </div>
      </main>
      <ContactFooter />
    </MotionProvider>
  );
}
