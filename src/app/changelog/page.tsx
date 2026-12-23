import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, Download, History } from "lucide-react";
import { BadgePill, Breadcrumbs, GlassCard } from "@/components/ui/glass";
import { CHANGELOG_ENTRIES } from "@/data/site";

export const metadata: Metadata = {
  title: "Changelog",
  description:
    "Version history, v0.1.0 GPUI Native Edition release notes, and verified engineering milestones for Arun (অরুণ).",
};

export default function ChangelogPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: "Changelog" }]} />

      <div className="mb-10">
        <BadgePill tone="amber">
          <History className="h-3.5 w-3.5" aria-hidden="true" />
          Release History
        </BadgePill>
        <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-foreground">
          Changelog
        </h1>
        <p className="mt-3 text-base text-secondary">
          Verified release history and engineering milestones from the Arun
          repository.
        </p>
      </div>

      <div className="space-y-8">
        {CHANGELOG_ENTRIES.map((entry) => (
          <GlassCard key={entry.version} className="p-7 sm:p-8" hoverEffect={false}>
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
              <div className="flex items-center gap-3">
                <span className="rounded-xl bg-orange-500/15 px-3 py-1 font-mono text-sm font-bold text-accent">
                  {entry.version}
                </span>
                <h2 className="font-display text-xl font-bold text-foreground">
                  {entry.title}
                </h2>
              </div>
              <div className="flex items-center gap-2">
                <BadgePill tone="emerald">{entry.badge}</BadgePill>
                <span className="font-mono text-xs text-muted">{entry.date}</span>
              </div>
            </div>

            <h3 className="mt-5 text-xs font-semibold uppercase tracking-wider text-muted">
              Release Highlights
            </h3>
            <ul className="mt-3 space-y-2.5 text-sm text-secondary">
              {entry.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <h3 className="mt-7 text-xs font-semibold uppercase tracking-wider text-muted">
              Engineering Phases Included in {entry.version}
            </h3>
            <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {entry.phases.map((p) => (
                <div
                  key={p.phase}
                  className="rounded-xl border border-border bg-surface-muted/60 p-3"
                >
                  <p className="font-mono text-xs font-semibold text-foreground">
                    {p.phase}
                  </p>
                  <p className="mt-1 text-xs text-secondary">{p.summary}</p>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-border pt-4">
              <Link
                href="/download"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 px-4 py-2 text-xs font-semibold text-white"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                Get {entry.version}
              </Link>
              <Link
                href="/roadmap"
                className="text-xs font-semibold text-accent hover:underline"
              >
                View upcoming roadmap &rarr;
              </Link>
            </div>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}
