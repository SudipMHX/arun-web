"use client";

import Image from "next/image";
import {
  Activity,
  CheckCircle2,
  Keyboard,
  Layers,
  Mic,
  Palette,
  Shield,
  Sparkles,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { cn } from "@/lib/utils";

type MockupTab = "studio" | "overlays" | "themes";

const STUDIO_TABS = [
  "Dashboard",
  "General",
  "Phonetic Typing",
  "Keyboard Layouts",
  "Next-Word Prediction",
  "Voice Typing",
  "Appearance Studio",
  "Shortcuts",
  "Dictionary",
  "Tools",
  "About ARUN",
] as const;

const PREVIEW_THEMES = [
  {
    id: "liquid-glass",
    name: "ARUN Sunrise Glass",
    bg: "from-slate-950 via-zinc-900 to-orange-950/40",
    accent: "bg-orange-500",
    accentText: "text-orange-400",
    border: "border-orange-500/30",
  },
  {
    id: "windows-fluent",
    name: "Windows Fluent / Mica",
    bg: "from-slate-950 via-slate-900 to-sky-950/40",
    accent: "bg-sky-500",
    accentText: "text-sky-400",
    border: "border-sky-500/30",
  },
  {
    id: "cyberpunk",
    name: "Cyberpunk",
    bg: "from-zinc-950 via-fuchsia-950/40 to-cyan-950/35",
    accent: "bg-rose-500",
    accentText: "text-cyan-400",
    border: "border-cyan-400/35",
  },
  {
    id: "minimalist-swiss",
    name: "Minimalist / Swiss",
    bg: "from-zinc-950 via-zinc-900 to-zinc-950",
    accent: "bg-red-500",
    accentText: "text-red-400",
    border: "border-zinc-700",
  },
] as const;

export function DesktopMockup() {
  const [activeTab, setActiveTab] = useState<MockupTab>("studio");
  const [banglaActive, setBanglaActive] = useState(true);
  const [encoding, setEncoding] = useState<"Unicode" | "Bijoy ANSI">("Unicode");
  const [selectedCandidate, setSelectedCandidate] = useState(0);
  const [selectedTheme, setSelectedTheme] = useState(0);

  const candidates = [
    { word: "বাংলাদেশ", badge: "Dictionary" },
    { word: "বাংলাদেশের", badge: "Suffix" },
    { word: "বাঙলাদেশ", badge: "Phonetic" },
  ];

  const theme = PREVIEW_THEMES[selectedTheme];

  return (
    <div className="mx-auto w-full max-w-6xl">
      {/* Interactive Surface Switcher */}
      <div className="mb-4 flex flex-wrap items-center justify-center gap-2">
        {(
          [
            { id: "studio", label: "Settings Studio & Candidate Popup", icon: Layers },
            { id: "overlays", label: "Floating Top Bar & Avro Mouse", icon: Keyboard },
            { id: "themes", label: "13-Theme Appearance Studio", icon: Palette },
          ] as const
        ).map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "inline-flex cursor-pointer items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-medium transition-all",
                active
                  ? "border-orange-500/40 bg-orange-500/15 text-foreground shadow-sm"
                  : "border-border bg-surface-elevated text-secondary hover:border-border-strong hover:text-foreground",
              )}
            >
              <Icon className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Simulated Windows 11 GPUI Frame */}
      <div className="glass-panel relative overflow-hidden rounded-3xl p-2 sm:p-3">
        <div
          className={cn(
            "relative overflow-hidden rounded-2xl border bg-gradient-to-br text-zinc-100 transition-colors duration-300",
            theme.bg,
            theme.border,
          )}
        >
          {/* Window Chrome */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-black/30 px-4 py-2.5">
            <div className="flex items-center gap-2.5">
              <Image
                src="/images/arun-logo.png"
                alt="Arun desktop icon"
                width={20}
                height={20}
                className="h-5 w-5 rounded object-contain"
              />
              <span className="text-xs font-semibold tracking-tight text-white">
                অরুণ : ARUN Settings Studio
              </span>
              <span className="hidden rounded-full border border-white/15 bg-white/5 px-2 py-0.5 font-mono text-[10px] text-zinc-300 sm:inline-block">
                GPUI 0.3 • D3D11
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  setEncoding(encoding === "Unicode" ? "Bijoy ANSI" : "Unicode")
                }
                className="cursor-pointer rounded-lg border border-white/15 bg-white/5 px-2.5 py-1 font-mono text-[11px] text-zinc-200 transition hover:bg-white/10"
              >
                {encoding}
              </button>
              <button
                type="button"
                onClick={() => setBanglaActive(!banglaActive)}
                className={cn(
                  "cursor-pointer rounded-lg px-2.5 py-1 text-[11px] font-semibold transition",
                  banglaActive
                    ? `${theme.accent} text-white`
                    : "border border-white/20 bg-white/10 text-zinc-200",
                )}
              >
                {banglaActive ? "● বাংলা Active" : "● English"}
              </button>
            </div>
          </div>

          <AnimatePresence mode="wait">
            {activeTab === "studio" ? (
              <motion.div
                key="studio"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="grid grid-cols-1 lg:grid-cols-12"
              >
                {/* Sidebar */}
                <div className="hidden border-r border-white/10 bg-black/25 p-3 lg:col-span-3 lg:block">
                  <p className="mb-2 px-2 text-[10px] font-semibold uppercase tracking-widest text-zinc-400">
                    Settings Studio
                  </p>
                  <ul className="space-y-0.5">
                    {STUDIO_TABS.map((item, idx) => (
                      <li
                        key={item}
                        className={cn(
                          "rounded-lg px-2.5 py-1.5 text-xs",
                          idx === 0
                            ? "bg-white/12 font-semibold text-white"
                            : "text-zinc-400",
                        )}
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Dashboard Content + Floating Candidate Popup */}
                <div className="relative p-5 sm:p-6 lg:col-span-9">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold text-zinc-200">
                          System Readiness
                        </span>
                        <CheckCircle2
                          className="h-4 w-4 text-emerald-400"
                          aria-hidden="true"
                        />
                      </div>
                      <dl className="mt-3 space-y-2 text-xs">
                        <div className="flex justify-between">
                          <dt className="text-zinc-400">Keyboard Hook</dt>
                          <dd className="font-mono text-emerald-400">
                            WH_KEYBOARD_LL OK
                          </dd>
                        </div>
                        <div className="flex justify-between">
                          <dt className="text-zinc-400">Focused Target</dt>
                          <dd className="font-mono text-zinc-200">Code.exe</dd>
                        </div>
                        <div className="flex justify-between">
                          <dt className="text-zinc-400">Caret Resolver</dt>
                          <dd className="font-mono text-sky-400">UIA TextPattern2</dd>
                        </div>
                        <div className="flex justify-between">
                          <dt className="text-zinc-400">Voice Pipeline</dt>
                          <dd className="font-mono text-zinc-200">local-whisper</dd>
                        </div>
                      </dl>
                    </div>

                    <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold text-zinc-200">
                          Live Typing Status
                        </span>
                        <Activity
                          className={cn("h-4 w-4", theme.accentText)}
                          aria-hidden="true"
                        />
                      </div>
                      <dl className="mt-3 space-y-2 text-xs">
                        <div className="flex justify-between">
                          <dt className="text-zinc-400">Active Method</dt>
                          <dd className="font-medium text-white">Avro Phonetic</dd>
                        </div>
                        <div className="flex justify-between">
                          <dt className="text-zinc-400">Preview Mode</dt>
                          <dd className="text-zinc-200">Classic Preview</dd>
                        </div>
                        <div className="flex justify-between">
                          <dt className="text-zinc-400">Output Encoding</dt>
                          <dd className="font-mono text-orange-300">{encoding}</dd>
                        </div>
                        <div className="flex justify-between">
                          <dt className="text-zinc-400">Predictor Memory</dt>
                          <dd className="font-mono text-zinc-200">76.81 KiB</dd>
                        </div>
                      </dl>
                    </div>
                  </div>

                  {/* Interactive Candidate Popup Simulation */}
                  <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
                    <div className="rounded-xl border border-white/10 bg-black/35 p-4">
                      <p className="text-[11px] font-medium uppercase tracking-wider text-zinc-400">
                        Active Editor Preview
                      </p>
                      <div className="mt-3 rounded-lg border border-white/10 bg-black/40 p-3 font-bengali text-base leading-relaxed text-white">
                        আমার সোনার{" "}
                        <span className="underline decoration-orange-400 decoration-2 underline-offset-4">
                          {candidates[selectedCandidate].word}
                        </span>
                        <span className="ml-0.5 inline-block h-4 w-0.5 animate-pulse bg-orange-400 align-middle" />
                      </div>
                      <p className="mt-2 text-[11px] text-zinc-400">
                        Click a candidate row on the right to preview without
                        stealing focus (<code className="text-zinc-300">WS_EX_NOACTIVATE</code>).
                      </p>
                    </div>

                    <div className="rounded-xl border border-white/15 bg-zinc-900/95 p-3 shadow-2xl">
                      <div className="mb-2 flex items-center justify-between border-b border-white/10 pb-2">
                        <span className="font-mono text-xs text-orange-300">
                          bangladesh
                        </span>
                        <span className="rounded-full border border-emerald-500/30 bg-emerald-500/15 px-2 py-0.5 text-[10px] text-emerald-300">
                          159k DB • 0.68ms
                        </span>
                      </div>
                      <div className="space-y-1">
                        {candidates.map((cand, idx) => (
                          <button
                            key={cand.word}
                            type="button"
                            onClick={() => setSelectedCandidate(idx)}
                            className={cn(
                              "flex w-full cursor-pointer items-center justify-between rounded-lg px-2.5 py-1.5 text-left transition",
                              selectedCandidate === idx
                                ? "bg-orange-500/25 text-white ring-1 ring-orange-400/40"
                                : "text-zinc-300 hover:bg-white/5",
                            )}
                          >
                            <span className="flex items-center gap-2">
                              <span className="font-mono text-[10px] text-zinc-400">
                                {idx + 1}
                              </span>
                              <span className="font-bengali text-sm font-medium">
                                {cand.word}
                              </span>
                            </span>
                            <span className="text-[10px] text-zinc-400">
                              {cand.badge}
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ) : null}

            {activeTab === "overlays" ? (
              <motion.div
                key="overlays"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="space-y-5 p-5 sm:p-7"
              >
                {/* Floating Top Bar */}
                <div className="mx-auto flex max-w-xl flex-wrap items-center justify-between gap-2 rounded-full border border-white/15 bg-zinc-900/90 px-4 py-2 shadow-xl">
                  <div className="flex items-center gap-2.5">
                    <span className="text-xs text-zinc-500">⋮⋮</span>
                    <Image
                      src="/images/arun-logo.png"
                      alt="Arun"
                      width={18}
                      height={18}
                      className="h-4.5 w-4.5 rounded"
                    />
                    <span className="rounded-full bg-orange-500 px-2.5 py-0.5 text-[11px] font-semibold text-white">
                      বাংলা
                    </span>
                    <span className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-0.5 text-[11px] text-zinc-200">
                      Avro Phonetic ▾
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-zinc-300">
                    <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-white/5">
                      <Mic className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-orange-500/20 text-orange-300">
                      <Keyboard className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <span className="rounded-full border border-white/10 px-2 py-0.5 text-[10px]">
                      Top Center
                    </span>
                  </div>
                </div>

                {/* On-Screen Keyboard (Avro Mouse) */}
                <div className="mx-auto max-w-3xl rounded-2xl border border-white/15 bg-zinc-900/90 p-4 shadow-2xl">
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2.5">
                    <div className="flex items-center gap-2">
                      <span className="font-bengali text-xs font-semibold text-orange-300">
                        অরুণ Avro Mouse
                      </span>
                      <span className="rounded bg-white/10 px-2 py-0.5 text-[10px] text-zinc-300">
                        Probhat Layout
                      </span>
                    </div>
                    <span className="inline-flex items-center gap-1 text-[10px] text-emerald-400">
                      <Shield className="h-3 w-3" aria-hidden="true" />
                      Password-field guarded
                    </span>
                  </div>

                  {/* Kar & Fala Quick Bar */}
                  <div className="mb-3 flex flex-wrap gap-1.5">
                    {["া", "ি", "ী", "ু", "ূ", "ৃ", "ে", "ৈ", "ো", "ৌ", "্য", "্র", "্", "ং", "ঃ", "ঁ", "।"].map(
                      (glyph) => (
                        <span
                          key={glyph}
                          className="inline-flex h-7 min-w-7 items-center justify-center rounded-lg border border-white/10 bg-white/5 px-2 font-bengali text-sm text-zinc-100"
                        >
                          {glyph}
                        </span>
                      ),
                    )}
                  </div>

                  {/* Sample Keyboard Matrix Rows */}
                  <div className="space-y-1.5 font-bengali">
                    {[
                      ["১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯", "০"],
                      ["দ", "ূ", "ী", "র", "ট", "এ", "ু", "ি", "ও", "প"],
                      ["া", "স", "ড", "ত", "গ", "হ", "জ", "ক", "ল"],
                      ["য", "শ", "চ", "আ", "ব", "ন", "ম"],
                    ].map((row, rIdx) => (
                      <div key={rIdx} className="flex justify-center gap-1.5">
                        {row.map((keyChar) => (
                          <span
                            key={keyChar}
                            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/8 text-sm text-zinc-100 sm:w-10"
                          >
                            {keyChar}
                          </span>
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ) : null}

            {activeTab === "themes" ? (
              <motion.div
                key="themes"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="p-5 sm:p-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-semibold text-white">
                      13 Built-In Design Languages
                    </p>
                    <p className="text-xs text-zinc-400">
                      Click a design language below to preview the live studio
                      palette & per-window styling.
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs text-zinc-200">
                    <Sparkles className="h-3.5 w-3.5 text-orange-400" aria-hidden="true" />
                    JSON Preset Import / Export
                  </span>
                </div>

                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  {PREVIEW_THEMES.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelectedTheme(idx)}
                      className={cn(
                        "cursor-pointer rounded-xl border p-3.5 text-left transition",
                        selectedTheme === idx
                          ? "border-orange-400/60 bg-white/12 ring-1 ring-orange-400/40"
                          : "border-white/10 bg-white/5 hover:bg-white/10",
                      )}
                    >
                      <div className="flex items-center justify-between">
                        <span className={cn("h-3 w-8 rounded-full", item.accent)} />
                        {selectedTheme === idx ? (
                          <span className="text-[10px] font-semibold text-orange-300">
                            Active
                          </span>
                        ) : null}
                      </div>
                      <p className="mt-3 text-xs font-semibold text-white">
                        {item.name}
                      </p>
                      <p className="mt-0.5 font-mono text-[10px] text-zinc-400">
                        {item.id}
                      </p>
                    </button>
                  ))}
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-xs text-zinc-300">
                  <span>
                    Supported Bangla fonts: <strong>Kalpurush</strong>,{" "}
                    <strong>Noto Sans Bengali</strong>,{" "}
                    <strong>Hind Siliguri</strong>, <strong>Nirmala UI</strong>
                  </span>
                  <span className="font-mono text-[11px] text-zinc-400">
                    Low Perf • No Transparency • Reduced Motion
                  </span>
                </div>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
