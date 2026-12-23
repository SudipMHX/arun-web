import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  Bot,
  Code2,
  Compass,
  Heart,
  Mail,
  ShieldCheck,
  Sunrise,
} from "lucide-react";
import { GitHubIcon } from "@/components/ui/icons";
import { BadgePill, GlassCard, SectionHeading } from "@/components/ui/glass";
import { FIXED_LAYOUTS, SITE } from "@/data/site";

export const metadata: Metadata = {
  title: "About Arun",
  description:
    "Learn about the vision, mission, engineering architecture, developer Mahatab Hossen Sudip, AI engineering partner Gemini Hydrogen, and open-source credits behind Arun (অরুণ).",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      {/* Hero */}
      <div className="mx-auto max-w-3xl text-center">
        <div className="mb-4 flex justify-center">
          <Image
            src="/images/arun-logo.png"
            alt="Arun (অরুণ) logo"
            width={64}
            height={64}
            className="h-16 w-16 rounded-2xl object-contain"
          />
        </div>
        <BadgePill tone="amber">Dawn / Rising Sun &bull; অরুণ</BadgePill>
        <h1 className="mt-5 font-display text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl">
          Built for the future of Bengali typing on Windows.
        </h1>
        <p className="mt-4 text-base leading-relaxed text-secondary sm:text-lg">
          &ldquo;Arun&rdquo; (অরুণ) means the rising sun at dawn—symbolizing a
          fresh, lightweight, open-source chapter for Bengali input software on
          modern Windows 10 and Windows 11.
        </p>
      </div>

      {/* Vision & Mission */}
      <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-2">
        <GlassCard className="p-7">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-accent">
            <Sunrise className="h-4 w-4" aria-hidden="true" />
            Vision
          </div>
          <h2 className="mt-2 font-display text-2xl font-bold text-foreground">
            Effortless Bengali expression in every Windows app
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-secondary">
            Writing Bengali on desktop should feel instantaneous, modern, and
            respectful of user privacy—whether composing emails in a browser,
            editing code, publishing with legacy Bijoy fonts, or dictating by
            voice offline.
          </p>
        </GlassCard>

        <GlassCard className="p-7">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-sky-500">
            <Compass className="h-4 w-4" aria-hidden="true" />
            Mission &amp; Craft
          </div>
          <h2 className="mt-2 font-display text-2xl font-bold text-foreground">
            Native performance with zero telemetry
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-secondary">
            By pairing clean-room Rust engines with GPUI (Direct3D 11 /
            DirectWrite) and native Win32 hooks, Arun delivers sub-millisecond
            transliteration and rich visual customization while keeping memory
            around ~90 MiB and keeping typed text 100% on your device.
          </p>
        </GlassCard>
      </div>

      {/* Development Story & Architecture */}
      <section className="mt-20">
        <SectionHeading
          eyebrow="Engineering Story"
          title="From clean-room foundation to pure GPUI"
          description="Arun progressed through 8 disciplined engineering phases plus a full GPUI desktop migration—eliminating WebView2 in favor of a single native Rust binary."
        />
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          <GlassCard className="p-6">
            <Code2 className="h-5 w-5 text-accent" aria-hidden="true" />
            <h3 className="mt-4 font-display text-lg font-semibold text-foreground">
              7-Crate Rust Workspace
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-secondary">
              Clean separation across <code className="font-mono text-xs">arun-core</code>,{" "}
              <code className="font-mono text-xs">arun-phonetic</code>,{" "}
              <code className="font-mono text-xs">arun-layouts</code>,{" "}
              <code className="font-mono text-xs">arun-predict</code>,{" "}
              <code className="font-mono text-xs">arun-hook</code>,{" "}
              <code className="font-mono text-xs">arun-voice</code>, and{" "}
              <code className="font-mono text-xs">arun-runtime</code> powering{" "}
              <code className="font-mono text-xs">apps/arun-gpui</code>.
            </p>
          </GlassCard>

          <GlassCard className="p-6">
            <ShieldCheck className="h-5 w-5 text-emerald-500" aria-hidden="true" />
            <h3 className="mt-4 font-display text-lg font-semibold text-foreground">
              Audited &amp; Verified
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-secondary">
              Protected against XML XXE/DTD attacks, path traversal, CSS theme
              injection, recursive SendInput loops, and password-field learning
              leaks—verified by 341+ deterministic automated tests.
            </p>
          </GlassCard>

          <GlassCard className="p-6">
            <Heart className="h-5 w-5 text-rose-500" aria-hidden="true" />
            <h3 className="mt-4 font-display text-lg font-semibold text-foreground">
              Respecting Open Heritage
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-secondary">
              Arun honors the open-source Bengali typing ecosystem pioneered by
              OmicronLab Avro Keyboard, incorporating MPL-2.0 dictionary and
              layout resources with full attribution.
            </p>
          </GlassCard>
        </div>
      </section>

      {/* Developer & AI Agent */}
      <section className="mt-20">
        <SectionHeading
          eyebrow="People & AI Collaboration"
          title="Created and engineered by"
        />
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          <GlassCard className="p-7">
            <BadgePill tone="amber">Creator &amp; Maintainer</BadgePill>
            <h3 className="mt-4 font-display text-2xl font-bold text-foreground">
              {SITE.developer}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-secondary">
              Product vision, direction, testing, and stewardship of the Arun
              (অরুণ) open-source Bengali typing suite for Windows.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={SITE.githubProfile}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface-elevated px-3.5 py-2 text-xs font-semibold text-foreground hover:border-border-strong"
              >
                <GitHubIcon className="h-4 w-4" />
                github.com/SudipMHX
              </a>
              <a
                href={`mailto:${SITE.email}`}
                className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface-elevated px-3.5 py-2 text-xs font-semibold text-foreground hover:border-border-strong"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                {SITE.email}
              </a>
            </div>
          </GlassCard>

          <GlassCard className="p-7" spotlightColor="rgba(56, 189, 248, 0.24)">
            <BadgePill tone="sky">AI Engineering Partner</BadgePill>
            <div className="mt-4 flex items-center gap-2.5">
              <Bot className="h-6 w-6 text-sky-500" aria-hidden="true" />
              <h3 className="font-display text-2xl font-bold text-foreground">
                {SITE.aiAgent}
              </h3>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-secondary">
              Collaborated across architecture analysis, Rust core crates,
              Windows hook and GPUI implementation, security audits,
              performance benchmarks, and this official website.
            </p>
          </GlassCard>
        </div>
      </section>

      {/* Credits */}
      <section className="mt-20">
        <GlassCard className="p-7 sm:p-8">
          <h2 className="font-display text-xl font-bold text-foreground">
            Open-Source Credits &amp; Attributions
          </h2>
          <p className="mt-2 text-sm text-secondary">
            Full license texts are available on the{" "}
            <Link href="/license" className="font-semibold text-accent underline">
              License page
            </Link>
            .
          </p>
          <div className="mt-5 grid grid-cols-1 gap-4 text-sm text-secondary sm:grid-cols-2">
            <div>
              <p className="font-semibold text-foreground">
                Dictionaries &amp; Source (MPL-2.0)
              </p>
              <p className="mt-1 text-xs leading-relaxed">
                Arun source code and bundled Bangla word/AutoCorrect dictionaries
                (adapted from OmicronLab Avro Keyboard resources) are licensed
                under Mozilla Public License 2.0.
              </p>
            </div>
            <div>
              <p className="font-semibold text-foreground">
                Bundled Layout Authors (MPL-2.0)
              </p>
              <ul className="mt-1 space-y-1 text-xs">
                {FIXED_LAYOUTS.map((l) => (
                  <li key={l.id}>
                    <strong>{l.name}</strong> — {l.author}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </GlassCard>
      </section>
    </div>
  );
}
