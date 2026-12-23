import Link from "next/link";
import {
  ArrowRight,
  Download,
  Package,
  ShieldCheck,
  Terminal,
} from "lucide-react";
import { GitHubIcon } from "@/components/ui/icons";
import { BadgePill, GlassCard } from "@/components/ui/glass";
import { RELEASE_ARTIFACTS, SITE } from "@/data/site";

export function ReleaseCta() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Latest Release Card */}
        <GlassCard className="p-7 sm:p-8 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <BadgePill tone="amber">
              Latest Release &bull; v{RELEASE_ARTIFACTS.version}
            </BadgePill>
            <span className="font-mono text-xs text-muted">
              {RELEASE_ARTIFACTS.date} &bull; {RELEASE_ARTIFACTS.platform}
            </span>
          </div>

          <h2 className="mt-4 font-display text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            Arun v{RELEASE_ARTIFACTS.version} ({RELEASE_ARTIFACTS.edition})
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-secondary">
            Available as a per-user NSIS Windows installer (
            <strong className="text-foreground">
              {RELEASE_ARTIFACTS.installer.sizeLabel}
            </strong>
            ) or self-contained Portable ZIP (
            <strong className="text-foreground">
              {RELEASE_ARTIFACTS.portable.sizeLabel}
            </strong>
            ) with verified SHA-256 checksums.
          </p>

          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-border bg-surface-muted/60 p-3.5">
              <div className="flex items-center gap-2 text-xs font-semibold text-foreground">
                <Package className="h-4 w-4 text-accent" aria-hidden="true" />
                {RELEASE_ARTIFACTS.installer.filename}
              </div>
              <p className="mt-1 font-mono text-[11px] text-muted break-all">
                SHA256: {RELEASE_ARTIFACTS.installer.sha256.slice(0, 20)}...
              </p>
            </div>
            <div className="rounded-xl border border-border bg-surface-muted/60 p-3.5">
              <div className="flex items-center gap-2 text-xs font-semibold text-foreground">
                <Terminal className="h-4 w-4 text-sky-500" aria-hidden="true" />
                {RELEASE_ARTIFACTS.portable.filename}
              </div>
              <p className="mt-1 font-mono text-[11px] text-muted break-all">
                SHA256: {RELEASE_ARTIFACTS.portable.sha256.slice(0, 20)}...
              </p>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Link
              href="/download"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 px-5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-orange-500/20 transition hover:brightness-110"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Download &amp; Verify Checksums
            </Link>
            <Link
              href="/changelog"
              className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-surface-elevated px-4 py-2.5 text-sm font-medium text-foreground hover:border-border-strong"
            >
              Release Notes
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </GlassCard>

        {/* Community & GitHub CTA */}
        <GlassCard
          spotlightColor="rgba(56, 189, 248, 0.24)"
          className="flex flex-col justify-between p-7 sm:p-8 lg:col-span-5"
        >
          <div>
            <BadgePill tone="sky">Open Source &bull; MPL-2.0</BadgePill>
            <h2 className="mt-4 font-display text-2xl font-bold tracking-tight text-foreground">
              Built in the open for Bengali computing.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-secondary">
              Explore the 7-crate Rust + GPUI workspace, submit custom{" "}
              <code className="rounded bg-surface-muted px-1 py-0.5 font-mono text-xs">
                .avrolayout
              </code>{" "}
              keymaps, or join architectural discussions on GitHub.
            </p>
            <div className="mt-5 flex items-center gap-2 text-xs text-emerald-600 dark:text-emerald-400">
              <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Audited hooks, XXE-safe XML parser &amp; strict clippy lints</span>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={SITE.githubRepo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface-elevated px-4 py-2.5 text-sm font-semibold text-foreground transition hover:border-border-strong"
            >
              <GitHubIcon className="h-4 w-4" />
              Star on GitHub
            </a>
            <Link
              href="/contribute"
              className="inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-sm font-medium text-secondary hover:text-foreground"
            >
              Contributor Guide
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </GlassCard>
      </div>
    </section>
  );
}
