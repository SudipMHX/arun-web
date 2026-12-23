import Link from "next/link";
import { ArrowLeft, BookOpen, Home } from "lucide-react";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-3xl flex-col items-center justify-center px-4 py-28 text-center">
      <span className="rounded-full border border-orange-500/25 bg-orange-500/10 px-3 py-1 font-mono text-xs font-semibold text-accent">
        404 — Page Not Found
      </span>
      <h1 className="mt-5 font-display text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
        We couldn&apos;t find that page.
      </h1>
      <p className="mt-4 max-w-lg text-base text-secondary">
        The link may have moved or been mistyped. Jump back to the Arun home
        page or browse our documentation hub.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 px-5 py-2.5 text-sm font-semibold text-white shadow-sm"
        >
          <Home className="h-4 w-4" aria-hidden="true" />
          Back to Home
        </Link>
        <Link
          href="/documentation"
          className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface-elevated px-5 py-2.5 text-sm font-medium text-foreground hover:border-border-strong"
        >
          <BookOpen className="h-4 w-4" aria-hidden="true" />
          Documentation
        </Link>
        <Link
          href="/support"
          className="inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium text-secondary hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Support
        </Link>
      </div>
    </div>
  );
}
