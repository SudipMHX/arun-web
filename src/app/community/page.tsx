import type { Metadata } from "next";
import Link from "next/link";
import {
  Bug,
  Code2,
  ExternalLink,
  GitPullRequest,
  MessageSquare,
  Users,
} from "lucide-react";
import { GitHubIcon } from "@/components/ui/icons";
import { BadgePill, Breadcrumbs, GlassCard } from "@/components/ui/glass";
import { SITE } from "@/data/site";

export const metadata: Metadata = {
  title: "Community",
  description:
    "Join the Arun (অরুণ) open-source community on GitHub: discussions, issue tracking, custom keyboard layouts, and Bengali computing collaboration.",
};

export default function CommunityPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: "Community" }]} />

      <div className="max-w-3xl">
        <BadgePill tone="sky">
          <Users className="h-3.5 w-3.5" aria-hidden="true" />
          Open-Source Community
        </BadgePill>
        <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-foreground">
          Build the future of Bengali typing together.
        </h1>
        <p className="mt-3 text-base text-secondary">
          Arun is developed in the open under the Mozilla Public License 2.0.
          Whether you are a Rust systems programmer, linguist, UI designer, or
          daily Bengali writer, your feedback shapes every release.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
        <GlassCard className="flex flex-col justify-between p-7">
          <div>
            <GitHubIcon className="h-6 w-6 text-accent" />
            <h2 className="mt-4 font-display text-xl font-bold text-foreground">
              GitHub Repository
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-secondary">
              Browse the full 7-crate Rust workspace, GPUI desktop UI, NSIS
              packaging scripts, and 341+ tests at{" "}
              <code className="font-mono text-xs">SudipMHX/arun-keyboard</code>.
            </p>
          </div>
          <a
            href={SITE.githubRepo}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex w-fit items-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 px-4 py-2.5 text-xs font-semibold text-white"
          >
            Visit Repository
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </GlassCard>

        <GlassCard className="flex flex-col justify-between p-7">
          <div>
            <MessageSquare className="h-6 w-6 text-sky-500" aria-hidden="true" />
            <h2 className="mt-4 font-display text-xl font-bold text-foreground">
              GitHub Discussions
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-secondary">
              Propose phonetic transliteration refinements, share custom{" "}
              <code className="font-mono text-xs">.avrolayout</code> maps or
              JSON theme presets, and discuss roadmap priorities.
            </p>
          </div>
          <a
            href={SITE.githubDiscussions}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex w-fit items-center gap-2 rounded-xl border border-border bg-surface-elevated px-4 py-2.5 text-xs font-semibold text-foreground hover:border-border-strong"
          >
            Join Discussions
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </GlassCard>

        <GlassCard className="flex flex-col justify-between p-7">
          <div>
            <Bug className="h-6 w-6 text-amber-500" aria-hidden="true" />
            <h2 className="mt-4 font-display text-xl font-bold text-foreground">
              Issue Tracker
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-secondary">
              Found an edge case in Word, Chrome, VS Code, or Bijoy conversion?
              File a reproducible issue with your Windows version and target app.
            </p>
          </div>
          <a
            href={SITE.githubIssues}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex w-fit items-center gap-2 rounded-xl border border-border bg-surface-elevated px-4 py-2.5 text-xs font-semibold text-foreground hover:border-border-strong"
          >
            Open Issue Tracker
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </GlassCard>

        <GlassCard className="flex flex-col justify-between p-7">
          <div>
            <GitPullRequest className="h-6 w-6 text-emerald-500" aria-hidden="true" />
            <h2 className="mt-4 font-display text-xl font-bold text-foreground">
              Developer Contributions
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-secondary">
              Ready to write Rust, refine GPUI themes, or expand unit tests? Read
              our crate map, clippy standards, and security invariants.
            </p>
          </div>
          <Link
            href="/contribute"
            className="mt-6 inline-flex w-fit items-center gap-2 rounded-xl border border-border bg-surface-elevated px-4 py-2.5 text-xs font-semibold text-foreground hover:border-border-strong"
          >
            <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
            Read Contribution Guide
          </Link>
        </GlassCard>
      </div>
    </div>
  );
}
