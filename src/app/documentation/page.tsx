import type { Metadata } from "next";
import Link from "next/link";
import { BookOpen, Keyboard, Mic, Rocket } from "lucide-react";
import { DocsSearch } from "@/components/docs-search";
import { DocsShell } from "@/components/docs-shell";
import { BadgePill, GlassCard } from "@/components/ui/glass";

export const metadata: Metadata = {
  title: "Documentation",
  description:
    "Official Arun (অরুণ) documentation hub: installation, getting started, Bengali phonetic and fixed layout typing, voice typing, and keyboard shortcuts.",
};

export default function DocumentationHomePage() {
  return (
    <DocsShell breadcrumbs={[{ label: "Documentation" }]}>
      <div className="space-y-8">
        <div>
          <BadgePill tone="amber">
            <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
            Official Manual &bull; v0.1.0
          </BadgePill>
          <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-foreground">
            Arun Documentation
          </h1>
          <p className="mt-3 text-base leading-relaxed text-secondary">
            Guides to install, configure, and use Arun (অরুণ) on Windows 10 and
            Windows 11, from typing your first phonetic sentence to setting up
            offline Whisper voice typing.
          </p>
        </div>

        {/* Quick Paths */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Link href="/documentation/getting-started">
            <GlassCard className="p-4">
              <Rocket className="h-5 w-5 text-accent" aria-hidden="true" />
              <p className="mt-2.5 font-display text-sm font-bold text-foreground">
                5-Minute Quick Start
              </p>
              <p className="mt-1 text-xs text-secondary">
                Toggle with F12 and type বাংলা immediately.
              </p>
            </GlassCard>
          </Link>
          <Link href="/documentation/typing">
            <GlassCard className="p-4">
              <Keyboard className="h-5 w-5 text-sky-500" aria-hidden="true" />
              <p className="mt-2.5 font-display text-sm font-bold text-foreground">
                Phonetic &amp; Fixed Layouts
              </p>
              <p className="mt-1 text-xs text-secondary">
                Avro rules, 5 layouts, Bijoy &amp; Spell Check.
              </p>
            </GlassCard>
          </Link>
          <Link href="/documentation/voice-typing">
            <GlassCard className="p-4">
              <Mic className="h-5 w-5 text-emerald-500" aria-hidden="true" />
              <p className="mt-2.5 font-display text-sm font-bold text-foreground">
                Offline Voice Setup
              </p>
              <p className="mt-1 text-xs text-secondary">
                Local Whisper, Sherpa-ONNX &amp; spoken commands.
              </p>
            </GlassCard>
          </Link>
        </div>

        {/* Searchable Topic Grid */}
        <DocsSearch />
      </div>
    </DocsShell>
  );
}
