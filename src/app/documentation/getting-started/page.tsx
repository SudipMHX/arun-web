import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, Keyboard, LayoutGrid, Rocket } from "lucide-react";
import { DocsShell } from "@/components/docs-shell";
import { BadgePill, GlassCard } from "@/components/ui/glass";

export const metadata: Metadata = {
  title: "Getting Started",
  description:
    "First-time user guide for Arun (অরুণ): launch to System Tray, toggle Bangla/English with F12, pick phonetic candidates, and use the Floating Top Bar.",
};

export default function GettingStartedDocsPage() {
  return (
    <DocsShell
      breadcrumbs={[
        { label: "Documentation", href: "/documentation" },
        { label: "Getting Started" },
      ]}
    >
      <div className="space-y-8">
        <div>
          <BadgePill tone="emerald">
            <Rocket className="h-3.5 w-3.5" aria-hidden="true" />
            First-Time Guide
          </BadgePill>
          <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            Getting Started with Arun
          </h1>
          <p className="mt-3 text-base text-secondary">
            Start typing Bengali across Notepad, Microsoft Word, Google Chrome,
            and VS Code in less than a minute.
          </p>
        </div>

        <GlassCard className="p-6 sm:p-7">
          <h2 className="font-display text-xl font-bold text-foreground">
            Your First 6 Steps
          </h2>
          <ol className="mt-5 space-y-4 text-sm text-secondary">
            <li className="flex items-start gap-3">
              <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-orange-500/20 font-mono text-xs font-bold text-accent">
                1
              </span>
              <div>
                <p className="font-semibold text-foreground">
                  Launch Arun &amp; type immediately
                </p>
                <p className="mt-0.5">
                  When Arun starts, <span className="font-bengali">বাংলা</span>{" "}
                  mode is active with <strong>Avro Phonetic</strong> selected.
                  Click into any editor and type{" "}
                  <code className="rounded bg-surface-muted px-1.5 py-0.5 font-mono text-xs">
                    ami banglay gan gai
                  </code>{" "}
                  to get{" "}
                  <span className="font-bengali font-semibold text-foreground">
                    আমি বাংলায় গান গাই
                  </span>
                  .
                </p>
              </div>
            </li>

            <li className="flex items-start gap-3">
              <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-orange-500/20 font-mono text-xs font-bold text-accent">
                2
              </span>
              <div>
                <p className="font-semibold text-foreground">
                  Toggle Bangla and English anywhere with{" "}
                  <kbd className="rounded border border-border px-1.5 py-0.5 font-mono text-xs">
                    F12
                  </kbd>
                </p>
                <p className="mt-0.5">
                  Press <kbd className="rounded border border-border px-1 font-mono text-xs">F12</kbd>{" "}
                  (or click <span className="font-bengali">বাংলা / EN</span> on
                  the Floating Top Bar, Settings Studio header, or System Tray)
                  to switch modes without interrupting your workflow.
                </p>
              </div>
            </li>

            <li className="flex items-start gap-3">
              <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-orange-500/20 font-mono text-xs font-bold text-accent">
                3
              </span>
              <div>
                <p className="font-semibold text-foreground">
                  Select Candidates &amp; Next-Word Predictions
                </p>
                <p className="mt-0.5">
                  Use <kbd className="rounded border border-border px-1 font-mono text-xs">Up</kbd>/
                  <kbd className="rounded border border-border px-1 font-mono text-xs">Down</kbd>{" "}
                  or <kbd className="rounded border border-border px-1 font-mono text-xs">Tab</kbd>{" "}
                  to cycle phonetic candidates, and{" "}
                  <kbd className="rounded border border-border px-1 font-mono text-xs">Space</kbd>{" "}
                  or <kbd className="rounded border border-border px-1 font-mono text-xs">Enter</kbd>{" "}
                  to commit. Afterward, press{" "}
                  <kbd className="rounded border border-border px-1 font-mono text-xs">1–5</kbd>{" "}
                  to accept an offline predicted next word.
                </p>
              </div>
            </li>

            <li className="flex items-start gap-3">
              <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-orange-500/20 font-mono text-xs font-bold text-accent">
                4
              </span>
              <div>
                <p className="font-semibold text-foreground">
                  Switch Layouts or Open Avro Mouse
                </p>
                <p className="mt-0.5">
                  Choose between Avro Phonetic and 5 fixed layouts (Probhat,
                  National, Munir Optima, Bornona, Avro Easy) from the Floating
                  Top Bar, or press{" "}
                  <kbd className="rounded border border-border px-1 font-mono text-xs">
                    Ctrl+Shift+K
                  </kbd>{" "}
                  for the visual On-Screen Keyboard.
                </p>
              </div>
            </li>

            <li className="flex items-start gap-3">
              <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-orange-500/20 font-mono text-xs font-bold text-accent">
                5
              </span>
              <div>
                <p className="font-semibold text-foreground">
                  Try Voice Typing with{" "}
                  <kbd className="rounded border border-border px-1.5 py-0.5 font-mono text-xs">
                    Ctrl+Shift+V
                  </kbd>
                </p>
                <p className="mt-0.5">
                  Configure Local Whisper, Sherpa-ONNX, or Cloud Whisper in{" "}
                  <strong>Settings Studio → Voice Typing</strong> and hold or
                  tap <code className="font-mono text-xs">Ctrl+Shift+V</code> to
                  dictate.
                </p>
              </div>
            </li>

            <li className="flex items-start gap-3">
              <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-orange-500/20 font-mono text-xs font-bold text-accent">
                6
              </span>
              <div>
                <p className="font-semibold text-foreground">
                  Minimize cleanly to the Windows System Tray
                </p>
                <p className="mt-0.5">
                  Closing Settings Studio (<code className="font-mono text-xs">X</code>)
                  hides the window quietly to the System Tray so background hooks
                  keep running. Right-click the tray icon to toggle overlays or{" "}
                  <strong>Exit</strong>.
                </p>
              </div>
            </li>
          </ol>
        </GlassCard>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Link href="/documentation/typing">
            <GlassCard className="p-5">
              <Keyboard className="h-5 w-5 text-accent" aria-hidden="true" />
              <h3 className="mt-2.5 font-display text-base font-bold text-foreground">
                Next: Bengali &amp; English Typing Guide
              </h3>
              <p className="mt-1 text-xs text-secondary">
                Deep dive into phonetic modes, AutoCorrect, fixed layouts &amp;
                Bijoy 2000.
              </p>
            </GlassCard>
          </Link>
          <Link href="/documentation/keyboard-shortcuts">
            <GlassCard className="p-5">
              <LayoutGrid className="h-5 w-5 text-sky-500" aria-hidden="true" />
              <h3 className="mt-2.5 font-display text-base font-bold text-foreground">
                Shortcuts Cheat Sheet
              </h3>
              <p className="mt-1 text-xs text-secondary">
                Master all global hotkeys, candidate keys &amp; tray actions.
              </p>
            </GlassCard>
          </Link>
        </div>

        <div className="flex items-center gap-2 text-xs text-emerald-600 dark:text-emerald-400">
          <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
          <span>
            Tip: Open <strong>Settings Studio → Appearance Studio</strong> to
            switch between 13 built-in visual themes anytime.
          </span>
        </div>
      </div>
    </DocsShell>
  );
}
