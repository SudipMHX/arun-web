import type { Metadata } from "next";
import Link from "next/link";
import {
  CheckCircle2,
  FolderGit2,
  GitPullRequest,
  ShieldCheck,
  Terminal,
} from "lucide-react";
import { CopyButton } from "@/components/copy-button";
import { BadgePill, Breadcrumbs, GlassCard } from "@/components/ui/glass";
import { SITE } from "@/data/site";

export const metadata: Metadata = {
  title: "Contribute",
  description:
    "Developer contribution guidelines for Arun (অরুণ): Rust + GPUI workspace structure, build/test commands, clippy standards, and MPL-2.0 licensing.",
};

const CHECK_COMMANDS = `cargo fmt --all -- --check
cargo check --workspace
cargo clippy --workspace --all-targets -- -D warnings
cargo test --workspace
cargo test --manifest-path tests/Cargo.toml`;

const CRATES = [
  {
    name: "crates/arun-core",
    role: "Bangla Unicode predicates, char-based edit delta, ArunConfig schema, bidirectional Unicode ↔ Bijoy 2000.",
  },
  {
    name: "crates/arun-phonetic",
    role: "Avro-compatible phonetic parser, AutoCorrect (autodict.dct), abbreviations, PersonalDictionary.",
  },
  {
    name: "crates/arun-layouts",
    role: "Hardened .avrolayout XML parser (XXE/DTD rejection, 10 MiB cap), 5 built-in layouts, Modern & OldStyle engines.",
  },
  {
    name: "crates/arun-predict",
    role: "Database.db3 dictionary search, offline Bangla SpellChecker, RadixTrie + SQLite N-gram NextWordPredictor.",
  },
  {
    name: "crates/arun-hook",
    role: "Non-blocking Win32 WH_KEYBOARD_LL / WH_MOUSE_LL / SetWinEventHook, SendInput injector, 3-tier caret resolver.",
  },
  {
    name: "crates/arun-voice",
    role: "cpal 16 kHz audio capture, adaptive VAD, spoken Bangla punctuation, Local Whisper / Sherpa-ONNX / Cloud Whisper.",
  },
  {
    name: "crates/arun-runtime",
    role: "UI-independent runtime orchestration, IME worker, voice runtime, CLI flags, Win32 autostart & quarantine recovery.",
  },
  {
    name: "apps/arun-gpui",
    role: "Pure-Rust GPUI 0.3.0 desktop UI: 11-screen Settings Studio, 13-theme engine, 4 overlays, and System Tray.",
  },
] as const;

export default function ContributePage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
      <Breadcrumbs
        items={[
          { label: "Community", href: "/community" },
          { label: "Contribute" },
        ]}
      />

      <div className="max-w-3xl">
        <BadgePill tone="emerald">
          <GitPullRequest className="h-3.5 w-3.5" aria-hidden="true" />
          Developer Guide
        </BadgePill>
        <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-foreground">
          Contributing to Arun
        </h1>
        <p className="mt-3 text-base text-secondary">
          Arun is engineered as a clean, modular Rust workspace targeting{" "}
          <code className="font-mono text-xs">x86_64-pc-windows-msvc</code>.
          Contributions are licensed under{" "}
          <Link href="/license" className="font-semibold text-accent underline">
            MPL-2.0
          </Link>
          .
        </p>
      </div>

      {/* Workspace Architecture */}
      <section className="mt-10">
        <h2 className="flex items-center gap-2 font-display text-xl font-bold text-foreground">
          <FolderGit2 className="h-5 w-5 text-accent" aria-hidden="true" />
          Workspace Architecture
        </h2>
        <div className="mt-4 grid grid-cols-1 gap-3.5 md:grid-cols-2">
          {CRATES.map((crate) => (
            <GlassCard key={crate.name} className="p-4">
              <p className="font-mono text-xs font-bold text-accent">
                {crate.name}
              </p>
              <p className="mt-1.5 text-sm text-secondary">{crate.role}</p>
            </GlassCard>
          ))}
        </div>
      </section>

      {/* Quality Gates */}
      <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <GlassCard className="p-6 lg:col-span-7" hoverEffect={false}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="flex items-center gap-2 font-display text-lg font-bold text-foreground">
              <Terminal className="h-4 w-4 text-accent" aria-hidden="true" />
              Required Verification Commands
            </h2>
            <CopyButton value={CHECK_COMMANDS} label="Copy Suite" />
          </div>
          <p className="mt-2 text-sm text-secondary">
            All PRs must pass formatting, strict Clippy warnings, workspace unit
            tests (265 tests), and integration/security regression suites (76+
            tests):
          </p>
          <pre className="mt-4 overflow-x-auto rounded-xl border border-border bg-zinc-950 p-4 font-mono text-xs leading-relaxed text-zinc-200">
            <code>{CHECK_COMMANDS}</code>
          </pre>
        </GlassCard>

        <GlassCard className="p-6 lg:col-span-5">
          <h2 className="flex items-center gap-2 font-display text-lg font-bold text-foreground">
            <ShieldCheck className="h-4 w-4 text-emerald-500" aria-hidden="true" />
            Non-Negotiable Engineering Rules
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm text-secondary">
            {[
              "Never block the WH_KEYBOARD_LL hook thread or add busy-wait polling.",
              "Zero non-test .unwrap() calls on untrusted or user-facing paths.",
              "Keep floating overlays free of focus-stealing flags (WS_EX_NOACTIVATE).",
              "Preserve password-field suppression across typing, prediction, OSK & voice.",
              "Add regression tests for every bug fix and new transliteration rule.",
            ].map((rule) => (
              <li key={rule} className="flex items-start gap-2">
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500"
                  aria-hidden="true"
                />
                <span>{rule}</span>
              </li>
            ))}
          </ul>
          <a
            href={SITE.githubRepo}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-block text-xs font-semibold text-accent hover:underline"
          >
            Fork {SITE.githubRepo.replace("https://", "")} &rarr;
          </a>
        </GlassCard>
      </div>
    </div>
  );
}
