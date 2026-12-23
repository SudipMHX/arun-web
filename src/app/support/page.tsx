import type { Metadata } from "next";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  FolderOpen,
  LifeBuoy,
  Mic,
  MousePointer,
  RotateCcw,
  ShieldAlert,
  Type,
} from "lucide-react";
import { BadgePill, Breadcrumbs, GlassCard } from "@/components/ui/glass";

export const metadata: Metadata = {
  title: "Support & Troubleshooting",
  description:
    "Troubleshoot elevated Administrator apps (Windows UIPI), caret tracking fallback, offline Whisper/Sherpa-ONNX models, Bijoy font encoding, and corrupt config recovery.",
};

const STORAGE_PATHS = [
  { label: "Config file", path: "%APPDATA%\\app.arun.keyboard\\config.json" },
  { label: "Custom .avrolayout files", path: "%APPDATA%\\app.arun.keyboard\\layouts\\" },
  { label: "Custom AutoCorrect", path: "%APPDATA%\\app.arun.keyboard\\autocorrect_custom.dct" },
  { label: "Learning SQLite DB", path: "%APPDATA%\\app.arun.keyboard\\learning.db" },
  { label: "Personal Bangla Dictionary", path: "%APPDATA%\\app.arun.keyboard\\personal_dict.txt" },
  { label: "Offline Voice Models", path: "%LOCALAPPDATA%\\arun\\models\\" },
] as const;

export default function SupportPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: "Support & Troubleshooting" }]} />

      <div className="max-w-3xl">
        <BadgePill tone="sky">
          <LifeBuoy className="h-3.5 w-3.5" aria-hidden="true" />
          Support Center
        </BadgePill>
        <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-foreground">
          Troubleshooting &amp; Diagnostics
        </h1>
        <p className="mt-3 text-base text-secondary">
          Step-by-step solutions directly from Arun&apos;s Windows
          troubleshooting manual.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
        {/* UIPI */}
        <GlassCard className="p-6">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-500">
            <ShieldAlert className="h-4 w-4" aria-hidden="true" />
            Windows UIPI
          </div>
          <h2 className="mt-2 font-display text-lg font-bold text-foreground">
            Typing in Administrator / Elevated Apps
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-secondary">
            If keystrokes pass through as English inside Task Manager,
            Registry Editor, or an elevated terminal, Arun shows an{" "}
            <code className="font-mono text-xs">Elevated app</code> badge.
            Windows UIPI blocks standard apps from calling{" "}
            <code className="font-mono text-xs">SendInput</code> into elevated
            windows.
          </p>
          <p className="mt-3 rounded-xl border border-border bg-surface-muted/60 p-3 text-xs text-secondary">
            <strong className="text-foreground">Fix:</strong> Run your editor or
            terminal at standard user privilege, or exit Arun from the system
            tray and relaunch Arun via <em>Run as administrator</em>.
          </p>
        </GlassCard>

        {/* Caret Fallback */}
        <GlassCard className="p-6">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-sky-500">
            <MousePointer className="h-4 w-4" aria-hidden="true" />
            Caret Tracking
          </div>
          <h2 className="mt-2 font-display text-lg font-bold text-foreground">
            Candidate Popup Shows &ldquo;Caret fallback&rdquo;
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-secondary">
            Arun resolves caret coordinates via a 3-tier pipeline: UI
            Automation (<code className="font-mono text-xs">TextPattern2</code>),
            MSAA (<code className="font-mono text-xs">OBJID_CARET</code>), and{" "}
            <code className="font-mono text-xs">GetGUIThreadInfo</code>. Canvas
            or custom Electron editors that omit caret info fall back safely to{" "}
            <code className="font-mono text-xs">(left + 24, bottom - 48)</code>.
          </p>
          <p className="mt-3 rounded-xl border border-border bg-surface-muted/60 p-3 text-xs text-secondary">
            <strong className="text-foreground">Fix:</strong> Ensure Chromium
            accessibility isn&apos;t disabled, or turn off{" "}
            <em>Show Candidate Preview Window</em> to use Live Inline mode.
          </p>
        </GlassCard>

        {/* Voice Models */}
        <GlassCard className="p-6">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-500">
            <Mic className="h-4 w-4" aria-hidden="true" />
            Voice Pipeline
          </div>
          <h2 className="mt-2 font-display text-lg font-bold text-foreground">
            Offline Voice Models &amp; Mic Permissions
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-secondary">
            <strong>Local Whisper</strong> requires{" "}
            <code className="font-mono text-xs">whisper-cli.exe</code> and a{" "}
            <code className="font-mono text-xs">ggml-*.bin</code> model inside{" "}
            <code className="font-mono text-xs">%LOCALAPPDATA%\arun\models\whisper\</code>.{" "}
            <strong>Sherpa-ONNX</strong> requires{" "}
            <code className="font-mono text-xs">sherpa-onnx-offline.exe</code>,{" "}
            <code className="font-mono text-xs">tokens.txt</code>, and ONNX
            files inside{" "}
            <code className="font-mono text-xs">%LOCALAPPDATA%\arun\models\sherpa-onnx\</code>.
          </p>
          <Link
            href="/documentation/voice-typing"
            className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-accent hover:underline"
          >
            Full Voice Setup Guide <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </GlassCard>

        {/* Bijoy Encoding */}
        <GlassCard className="p-6">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-accent">
            <Type className="h-4 w-4" aria-hidden="true" />
            Font Encoding
          </div>
          <h2 className="mt-2 font-display text-lg font-bold text-foreground">
            Garbled Latin Characters (Unicode vs. Bijoy)
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-secondary">
            Seeing text like <code className="font-mono text-xs">Avwg evsjvq...</code>{" "}
            means Bijoy ANSI output is active in a Unicode font (or vice versa
            in <em>SutonnyMJ</em>).
          </p>
          <p className="mt-3 rounded-xl border border-border bg-surface-muted/60 p-3 text-xs text-secondary">
            <strong className="text-foreground">Fix:</strong> Press{" "}
            <kbd className="rounded border border-border px-1 font-mono">Shift+F12</kbd>{" "}
            to switch live encoding, or use{" "}
            <strong>Settings Studio → Tools → Unicode ↔ Bijoy 2000</strong> to
            convert existing text.
          </p>
        </GlassCard>

        {/* Quarantine Recovery */}
        <GlassCard className="p-6">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-violet-500">
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            Automatic Recovery
          </div>
          <h2 className="mt-2 font-display text-lg font-bold text-foreground">
            Corrupt Settings &amp; Database Quarantine
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-secondary">
            If <code className="font-mono text-xs">config.json</code>,{" "}
            <code className="font-mono text-xs">personal_dict.txt</code>, or{" "}
            <code className="font-mono text-xs">learning.db</code> is corrupted,
            Arun renames it to{" "}
            <code className="font-mono text-xs">&lt;file&gt;.corrupt.&lt;epoch&gt;</code>{" "}
            instead of crashing, and starts with default settings.
          </p>
        </GlassCard>

        {/* SmartScreen */}
        <GlassCard className="p-6">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-rose-500">
            <AlertTriangle className="h-4 w-4" aria-hidden="true" />
            SmartScreen &amp; Defender
          </div>
          <h2 className="mt-2 font-display text-lg font-bold text-foreground">
            Unsigned Binary &amp; Hook Notes
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-secondary">
            Unsigned open-source binaries may trigger an initial Windows
            SmartScreen prompt. Verify your file&apos;s SHA-256 checksum on the{" "}
            <Link href="/download" className="text-accent underline">
              Download page
            </Link>{" "}
            or build from source. Arun uses standard user-mode hooks rather than
            kernel drivers or network reporting.
          </p>
        </GlassCard>
      </div>

      {/* Default Windows Storage Paths */}
      <GlassCard className="mt-10 p-6 sm:p-8" hoverEffect={false}>
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted">
          <FolderOpen className="h-4 w-4 text-accent" aria-hidden="true" />
          Default Windows Storage Paths (Installed Mode)
        </div>
        <p className="mt-2 text-sm text-secondary">
          In Portable mode (<code className="font-mono text-xs">arun.portable</code>),
          data is stored beside <code className="font-mono text-xs">arun-desktop.exe</code>{" "}
          inside <code className="font-mono text-xs">.\data\</code>. Always verify
          active paths in <strong>Settings Studio → About ARUN</strong>.
        </p>
        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {STORAGE_PATHS.map((item) => (
            <div
              key={item.label}
              className="rounded-xl border border-border bg-surface-muted/60 p-3.5"
            >
              <p className="text-xs font-semibold text-foreground">{item.label}</p>
              <p className="mt-1 break-all font-mono text-xs text-accent">
                {item.path}
              </p>
            </div>
          ))}
        </div>
      </GlassCard>

      <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border bg-surface-muted/40 p-6">
        <p className="text-sm text-secondary">
          Need direct help from the maintainer?
        </p>
        <div className="flex gap-3">
          <Link
            href="/faq"
            className="rounded-xl border border-border bg-surface-elevated px-4 py-2 text-sm font-medium text-foreground hover:border-border-strong"
          >
            Browse FAQ
          </Link>
          <Link
            href="/contact"
            className="rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 px-4 py-2 text-sm font-semibold text-white"
          >
            Contact Support
          </Link>
        </div>
      </div>
    </div>
  );
}
