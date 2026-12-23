import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Download,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { GitHubIcon } from "@/components/ui/icons";
import { DesktopMockup } from "@/components/home/desktop-mockup";
import { FeatureBento } from "@/components/home/feature-bento";
import { ReleaseCta } from "@/components/home/release-cta";
import { TypingPlayground } from "@/components/home/typing-playground";
import { VoiceShowcase } from "@/components/home/voice-showcase";
import { WhyArun } from "@/components/home/why-arun";
import { ScreenshotsGallery } from "@/components/screenshots-gallery";
import { BadgePill, SectionHeading } from "@/components/ui/glass";
import { SITE } from "@/data/site";

export default function HomePage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative mx-auto max-w-7xl px-4 pt-16 pb-14 sm:px-6 sm:pt-24 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <div className="mb-6 flex flex-wrap items-center justify-center gap-2.5">
            <BadgePill tone="amber">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              v{SITE.version} GPUI Native Edition
            </BadgePill>
            <BadgePill tone="neutral">Windows 10 &amp; 11 (x64)</BadgePill>
            <BadgePill tone="emerald">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              Zero Telemetry
            </BadgePill>
          </div>

          <div className="mb-4 flex items-center justify-center gap-3">
            <Image
              src="/images/arun-logo.png"
              alt="Arun emblem"
              width={56}
              height={56}
              priority
              className="h-12 w-12 rounded-2xl object-contain sm:h-14 sm:w-14"
            />
            <span className="font-bengali text-2xl font-bold text-accent sm:text-3xl">
              অরুণ
            </span>
          </div>

          <h1 className="font-display text-4xl font-extrabold tracking-tight text-foreground sm:text-6xl lg:text-[4.1rem] lg:leading-[1.06]">
            Bangla Typing,{" "}
            <span className="bg-gradient-to-r from-orange-500 via-amber-500 to-sky-500 bg-clip-text text-transparent">
              Reimagined.
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-secondary sm:text-xl">
            Arun is a modern, privacy-first Bengali typing application for
            Windows. Built purely with Rust and GPUI for sub-millisecond
            phonetic transliteration, 5 fixed layouts, offline prediction, and
            native voice typing—without WebView bloat.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
            <Link
              href="/download"
              className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-orange-500 to-amber-500 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-orange-500/25 transition hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Download for Windows
            </Link>
            <a
              href={SITE.githubRepo}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-pill inline-flex items-center gap-2 rounded-2xl px-6 py-3.5 text-sm font-semibold text-foreground transition hover:border-border-strong"
            >
              <GitHubIcon className="h-4 w-4" />
              View on GitHub
            </a>
            <Link
              href="/documentation/getting-started"
              className="inline-flex items-center gap-1.5 rounded-2xl px-4 py-3 text-sm font-medium text-secondary transition hover:text-foreground"
            >
              Quick Start
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Realistic Desktop Application Mockup */}
        <div className="mt-14 sm:mt-16">
          <DesktopMockup />
        </div>
      </section>

      {/* Feature Highlights Bento */}
      <FeatureBento />

      {/* Interactive Bengali & English Typing Demo */}
      <TypingPlayground />

      {/* Voice Typing Showcase */}
      <VoiceShowcase />

      {/* Product Screenshots Preview */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Interface Gallery"
          title="Five native GPUI surfaces. Zero focus stealing."
          description="Settings Studio, Candidate Popup, Floating Top Bar, Voice Pill, and Avro Mouse On-Screen Keyboard—crafted for clarity and speed."
        />
        <div className="mt-12">
          <ScreenshotsGallery limit={3} />
        </div>
        <div className="mt-8 text-center">
          <Link
            href="/screenshots"
            className="glass-pill inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold text-foreground hover:border-border-strong"
          >
            Explore all 7 interface views
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* Why Choose Arun & Verified Benchmarks */}
      <WhyArun />

      {/* Latest Release & Community CTA */}
      <ReleaseCta />
    </div>
  );
}
