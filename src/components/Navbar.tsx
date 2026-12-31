"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { siteConfig } from "@/data/site";

const HEADER_NAV = [
  { id: "home", label: "HOME" },
  { id: "about", label: "ABOUT" },
  { id: "work", label: "WORK" },
  { id: "research", label: "RESEARCH" },
  { id: "contact", label: "CONTACT" },
];

function LiveClock() {
  const [time, setTime] = useState<string>("--:--:-- IST");

  useEffect(() => {
    const format = () => {
      try {
        const now = new Date();
        const formatted = new Intl.DateTimeFormat("en-GB", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
        }).format(now);
        setTime(`${formatted} IST`);
      } catch {
        setTime(new Date().toTimeString().slice(0, 8));
      }
    };

    format();
    const id = setInterval(format, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <span
      aria-label="Current local time in New Delhi, India"
      className="font-mono text-[11px] tabular-nums tracking-[0.14em] text-ink-muted"
    >
      {time}
    </span>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [activeId, setActiveId] = useState<string>("home");
  const currentActiveId = isHome ? activeId : "work";
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!isHome) return;

    const sectionIds = HEADER_NAV.map((n) => n.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0.1, 0.25, 0.5, 0.75],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [isHome]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const getHref = (id: string) => (isHome ? `#${id}` : `/#${id}`);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-colors duration-300 ${
          scrolled
            ? "bg-ivory/92 backdrop-blur-md border-b border-hairline"
            : "bg-ivory/80 backdrop-blur-xs border-b border-hairline/60"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-6 md:px-10 lg:px-12">
          {/* Left: Full name wordmark */}
          <Link
            href={isHome ? "#home" : "/"}
            onClick={() => setMobileOpen(false)}
            className="text-[12px] font-semibold uppercase tracking-[0.2em] text-ink transition-colors hover:text-slate-accent whitespace-nowrap"
          >
            {siteConfig.name.toUpperCase()}.
          </Link>

          {/* Center: Minimal live IST clock */}
          <div className="hidden lg:flex items-center gap-2.5">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-sage"
            />
            <LiveClock />
          </div>

          {/* Right: Minimal uppercase navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-2"
          >
            {HEADER_NAV.map((item, idx) => {
              const isActive = currentActiveId === item.id;
              return (
                <span key={item.id} className="inline-flex items-center">
                  {idx > 0 && (
                    <span
                      aria-hidden="true"
                      className="mx-2.5 text-[11px] text-hairline-strong"
                    >
                      /
                    </span>
                  )}
                  <Link
                    href={getHref(item.id)}
                    onClick={() => {
                      if (isHome) setActiveId(item.id);
                    }}
                    aria-current={isActive ? "page" : undefined}
                    className={`relative py-1 font-mono text-[11px] tracking-[0.14em] transition-colors ${
                      isActive
                        ? "text-ink font-medium"
                        : "text-ink-muted hover:text-ink"
                    }`}
                  >
                    {item.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-underline"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 32,
                        }}
                        className="absolute inset-x-0 -bottom-[2px] h-[1.5px] bg-ink"
                      />
                    )}
                  </Link>
                </span>
              );
            })}
          </nav>

          {/* Mobile: compact live clock + menu toggle */}
          <div className="flex items-center gap-3 md:hidden">
            <LiveClock />
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              className="inline-flex items-center justify-center border border-hairline p-2 text-ink transition-colors hover:border-ink"
            >
              {mobileOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-30 flex flex-col justify-between bg-ivory px-6 pt-24 pb-10 md:hidden"
          >
            <nav
              aria-label="Mobile navigation"
              className="flex flex-col divide-y divide-hairline border-y border-hairline"
            >
              {siteConfig.navigation.map((item, idx) => {
                const isActive = currentActiveId === item.id;
                return (
                  <Link
                    key={item.id}
                    href={getHref(item.id)}
                    onClick={() => {
                      if (isHome) setActiveId(item.id);
                      setMobileOpen(false);
                    }}
                    className={`flex items-baseline justify-between py-4 transition-colors ${
                      isActive ? "text-slate-accent" : "text-ink"
                    }`}
                  >
                    <span className="font-editorial text-3xl tracking-[-0.02em]">
                      {item.label}
                    </span>
                    <span className="font-mono text-xs text-ink-muted">
                      0{idx + 1}
                    </span>
                  </Link>
                );
              })}
            </nav>

            <div className="space-y-2 text-sm text-ink-secondary">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
                {siteConfig.location}
              </p>
              <a
                href={siteConfig.contact.cvPath}
                download={siteConfig.contact.cvDownloadName}
                className="editorial-link text-ink font-medium"
              >
                Download CV (PDF)
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
