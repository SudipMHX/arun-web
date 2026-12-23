import type { Metadata } from "next";
import Link from "next/link";
import { FileArchive, Package, ShieldAlert, Terminal, Trash2 } from "lucide-react";
import { DocsShell } from "@/components/docs-shell";
import { BadgePill, GlassCard } from "@/components/ui/glass";
import { RELEASE_ARTIFACTS } from "@/data/site";

export const metadata: Metadata = {
  title: "Installation & Setup Guide",
  description:
    "Install Arun on Windows 10/11 using the per-user NSIS setup or Portable ZIP, configure CLI flags (--portable, --autostart), and uninstall cleanly.",
};

export default function InstallationDocsPage() {
  return (
    <DocsShell
      breadcrumbs={[
        { label: "Documentation", href: "/documentation" },
        { label: "Installation & Setup" },
      ]}
    >
      <div className="space-y-8">
        <div>
          <BadgePill tone="amber">Setup Guide</BadgePill>
          <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            Installation &amp; Setup
          </h1>
          <p className="mt-3 text-base text-secondary">
            Choose between the standard per-user Windows Installer (NSIS) or the
            self-contained Portable ZIP archive. Neither requires Administrator
            elevation.
          </p>
        </div>

        <GlassCard className="p-6">
          <h2 className="flex items-center gap-2 font-display text-xl font-bold text-foreground">
            <Package className="h-5 w-5 text-accent" aria-hidden="true" />
            Option 1: Windows Installer (NSIS — Recommended)
          </h2>
          <ol className="mt-4 list-inside list-decimal space-y-2 text-sm text-secondary">
            <li>
              Obtain{" "}
              <code className="font-mono text-xs text-foreground">
                {RELEASE_ARTIFACTS.installer.filename}
              </code>{" "}
              from the{" "}
              <Link href="/download" className="font-semibold text-accent underline">
                Download page
              </Link>{" "}
              and verify its SHA-256 checksum.
            </li>
            <li>
              Run the installer—it installs cleanly in per-user mode to{" "}
              <code className="font-mono text-xs">%LOCALAPPDATA%\ARUN</code>{" "}
              with no Administrator prompt.
            </li>
            <li>
              Launch <strong>ARUN</strong> from the Start Menu. User settings and
              databases are stored under{" "}
              <code className="font-mono text-xs">
                %APPDATA%\app.arun.keyboard\
              </code>
              .
            </li>
          </ol>
        </GlassCard>

        <GlassCard id="portable" className="p-6">
          <h2 className="flex items-center gap-2 font-display text-xl font-bold text-foreground">
            <FileArchive className="h-5 w-5 text-sky-500" aria-hidden="true" />
            Option 2: Portable ZIP (<code className="font-mono text-base">arun.portable</code>)
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-secondary">
            Extract{" "}
            <code className="font-mono text-xs">
              {RELEASE_ARTIFACTS.portable.filename}
            </code>{" "}
            to any folder or USB drive, keeping{" "}
            <code className="font-mono text-xs">arun-desktop.exe</code> beside
            its <code className="font-mono text-xs">assets/</code> folder and{" "}
            <code className="font-mono text-xs">arun.portable</code> marker
            file.
          </p>
          <ul className="mt-3 list-inside list-disc space-y-1.5 text-sm text-secondary">
            <li>
              Configuration (<code className="font-mono text-xs">config.json</code>,
              custom layouts, AutoCorrect) is saved in{" "}
              <code className="font-mono text-xs">.\data\config\</code>.
            </li>
            <li>
              Next-word learning (<code className="font-mono text-xs">learning.db</code>)
              and <code className="font-mono text-xs">personal_dict.txt</code> stay
              in <code className="font-mono text-xs">.\data\</code> without
              touching <code className="font-mono text-xs">%APPDATA%</code>.
            </li>
          </ul>
        </GlassCard>

        <GlassCard className="p-6">
          <h2 className="flex items-center gap-2 font-display text-xl font-bold text-foreground">
            <Terminal className="h-5 w-5 text-emerald-500" aria-hidden="true" />
            Command-Line Flags
          </h2>
          <div className="mt-4 space-y-3 text-sm text-secondary">
            <div className="rounded-xl border border-border bg-surface-muted/60 p-3">
              <code className="font-mono text-xs font-semibold text-foreground">
                arun-desktop.exe --version
              </code>{" "}
              <span className="text-xs text-muted">(or -V)</span>
              <p className="mt-1 text-xs">
                Prints <code className="font-mono">অরুণ : ARUN 0.1.0</code> and exits.
              </p>
            </div>
            <div className="rounded-xl border border-border bg-surface-muted/60 p-3">
              <code className="font-mono text-xs font-semibold text-foreground">
                arun-desktop.exe --portable
              </code>
              <p className="mt-1 text-xs">
                Forces portable <code className="font-mono">.\data\</code> storage
                for the active session.
              </p>
            </div>
            <div className="rounded-xl border border-border bg-surface-muted/60 p-3">
              <code className="font-mono text-xs font-semibold text-foreground">
                arun-desktop.exe --autostart
              </code>
              <p className="mt-1 text-xs">
                Starts silently in the Windows system tray (used automatically when{" "}
                <em>Start ARUN with Windows</em> is enabled via{" "}
                <code className="font-mono">HKCU\...\Run\ARUN</code>).
              </p>
            </div>
          </div>
        </GlassCard>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <GlassCard className="p-6">
            <h2 className="flex items-center gap-2 font-display text-lg font-bold text-foreground">
              <ShieldAlert className="h-4 w-4 text-amber-500" aria-hidden="true" />
              Windows SmartScreen
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-secondary">
              Unsigned open-source executables may trigger SmartScreen on first
              run. Confirm your SHA-256 hash matches{" "}
              <code className="font-mono text-xs">SHA256SUMS.txt</code> (or build
              from source), then click <strong>More info → Run anyway</strong>.
            </p>
          </GlassCard>

          <GlassCard className="p-6">
            <h2 className="flex items-center gap-2 font-display text-lg font-bold text-foreground">
              <Trash2 className="h-4 w-4 text-rose-500" aria-hidden="true" />
              Clean Uninstallation
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-secondary">
              Right-click the ARUN tray icon and choose <strong>Exit</strong>,
              then uninstall via <strong>Windows Settings → Apps → Installed apps</strong>.
              The uninstaller automatically removes the{" "}
              <code className="font-mono text-xs">HKCU\...\Run\ARUN</code>{" "}
              autostart entry.
            </p>
          </GlassCard>
        </div>
      </div>
    </DocsShell>
  );
}
