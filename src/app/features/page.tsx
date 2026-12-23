import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ArrowRightLeft,
  Brain,
  CheckCircle2,
  Clock,
  Cpu,
  Grid,
  Keyboard,
  Mic,
  Palette,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { BadgePill, GlassCard, SectionHeading } from "@/components/ui/glass";
import { FIXED_LAYOUTS, ROADMAP_ITEMS, THEMES_SHOWCASE } from "@/data/site";

export const metadata: Metadata = {
  title: "Features",
  description:
    "Explore Arun's Avro-compatible phonetic engine, 5 fixed Bengali keyboard layouts, offline N-gram prediction, native voice typing, Unicode ↔ Bijoy 2000 converter, and 13-theme Appearance Studio.",
};

export default function FeaturesPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl text-center">
        <BadgePill tone="amber">Complete Feature Overview &bull; v0.1.0</BadgePill>
        <h1 className="mt-5 font-display text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl">
          Precision Bengali input, engineered in pure Rust.
        </h1>
        <p className="mt-4 text-base leading-relaxed text-secondary sm:text-lg">
          Every core feature below is implemented and verified in the Arun
          v0.1.0 GPUI desktop release—with planned future milestones clearly
          separated.
        </p>
      </div>

      {/* Core Feature Deep-Dives */}
      <div className="mt-16 space-y-8">
        {/* 1. Phonetic */}
        <GlassCard id="phonetic" className="p-7 sm:p-9">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-accent">
                <Keyboard className="h-4 w-4" aria-hidden="true" />
                Phonetic Transliteration
              </div>
              <h2 className="mt-2 font-display text-2xl font-bold text-foreground">
                Avro-Compatible Phonetic Engine
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-secondary">
                Type natural Romanized Bangla and get instant candidate ranking
                across <strong>159,426 dictionary words</strong> and{" "}
                <strong>749 suffixes</strong> from{" "}
                <code className="font-mono text-xs">Database.db3</code>, paired
                with <code className="font-mono text-xs">autodict.dct</code>{" "}
                AutoCorrect and your Personal Dictionary.
              </p>
              <ul className="mt-5 grid grid-cols-1 gap-2.5 text-sm text-secondary sm:grid-cols-2">
                {[
                  "3 ranking modes: Char + Dictionary, Dictionary Focus, Only Phonetic",
                  "Classic Preview (floating popup) or Live Inline composition",
                  "Candidate selection memory & Tab browsing",
                  "Jo + Nukta (য়) toggle, Pipe-to-Dari (| → ।) & Smart Quotes",
                ].map((pt) => (
                  <li key={pt} className="flex items-start gap-2">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500"
                      aria-hidden="true"
                    />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex flex-col justify-center rounded-2xl border border-border bg-surface-muted/60 p-5 lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                Measured Hot-Path Latency
              </p>
              <p className="mt-2 font-display text-3xl font-bold text-foreground">
                0.68 ms <span className="text-base font-normal text-secondary">p50</span>
              </p>
              <p className="mt-1 text-xs text-secondary">
                Single-keystroke DB-backed IME pipeline (1.17 ms p99) — over 4×
                faster than the 5 ms human-perceptible threshold.
              </p>
              <Link
                href="/documentation/typing"
                className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-accent hover:underline"
              >
                Read Phonetic Guide <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </GlassCard>

        {/* 2. Fixed Layouts */}
        <GlassCard id="layouts" className="p-7 sm:p-9">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-sky-500">
            <Grid className="h-4 w-4" aria-hidden="true" />
            Positional Keyboards &amp; Avro Mouse
          </div>
          <h2 className="mt-2 font-display text-2xl font-bold text-foreground">
            5 Built-In Fixed Layouts + Custom{" "}
            <code className="font-mono text-xl">.avrolayout</code> Import
          </h2>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-secondary">
            Switch instantly between Avro Phonetic and 5 standard positional
            layouts, inspect interactive 4-layer keymaps (Normal, Shift, AltGr,
            Shift+AltGr), or import custom Avro v5 XML layouts safely through an
            XXE/DTD-hardened parser.
          </p>
          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {FIXED_LAYOUTS.map((layout) => (
              <div
                key={layout.id}
                className="rounded-xl border border-border bg-surface-muted/60 p-4"
              >
                <p className="font-display text-sm font-semibold text-foreground">
                  {layout.name}
                </p>
                <p className="mt-0.5 text-[11px] text-accent">{layout.author}</p>
                <p className="mt-2 text-xs leading-relaxed text-secondary">
                  {layout.description}
                </p>
              </div>
            ))}
          </div>
        </GlassCard>

        {/* 3. Prediction & Voice */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <GlassCard id="prediction" className="p-7">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-violet-500">
              <Brain className="h-4 w-4" aria-hidden="true" />
              Local Intelligence
            </div>
            <h2 className="mt-2 font-display text-2xl font-bold text-foreground">
              100% Offline Next-Word Prediction
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-secondary">
              A compressed UTF-8 <code className="font-mono text-xs">RadixTrie</code>{" "}
              and local SQLite trigram/bigram database suggest up to 5 next
              words after every committed word—consuming just{" "}
              <strong>76.81 KiB</strong> of memory.
            </p>
            <ul className="mt-4 space-y-2 text-sm text-secondary">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" aria-hidden="true" />
                Accept predictions with <kbd className="rounded border border-border px-1 font-mono text-xs">1–5</kbd>,{" "}
                <kbd className="rounded border border-border px-1 font-mono text-xs">Tab</kbd>, or click
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" aria-hidden="true" />
                Pause Learning or Clear Learned History at any time
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" aria-hidden="true" />
                Exclude sensitive apps (e.g., <code className="font-mono text-xs">keepassxc.exe</code>,{" "}
                <code className="font-mono text-xs">bitwarden.exe</code>)
              </li>
            </ul>
          </GlassCard>

          <GlassCard id="voice" className="p-7">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-500">
              <Mic className="h-4 w-4" aria-hidden="true" />
              Native Audio &amp; STT
            </div>
            <h2 className="mt-2 font-display text-2xl font-bold text-foreground">
              Voice Typing with Spoken Punctuation
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-secondary">
              Native 16 kHz PCM audio capture via <code className="font-mono text-xs">cpal</code>{" "}
              with adaptive Voice Activity Detection (VAD) and three pluggable
              speech providers—no WebView required.
            </p>
            <ul className="mt-4 space-y-2 text-sm text-secondary">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" aria-hidden="true" />
                Offline <strong>Local Whisper</strong> (<code className="font-mono text-xs">whisper-cli.exe</code>) &amp;{" "}
                <strong>Sherpa-ONNX</strong>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" aria-hidden="true" />
                Optional <strong>Cloud Whisper (BYOK)</strong> with RAM-only API keys
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" aria-hidden="true" />
                Spoken punctuation: <span className="font-bengali">দাঁড়ি, কমা, প্রশ্নবোধক, নতুন লাইন</span>
              </li>
            </ul>
          </GlassCard>
        </div>

        {/* 4. Tools & Appearance */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <GlassCard id="tools" className="p-7">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-accent">
              <ArrowRightLeft className="h-4 w-4" aria-hidden="true" />
              Publishing &amp; Proofing
            </div>
            <h2 className="mt-2 font-display text-2xl font-bold text-foreground">
              Unicode ↔ Bijoy 2000 &amp; Spell Checker
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-secondary">
              Toggle live typing output between Unicode and legacy Bijoy 2000
              ANSI anytime using{" "}
              <kbd className="rounded border border-border px-1.5 py-0.5 font-mono text-xs">
                Shift+F12
              </kbd>
              , or open Settings Studio → Tools to convert entire passages and
              check Bengali spelling offline with up to 10 correction
              suggestions per word.
            </p>
          </GlassCard>

          <GlassCard id="themes" className="p-7">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-sky-500">
              <Palette className="h-4 w-4" aria-hidden="true" />
              Appearance Studio
            </div>
            <h2 className="mt-2 font-display text-2xl font-bold text-foreground">
              13 Built-In Design Languages
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-secondary">
              Personalize all 5 windows independently with Light/Dark/System
              modes, accent pickers, corner radius, Bangla display fonts
              (Kalpurush, Noto Sans Bengali, Hind Siliguri, Nirmala UI),
              Low-Performance Mode, and JSON preset sharing.
            </p>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {THEMES_SHOWCASE.map((t) => (
                <span
                  key={t.id}
                  className="rounded-lg border border-border bg-surface-muted px-2 py-0.5 text-[11px] text-secondary"
                >
                  {t.name}
                </span>
              ))}
            </div>
          </GlassCard>
        </div>

        {/* 5. Windows Systems & Security */}
        <GlassCard className="p-7 sm:p-9">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-500">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                Hardened Windows Integration
              </div>
              <h2 className="mt-2 font-display text-2xl font-bold text-foreground">
                Non-blocking Win32 hooks &amp; password protection
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-secondary">
                A dedicated <code className="font-mono text-xs">arun-win32-hook</code>{" "}
                thread runs <code className="font-mono text-xs">WH_KEYBOARD_LL</code>,{" "}
                <code className="font-mono text-xs">WH_MOUSE_LL</code>, and{" "}
                <code className="font-mono text-xs">SetWinEventHook</code> with
                anti-recursion <code className="font-mono text-xs">ARUN_INJECTED_TAG</code>{" "}
                and automatic <code className="font-mono text-xs">ES_PASSWORD</code> /
                UIA password suppression.
              </p>
            </div>
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-accent">
                <Cpu className="h-4 w-4" aria-hidden="true" />
                Resilience &amp; Portability
              </div>
              <h2 className="mt-2 font-display text-2xl font-bold text-foreground">
                Corrupt-file quarantine &amp; Portable mode
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-secondary">
                If <code className="font-mono text-xs">config.json</code> or{" "}
                <code className="font-mono text-xs">learning.db</code> is ever
                corrupted, Arun quarantines the file as{" "}
                <code className="font-mono text-xs">.corrupt.*</code> and recovers
                cleanly. Drop an <code className="font-mono text-xs">arun.portable</code>{" "}
                file beside the binary to keep all settings in{" "}
                <code className="font-mono text-xs">.\data\</code>.
              </p>
            </div>
          </div>
        </GlassCard>
      </div>

      {/* Implemented vs Planned */}
      <section className="mt-20">
        <SectionHeading
          eyebrow="Transparency"
          title="Implemented in v0.1.0 vs. Planned"
          description="We clearly separate capabilities shipped today from items on our future roadmap."
        />
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <GlassCard className="p-6">
            <h3 className="flex items-center gap-2 font-display text-lg font-semibold text-foreground">
              <Sparkles className="h-4 w-4 text-emerald-500" aria-hidden="true" />
              Implemented in v0.1.0
            </h3>
            <ul className="mt-4 space-y-3">
              {ROADMAP_ITEMS.implemented.map((item) => (
                <li
                  key={item.title}
                  className="rounded-xl border border-border bg-surface-muted/50 p-3.5"
                >
                  <p className="text-sm font-semibold text-foreground">
                    {item.title}
                  </p>
                  <p className="mt-1 text-xs text-secondary">{item.description}</p>
                </li>
              ))}
            </ul>
          </GlassCard>

          <GlassCard className="p-6">
            <h3 className="flex items-center gap-2 font-display text-lg font-semibold text-foreground">
              <Clock className="h-4 w-4 text-amber-500" aria-hidden="true" />
              Planned &amp; Exploring
            </h3>
            <ul className="mt-4 space-y-3">
              {ROADMAP_ITEMS.planned.map((item) => (
                <li
                  key={item.title}
                  className="rounded-xl border border-border bg-surface-muted/50 p-3.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm font-semibold text-foreground">
                      {item.title}
                    </p>
                    <span className="rounded-full border border-border bg-surface-elevated px-2 py-0.5 text-[10px] font-medium text-muted">
                      {item.status}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-secondary">{item.description}</p>
                </li>
              ))}
            </ul>
          </GlassCard>
        </div>
      </section>
    </div>
  );
}
