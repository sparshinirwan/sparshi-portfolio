"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Mail,
} from "lucide-react";
import { siteConfig } from "@/data/site";
import { EditorialReveal } from "./MotionProvider";

export function ContactFooter() {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    if (!siteConfig.contact.email) return;
    try {
      await navigator.clipboard.writeText(siteConfig.contact.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  return (
    <footer
      id="contact"
      aria-labelledby="contact-heading"
      className="border-t border-hairline bg-ivory pt-24 pb-12 md:pt-32 md:pb-14"
    >
      <div className="mx-auto max-w-[1280px] px-6 md:px-10">
        <EditorialReveal>
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted">
            06 / Contact
          </p>

          <div className="mt-6 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <h2
                id="contact-heading"
                className="font-editorial text-[clamp(2.5rem,5.4vw,4.75rem)] leading-[1.03] tracking-[-0.03em] text-ink font-normal"
              >
                {siteConfig.contact.heading}
              </h2>
              <p className="mt-6 max-w-[44ch] text-[clamp(1.05rem,1.4vw,1.25rem)] leading-[1.55] font-light text-ink-secondary">
                {siteConfig.contact.subheading}
              </p>

              {/* Direct actions */}
              <div className="mt-10 flex flex-wrap items-center gap-4">
                {siteConfig.contact.email ? (
                  <>
                    <a
                      href={`mailto:${siteConfig.contact.email}`}
                      className="inline-flex items-center gap-2.5 bg-ink px-6 py-3.5 text-[14px] font-medium text-ivory transition-colors hover:bg-slate-accent"
                    >
                      <Mail className="h-4 w-4" />
                      <span>{siteConfig.contact.email}</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex items-center gap-2 border border-hairline-strong px-4 py-3.5 text-[13px] text-ink transition-colors hover:border-ink hover:bg-paper"
                    >
                      {copiedEmail ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-sage" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>Copy email</span>
                        </>
                      )}
                    </button>
                  </>
                ) : (
                  <div className="inline-flex items-center gap-2.5 border border-dashed border-hairline-strong bg-paper/70 px-5 py-3.5 text-[13px] text-ink-secondary">
                    <Mail className="h-4 w-4 text-slate-accent" />
                    <span className="font-mono text-[12px]">
                      {siteConfig.contact.emailPlaceholder}
                    </span>
                  </div>
                )}

                <a
                  href={siteConfig.contact.cvPath}
                  download={siteConfig.contact.cvDownloadName}
                  className="inline-flex items-center gap-2 border border-hairline-strong bg-transparent px-5 py-3.5 text-[14px] font-medium text-ink transition-colors hover:border-ink hover:bg-paper"
                >
                  <Download className="h-4 w-4" />
                  <span>Download CV</span>
                </a>
              </div>
            </div>

            {/* Social profiles rail */}
            <div className="lg:col-span-4 lg:border-l lg:border-hairline lg:pl-10">
              <p className="mb-4 font-mono text-[10.5px] uppercase tracking-[0.15em] text-ink-muted">
                Elsewhere
              </p>
              <ul className="divide-y divide-hairline border-y border-hairline">
                <li className="py-3.5 flex items-center justify-between">
                  {siteConfig.contact.githubUrl ? (
                    <a
                      href={siteConfig.contact.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex w-full items-center justify-between text-[14.5px] text-ink transition-colors hover:text-slate-accent"
                    >
                      <span>{siteConfig.contact.githubLabel}</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  ) : (
                    <div className="flex w-full items-center justify-between text-[13.5px] text-ink-muted">
                      <span>{siteConfig.contact.githubLabel}</span>
                      <span className="font-mono text-[10.5px] italic">
                        Add URL in site.ts
                      </span>
                    </div>
                  )}
                </li>
                <li className="py-3.5 flex items-center justify-between">
                  {siteConfig.contact.linkedinUrl ? (
                    <a
                      href={siteConfig.contact.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex w-full items-center justify-between text-[14.5px] text-ink transition-colors hover:text-slate-accent"
                    >
                      <span>{siteConfig.contact.linkedinLabel}</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  ) : (
                    <div className="flex w-full items-center justify-between text-[13.5px] text-ink-muted">
                      <span>{siteConfig.contact.linkedinLabel}</span>
                      <span className="font-mono text-[10.5px] italic">
                        Add URL in site.ts
                      </span>
                    </div>
                  )}
                </li>
                <li className="py-3.5 flex items-center justify-between">
                  <a
                    href={siteConfig.contact.cvPath}
                    download={siteConfig.contact.cvDownloadName}
                    className="flex w-full items-center justify-between text-[14.5px] text-ink transition-colors hover:text-slate-accent"
                  >
                    <span>Curriculum Vitae (PDF)</span>
                    <Download className="h-4 w-4" />
                  </a>
                </li>
              </ul>
              <p className="mt-3 text-[11.5px] text-ink-muted">
                {siteConfig.contact.cvNote}
              </p>
            </div>
          </div>
        </EditorialReveal>

        {/* Minimal colophon */}
        <div className="mt-20 flex flex-col gap-4 border-t border-hairline pt-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <Link
              href="#home"
              className="font-editorial text-xl tracking-[-0.04em] text-ink"
            >
              {siteConfig.monogram}
            </Link>
            <p className="text-[12.5px] text-ink-muted">
              © {new Date().getFullYear()} {siteConfig.name} · {siteConfig.location}
            </p>
          </div>

          <a
            href="#home"
            className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.13em] text-ink-secondary transition-colors hover:text-slate-accent"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
