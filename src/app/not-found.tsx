import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-ivory px-6 text-center">
      <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted">
        404 / Page Not Found
      </p>
      <h1 className="mt-4 font-editorial text-5xl tracking-[-0.025em] text-ink font-normal">
        This page isn&apos;t in the archive.
      </h1>
      <p className="mt-4 max-w-[42ch] text-[15px] leading-[1.65] text-ink-secondary">
        The link you followed may have moved or been renamed. Head back to explore my selected work and research.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center gap-2 bg-ink px-5 py-2.5 text-[13.5px] font-medium text-ivory transition-colors hover:bg-slate-accent"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Return home</span>
      </Link>
    </main>
  );
}
