import Link from "next/link";
import { ArrowRight, CheckCircle2, Gauge, Lock, Zap } from "lucide-react";
import { GlassCard, SectionHeading } from "@/components/ui/glass";
import { BENCHMARKS } from "@/data/site";

const ADVANTAGES = [
  {
    icon: Zap,
    title: "Native GPUI Architecture",
    detail:
      "Migrated from WebView2 to pure Rust + GPUI 0.3.0 (Direct3D 11 / DirectWrite). Zero msedgewebview2.exe processes, instant window creation, and crisp Bengali text shaping.",
  },
  {
    icon: Gauge,
    title: "Built for Low-End Hardware",
    detail:
      "Tested for 2–4 GB RAM Windows 10/11 systems: lazy overlay allocation, zero idle polling loops, and ~90 MiB total working set.",
  },
  {
    icon: Lock,
    title: "Local-only privacy",
    detail:
      "Arun sends no telemetry and logs no keystrokes. It blocks local prediction learning and injection inside password fields via ES_PASSWORD and UIA IsPassword, and quarantines damaged config files on startup.",
  },
  {
    icon: CheckCircle2,
    title: "Avro-Compatible + Modern Polish",
    detail:
      "Preserves Avro phonetic familiarity, .avrolayout XML support, and bidirectional Bijoy 2000 conversion while adding offline N-grams and native voice typing.",
  },
] as const;

export function WhyArun() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Why Choose Arun"
        title="Measured speed and automated test coverage"
        description="Numbers below come from release-mode microbenchmarks and 341+ deterministic unit, integration, and security regression tests."
      />

      {/* Benchmarks Strip */}
      <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {BENCHMARKS.map((item) => (
          <GlassCard key={item.metric} className="p-5">
            <p className="text-xs font-medium text-muted">{item.metric}</p>
            <p className="mt-2 font-display text-3xl font-bold tracking-tight text-foreground tabular-nums">
              {item.value}
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-secondary">
              {item.detail}
            </p>
          </GlassCard>
        ))}
      </div>

      {/* Architectural Advantages */}
      <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
        {ADVANTAGES.map((adv) => {
          const Icon = adv.icon;
          return (
            <GlassCard key={adv.title} className="p-6">
              <div className="flex items-start gap-4">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border bg-surface-elevated text-accent">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-display text-base font-semibold text-foreground">
                    {adv.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-secondary">
                    {adv.detail}
                  </p>
                </div>
              </div>
            </GlassCard>
          );
        })}
      </div>

      <div className="mt-8 text-center">
        <Link
          href="/changelog"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline underline-offset-4"
        >
          Inspect full v0.1.0 engineering changelog
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
