import type { Metadata } from "next";
import Link from "next/link";
import {
  AlertCircle,
  CheckCircle2,
  Cpu,
  Download,
  ExternalLink,
  FileArchive,
  HardDrive,
  Monitor,
  Package,
  ShieldCheck,
  Terminal,
} from "lucide-react";
import { GitHubIcon } from "@/components/ui/icons";
import { CopyButton } from "@/components/copy-button";
import { BadgePill, GlassCard, SectionHeading } from "@/components/ui/glass";
import { RELEASE_ARTIFACTS, SITE } from "@/data/site";

export const metadata: Metadata = {
  title: "Download for Windows",
  description:
    "Download Arun v0.1.0 (GPUI Native Edition) for Windows 10 and Windows 11 (x64). Compare NSIS Installer and Portable ZIP, verify SHA-256 checksums, or build from source.",
};

const BUILD_COMMANDS = `git clone ${SITE.githubRepo}.git
cd arun-keyboard
cargo test --workspace
powershell -ExecutionPolicy Bypass -File scripts/build-release.ps1`;

export default function DownloadPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl text-center">
        <BadgePill tone="amber">
          Release v{RELEASE_ARTIFACTS.version} &bull; {RELEASE_ARTIFACTS.edition}
        </BadgePill>
        <h1 className="mt-5 font-display text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl">
          Download Arun for Windows
        </h1>
        <p className="mt-4 text-base leading-relaxed text-secondary sm:text-lg">
          Pure native Rust + GPUI desktop application for 64-bit Windows 10 and
          Windows 11. Zero browser runtimes, zero telemetry, MPL-2.0 open source.
        </p>
      </div>

      {/* Honest Release Distribution Notice */}
      <div className="mx-auto mt-10 max-w-4xl rounded-2xl border border-amber-500/30 bg-amber-500/10 p-4 text-sm text-foreground">
        <div className="flex items-start gap-3">
          <AlertCircle
            className="mt-0.5 h-5 w-5 shrink-0 text-amber-500"
            aria-hidden="true"
          />
          <div>
            <p className="font-semibold">Release Distribution Status</p>
            <p className="mt-1 text-xs leading-relaxed text-secondary">
              {RELEASE_ARTIFACTS.githubReleaseStatus} Verified artifact sizes
              and SHA-256 checksums from{" "}
              <code className="font-mono">dist-release/SHA256SUMS.txt</code>{" "}
              are published below alongside GitHub Releases and Build-from-Source
              instructions.
            </p>
          </div>
        </div>
      </div>

      {/* Download Options */}
      <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* NSIS Installer */}
        <GlassCard className="flex flex-col justify-between p-7 sm:p-8">
          <div>
            <div className="flex items-center justify-between gap-2">
              <BadgePill tone="amber">Recommended</BadgePill>
              <span className="font-mono text-xs text-muted">
                {RELEASE_ARTIFACTS.installer.sizeLabel} ({RELEASE_ARTIFACTS.installer.sizeBytes.toLocaleString()} bytes)
              </span>
            </div>
            <div className="mt-4 flex items-center gap-3">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-surface-elevated text-accent">
                <Package className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <h2 className="font-display text-xl font-bold text-foreground">
                  Windows Installer (NSIS)
                </h2>
                <p className="font-mono text-xs text-secondary">
                  {RELEASE_ARTIFACTS.installer.filename}
                </p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-secondary">
              {RELEASE_ARTIFACTS.installer.notes} Registers Start Menu
              shortcuts, bundles <code className="font-mono text-xs">Database.db3</code>{" "}
              &amp; <code className="font-mono text-xs">autodict.dct</code>, and
              includes a clean uninstaller that removes{" "}
              <code className="font-mono text-xs">HKCU\...\Run\ARUN</code>.
            </p>

            <div className="mt-5 rounded-xl border border-border bg-surface-muted/70 p-3.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-muted">
                  SHA-256 Checksum
                </span>
                <CopyButton
                  value={RELEASE_ARTIFACTS.installer.sha256}
                  label="Copy SHA-256"
                />
              </div>
              <p className="mt-1.5 break-all font-mono text-xs text-foreground">
                {RELEASE_ARTIFACTS.installer.sha256}
              </p>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={SITE.githubReleases}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:brightness-110"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              GitHub Releases
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <Link
              href="/documentation/installation"
              className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-surface-elevated px-4 py-2.5 text-sm font-medium text-foreground hover:border-border-strong"
            >
              Installation Guide
            </Link>
          </div>
        </GlassCard>

        {/* Portable ZIP */}
        <GlassCard
          spotlightColor="rgba(56, 189, 248, 0.24)"
          className="flex flex-col justify-between p-7 sm:p-8"
        >
          <div>
            <div className="flex items-center justify-between gap-2">
              <BadgePill tone="sky">No Install Required</BadgePill>
              <span className="font-mono text-xs text-muted">
                {RELEASE_ARTIFACTS.portable.sizeLabel} ({RELEASE_ARTIFACTS.portable.sizeBytes.toLocaleString()} bytes)
              </span>
            </div>
            <div className="mt-4 flex items-center gap-3">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-surface-elevated text-sky-500">
                <FileArchive className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <h2 className="font-display text-xl font-bold text-foreground">
                  Portable ZIP Edition
                </h2>
                <p className="font-mono text-xs text-secondary">
                  {RELEASE_ARTIFACTS.portable.filename}
                </p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-secondary">
              {RELEASE_ARTIFACTS.portable.notes} Ideal for USB drives or shared
              PCs: it leaves{" "}
              <code className="font-mono text-xs">%APPDATA%</code> untouched and
              creates no Windows Installed Apps entry.
            </p>

            <div className="mt-5 rounded-xl border border-border bg-surface-muted/70 p-3.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-muted">
                  SHA-256 Checksum
                </span>
                <CopyButton
                  value={RELEASE_ARTIFACTS.portable.sha256}
                  label="Copy SHA-256"
                />
              </div>
              <p className="mt-1.5 break-all font-mono text-xs text-foreground">
                {RELEASE_ARTIFACTS.portable.sha256}
              </p>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={SITE.githubReleases}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface-elevated px-5 py-2.5 text-sm font-semibold text-foreground hover:border-border-strong"
            >
              <GitHubIcon className="h-4 w-4" />
              GitHub Releases
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <Link
              href="/documentation/installation#portable"
              className="inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-sm font-medium text-secondary hover:text-foreground"
            >
              Portable Mode Docs
            </Link>
          </div>
        </GlassCard>
      </div>

      {/* System Requirements & Installation Steps */}
      <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <GlassCard className="p-7 lg:col-span-5">
          <h2 className="font-display text-xl font-bold text-foreground">
            System Requirements
          </h2>
          <ul className="mt-5 space-y-3.5 text-sm text-secondary">
            <li className="flex items-start gap-3">
              <Monitor className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
              <span>
                <strong className="text-foreground">Operating System:</strong>{" "}
                Windows 10 or Windows 11 (64-bit <code className="font-mono text-xs">x86_64</code>)
              </span>
            </li>
            <li className="flex items-start gap-3">
              <Cpu className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
              <span>
                <strong className="text-foreground">Graphics &amp; Runtime:</strong>{" "}
                Direct3D 11 (with automatic software WARP compatibility); zero
                WebView2 or Node runtime required
              </span>
            </li>
            <li className="flex items-start gap-3">
              <HardDrive className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
              <span>
                <strong className="text-foreground">Memory &amp; Storage:</strong>{" "}
                Designed for 2–4 GB+ RAM PCs (~90 MiB idle RAM); ~25 MB disk
                space (+ optional Whisper/Sherpa voice models)
              </span>
            </li>
            <li className="flex items-start gap-3">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" aria-hidden="true" />
              <span>
                <strong className="text-foreground">Privileges:</strong>{" "}
                Standard per-user install (no Admin rights needed)
              </span>
            </li>
          </ul>
        </GlassCard>

        <GlassCard className="p-7 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="flex items-center gap-2 font-display text-xl font-bold text-foreground">
              <Terminal className="h-5 w-5 text-accent" aria-hidden="true" />
              Build from Source (Windows MSVC)
            </h2>
            <CopyButton value={BUILD_COMMANDS} label="Copy Commands" />
          </div>
          <p className="mt-2 text-sm text-secondary">
            Requires stable Rust (<code className="font-mono text-xs">rust-toolchain.toml</code>),
            Visual Studio C++ Build Tools, Windows 10/11 SDK, and optional NSIS
            3.x (<code className="font-mono text-xs">makensis.exe</code>) to
            package the installer.
          </p>
          <pre className="mt-4 overflow-x-auto rounded-xl border border-border bg-zinc-950 p-4 font-mono text-xs leading-relaxed text-zinc-200">
            <code>{BUILD_COMMANDS}</code>
          </pre>

          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-border bg-surface-muted/60 p-3.5 text-xs text-secondary">
              <p className="font-semibold text-foreground">Quick Setup Steps</p>
              <ol className="mt-2 list-inside list-decimal space-y-1">
                <li>Verify SHA-256 checksum or build from source.</li>
                <li>Run setup or extract Portable ZIP.</li>
                <li>Press <kbd className="rounded border border-border px-1 font-mono">F12</kbd> to toggle বাংলা / EN.</li>
              </ol>
            </div>
            <div className="rounded-xl border border-border bg-surface-muted/60 p-3.5 text-xs text-secondary">
              <p className="font-semibold text-foreground">Verify Checksum (PowerShell)</p>
              <code className="mt-2 block break-all font-mono text-[11px] text-accent">
                Get-FileHash .\ARUN_0.1.0_x64-setup.exe -Algorithm SHA256
              </code>
            </div>
          </div>
        </GlassCard>
      </div>

      {/* Release Notes Highlight */}
      <section className="mt-16">
        <SectionHeading
          eyebrow="v0.1.0 Highlights"
          title="What’s new in GPUI Native Edition"
        />
        <GlassCard className="mx-auto mt-8 max-w-4xl p-7">
          <ul className="grid grid-cols-1 gap-3 text-sm text-secondary sm:grid-cols-2">
            {[
              "Pure Rust + GPUI 0.3.0 UI (retired WebView2)",
              "Avro-compatible phonetic transliteration & AutoCorrect",
              "5 built-in fixed layouts + custom .avrolayout import",
              "Offline RadixTrie + SQLite Next-Word Prediction",
              "Native Local Whisper, Sherpa-ONNX & BYOK Cloud Voice",
              "13-Theme Appearance Studio & per-window overrides",
              "Bidirectional Unicode ↔ Bijoy 2000 & Spell Checker",
              "Portable ZIP mode (arun.portable) & NSIS per-user setup",
            ].map((item) => (
              <li key={item} className="flex items-start gap-2">
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <div className="mt-6 border-t border-border pt-4 text-right">
            <Link
              href="/changelog"
              className="text-xs font-semibold text-accent hover:underline"
            >
              Read full changelog &rarr;
            </Link>
          </div>
        </GlassCard>
      </section>
    </div>
  );
}
