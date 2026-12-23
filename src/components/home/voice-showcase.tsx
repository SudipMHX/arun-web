"use client";

import Link from "next/link";
import { ArrowRight, Lock, Mic, Radio, Volume2 } from "lucide-react";
import { useState } from "react";
import { BadgePill, GlassCard, SectionHeading } from "@/components/ui/glass";
import { cn } from "@/lib/utils";

const PROVIDERS = [
  {
    id: "local-whisper",
    name: "Local Whisper",
    badge: "Default • 100% Offline",
    description:
      "Runs whisper-cli.exe with ggml-*.bin models locally from %LOCALAPPDATA%\\arun\\models\\whisper\\. Zero internet required.",
    transcript: "আমি বাংলায় গান গাই।",
  },
  {
    id: "sherpa-onnx",
    name: "Sherpa-ONNX",
    badge: "100% Offline",
    description:
      "Fast local ONNX speech recognition via sherpa-onnx-offline.exe supporting Whisper, Transducer, and Paraformer bundles.",
    transcript: "নতুন লাইন\nশুভ সকাল, কেমন আছেন?",
  },
  {
    id: "cloud-whisper",
    name: "Cloud Whisper (BYOK)",
    badge: "HTTPS / Loopback • RAM-Only Key",
    description:
      "Bring your own OpenAI-compatible /audio/transcriptions endpoint. API keys stay strictly in RAM and are never written to disk.",
    transcript: "অরুণ ভয়েস টাইপিং চালু আছে।",
  },
] as const;

const SPOKEN_COMMANDS = [
  { say: "দাঁড়ি", out: "।", desc: "Bangla Dari" },
  { say: "কমা", out: ",", desc: "Comma" },
  { say: "প্রশ্নবোধক", out: "?", desc: "Question mark" },
  { say: "নতুন লাইন", out: "\\n", desc: "Line break" },
] as const;

export function VoiceShowcase() {
  const [selected, setSelected] = useState(0);
  const [listening, setListening] = useState(true);
  const active = PROVIDERS[selected];

  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <SectionHeading
            align="left"
            eyebrow="Native Voice Typing"
            title="Voice typing with spoken Bengali punctuation"
            description="Press or hold Ctrl+Shift+V anywhere on Windows to open the non-activating Voice Pill. Adaptive Voice Activity Detection captures audio locally without browser dependencies."
          />

          <div className="mt-8 space-y-3">
            {PROVIDERS.map((provider, idx) => (
              <button
                key={provider.id}
                type="button"
                onClick={() => setSelected(idx)}
                className={cn(
                  "w-full cursor-pointer rounded-2xl border p-4 text-left transition-all",
                  selected === idx
                    ? "glass-panel border-orange-500/40"
                    : "border-border bg-surface-muted/40 hover:border-border-strong",
                )}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-display text-sm font-semibold text-foreground">
                    {provider.name}
                  </span>
                  <span className="rounded-full border border-border bg-surface-elevated px-2.5 py-0.5 text-[11px] font-medium text-secondary">
                    {provider.badge}
                  </span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-secondary">
                  {provider.description}
                </p>
              </button>
            ))}
          </div>

          <div className="mt-6">
            <Link
              href="/documentation/voice-typing"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline underline-offset-4"
            >
              Read the Voice Typing setup guide
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="lg:col-span-6">
          <GlassCard className="p-6 sm:p-8" hoverEffect={false}>
            {/* Interactive Voice Pill */}
            <div className="rounded-2xl border border-border bg-zinc-950 p-5 text-zinc-100 shadow-xl">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => setListening(!listening)}
                    aria-label={listening ? "Pause preview" : "Resume preview"}
                    className={cn(
                      "inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-white transition",
                      listening
                        ? "bg-orange-500 shadow-md shadow-orange-500/30"
                        : "bg-zinc-800 text-zinc-400",
                    )}
                  >
                    <Mic className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-semibold text-white">
                        {listening ? "Listening..." : "Paused"}
                      </span>
                      <span className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[10px] text-sky-300">
                        {active.id}
                      </span>
                      <span className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[10px] text-zinc-300">
                        bn-BD
                      </span>
                    </div>
                    <p className="mt-0.5 text-[11px] text-zinc-400">
                      Ctrl+Shift+V • Push-to-Talk or Toggle
                    </p>
                  </div>
                </div>

                {/* 5-bar Live Meter */}
                <div className="flex items-end gap-1" aria-hidden="true">
                  {[12, 22, 18, 26, 14].map((h, idx) => (
                    <span
                      key={idx}
                      style={{ height: listening ? `${h}px` : "6px" }}
                      className={cn(
                        "w-1.5 rounded-full bg-gradient-to-t from-orange-500 to-amber-300 transition-all duration-300",
                        listening && idx % 2 === 0 && "animate-pulse",
                      )}
                    />
                  ))}
                </div>
              </div>

              <div className="mt-4 rounded-xl border border-white/10 bg-white/5 p-3.5 font-bengali text-base whitespace-pre-line text-white">
                {active.transcript}
              </div>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[11px] text-zinc-400">
                <span className="inline-flex items-center gap-1">
                  <Radio className="h-3 w-3 text-emerald-400" aria-hidden="true" />
                  16 kHz Mono PCM • Adaptive VAD
                </span>
                <span className="inline-flex items-center gap-1">
                  <Lock className="h-3 w-3 text-orange-400" aria-hidden="true" />
                  Blocked in password fields
                </span>
              </div>
            </div>

            {/* Spoken Bangla Punctuation Commands */}
            <div className="mt-6">
              <div className="flex items-center justify-between">
                <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-muted">
                  <Volume2 className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                  Spoken Bangla Punctuation
                </p>
                <BadgePill tone="sky">Automatic Spacing</BadgePill>
              </div>
              <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {SPOKEN_COMMANDS.map((cmd) => (
                  <div
                    key={cmd.say}
                    className="rounded-xl border border-border bg-surface-muted/70 p-3 text-center"
                  >
                    <p className="font-bengali text-sm font-semibold text-foreground">
                      &ldquo;{cmd.say}&rdquo;
                    </p>
                    <p className="mt-1 font-mono text-sm font-bold text-accent">
                      {cmd.out}
                    </p>
                    <p className="mt-0.5 text-[10px] text-muted">{cmd.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </GlassCard>
        </div>
      </div>
    </section>
  );
}
