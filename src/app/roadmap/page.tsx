import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, Clock, Compass, Sparkles } from "lucide-react";
import { BadgePill, Breadcrumbs, GlassCard } from "@/components/ui/glass";
import { ROADMAP_ITEMS, SITE } from "@/data/site";

export const metadata: Metadata = {
  title: "Roadmap",
  description:
    "Track implemented features in Arun v0.1.0 and upcoming planned development milestones.",
};

export default function RoadmapPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: "Roadmap" }]} />

      <div className="max-w-3xl">
        <BadgePill tone="sky">
          <Compass className="h-3.5 w-3.5" aria-hidden="true" />
          Development Progress
        </BadgePill>
        <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-foreground">
          Arun Product Roadmap
        </h1>
        <p className="mt-3 text-base text-secondary">
          Clear separation between capabilities shipped in{" "}
          <strong>v{SITE.version}</strong> and upcoming milestones. No
          unverified release dates or promises.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
        <section>
          <div className="mb-4 flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-emerald-500" aria-hidden="true" />
            <h2 className="font-display text-xl font-bold text-foreground">
              Implemented (v{SITE.version})
            </h2>
          </div>
          <div className="space-y-3.5">
            {ROADMAP_ITEMS.implemented.map((item) => (
              <GlassCard key={item.title} className="p-5">
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="font-display text-base font-semibold text-foreground">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm text-secondary">
                      {item.description}
                    </p>
                  </div>
                </div>
              </GlassCard>
            ))}
          </div>
        </section>

        <section>
          <div className="mb-4 flex items-center gap-2">
            <Clock className="h-4 w-4 text-amber-500" aria-hidden="true" />
            <h2 className="font-display text-xl font-bold text-foreground">
              Planned &amp; Exploring
            </h2>
          </div>
          <div className="space-y-3.5">
            {ROADMAP_ITEMS.planned.map((item) => (
              <GlassCard
                key={item.title}
                spotlightColor="rgba(56, 189, 248, 0.2)"
                className="p-5"
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-base font-semibold text-foreground">
                    {item.title}
                  </h3>
                  <BadgePill
                    tone={
                      item.status === "Pending Publication"
                        ? "amber"
                        : item.status === "Planned"
                          ? "sky"
                          : "neutral"
                    }
                  >
                    {item.status}
                  </BadgePill>
                </div>
                <p className="mt-2 text-sm text-secondary">{item.description}</p>
              </GlassCard>
            ))}
          </div>
        </section>
      </div>

      <GlassCard className="mt-12 flex flex-wrap items-center justify-between gap-4 p-6">
        <div>
          <h2 className="font-display text-lg font-bold text-foreground">
            Have an idea or layout request?
          </h2>
          <p className="mt-1 text-sm text-secondary">
            Join GitHub Discussions or review the contributor guide to help
            shape future milestones.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/community"
            className="rounded-xl border border-border bg-surface-elevated px-4 py-2 text-sm font-semibold text-foreground hover:border-border-strong"
          >
            Community Hub
          </Link>
          <Link
            href="/contribute"
            className="rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 px-4 py-2 text-sm font-semibold text-white"
          >
            Contribute
          </Link>
        </div>
      </GlassCard>
    </div>
  );
}
