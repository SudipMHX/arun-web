"use client";

import Link from "next/link";
import {
  ArrowRight,
  ArrowRightLeft,
  Brain,
  Cpu,
  Grid,
  Keyboard,
  Mic,
  Palette,
  ShieldCheck,
} from "lucide-react";
import { motion } from "motion/react";
import { GlassCard, SectionHeading } from "@/components/ui/glass";

const BENTO_FEATURES = [
  {
    title: "Avro-Compatible Phonetic Engine",
    description:
      "Real-time transliteration with 3 ranking modes, 159,426-word Database.db3, 749 suffixes, AutoCorrect (autodict.dct), and Personal Dictionary.",
    badge: "0.68 ms p50",
    icon: Keyboard,
    colSpan: "md:col-span-2",
    href: "/documentation/typing",
    spotlight: "rgba(249, 115, 22, 0.24)",
  },
  {
    title: "5 Fixed Layouts + XML Import",
    description:
      "Probhat, National (Jatiya), Munir Optima, Bornona, and Avro Easy built in—plus XXE-hardened .avrolayout XML import and 4-layer keymaps.",
    badge: "47-Key OSK",
    icon: Grid,
    colSpan: "md:col-span-1",
    href: "/features#layouts",
    spotlight: "rgba(56, 189, 248, 0.22)",
  },
  {
    title: "100% Offline Next-Word Prediction",
    description:
      "Compressed RadixTrie + local SQLite trigram/bigram learning suggesting up to 5 next words using only 76.81 KiB of memory.",
    badge: "76.81 KiB",
    icon: Brain,
    colSpan: "md:col-span-1",
    href: "/features#prediction",
    spotlight: "rgba(167, 139, 250, 0.22)",
  },
  {
    title: "Native Voice Typing",
    description:
      "Offline Local Whisper & Sherpa-ONNX plus optional HTTPS BYOK Cloud Whisper, adaptive VAD, and spoken Bangla punctuation.",
    badge: "Push-to-Talk",
    icon: Mic,
    colSpan: "md:col-span-1",
    href: "/documentation/voice-typing",
    spotlight: "rgba(16, 185, 129, 0.22)",
  },
  {
    title: "Unicode ↔ Bijoy 2000 & Spell Check",
    description:
      "Switch live encoding anywhere with Shift+F12 or convert documents and spell-check Bangla offline inside Settings Studio → Tools.",
    badge: "Bidirectional",
    icon: ArrowRightLeft,
    colSpan: "md:col-span-1",
    href: "/features#tools",
    spotlight: "rgba(249, 115, 22, 0.2)",
  },
  {
    title: "13-Theme Appearance Studio",
    description:
      "Choose from ARUN Sunrise Glass, Windows Fluent/Mica, Cyberpunk, Minimalist Swiss, and 9 more design languages with per-window overrides.",
    badge: "13 Themes",
    icon: Palette,
    colSpan: "md:col-span-1",
    href: "/screenshots",
    spotlight: "rgba(56, 189, 248, 0.22)",
  },
  {
    title: "Zero Telemetry. Password Protected.",
    description:
      "Automatic ES_PASSWORD & UIA IsPassword suppression blocks learning and injection in password fields and excluded apps.",
    badge: "Privacy-First",
    icon: ShieldCheck,
    colSpan: "md:col-span-1",
    href: "/privacy",
    spotlight: "rgba(16, 185, 129, 0.22)",
  },
  {
    title: "Pure Rust & GPUI Native",
    description:
      "Zero Electron, zero WebView2. A single Direct3D 11 binary (~90 MiB RAM, 923 ms cold start) with non-activating Win32 overlays.",
    badge: "Zero WebView",
    icon: Cpu,
    colSpan: "md:col-span-1",
    href: "/about",
    spotlight: "rgba(249, 115, 22, 0.24)",
  },
] as const;

export function FeatureBento() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Engineered for Craft & Speed"
        title="Everything a modern Bengali keyboard should be."
        description="Built from the ground up in Rust to respect your system resources, your privacy, and the nuances of Bengali typography."
      />

      <div className="mt-14 grid grid-cols-1 gap-4 md:grid-cols-3">
        {BENTO_FEATURES.map((feat, idx) => {
          const Icon = feat.icon;
          return (
            <motion.div
              key={feat.title}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.04 }}
              className={feat.colSpan}
            >
              <GlassCard
                spotlightColor={feat.spotlight}
                className="group flex h-full flex-col justify-between p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-surface-elevated text-accent">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="rounded-full border border-border bg-surface-muted px-2.5 py-0.5 font-mono text-[11px] font-medium text-secondary">
                      {feat.badge}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-lg font-semibold text-foreground">
                    {feat.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-secondary">
                    {feat.description}
                  </p>
                </div>

                <Link
                  href={feat.href}
                  className="mt-5 inline-flex items-center gap-1 text-xs font-semibold text-accent transition-transform group-hover:translate-x-0.5"
                >
                  Explore details
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </GlassCard>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
