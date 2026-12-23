"use client";

import Image from "next/image";
import {
  CheckCircle2,
  Keyboard,
  Layers,
  Mic,
  Palette,
  Sparkles,
  Wrench,
} from "lucide-react";
import { useState } from "react";
import { BadgePill, GlassCard } from "@/components/ui/glass";
import { THEMES_SHOWCASE } from "@/data/site";
import { cn } from "@/lib/utils";

type GalleryFilter = "all" | "studio" | "overlays" | "themes";

const GALLERY_ITEMS = [
  {
    id: "dashboard",
    category: "studio" as const,
    title: "Settings Studio — Dashboard",
    size: "1024 × 680 px",
    description:
      "Live System Readiness, UIPI elevation detection, Hook/Caret/Voice telemetry, Quick Settings, and prediction memory controls.",
    preview: "dashboard" as const,
  },
  {
    id: "candidate",
    category: "overlays" as const,
    title: "Candidate & Prediction Popup",
    size: "340 × 280 px • WS_EX_NOACTIVATE",
    description:
      "Non-activating floating popup anchored via 3-tier UIA → MSAA → GetGUIThreadInfo caret tracking with 1–8 candidates and 1–5 predictions.",
    preview: "candidate" as const,
  },
  {
    id: "topbar",
    category: "overlays" as const,
    title: "Floating Top Bar",
    size: "560 × 56 px • Dockable",
    description:
      "Draggable pill with বাংলা/EN toggle, inline layout switcher, voice trigger, OSK shortcut, and 4 monitor-clamped dock presets.",
    preview: "topbar" as const,
  },
  {
    id: "osk",
    category: "overlays" as const,
    title: "On-Screen Keyboard (Avro Mouse)",
    size: "780 × 320 px • Non-Activating",
    description:
      "47-key layout-aware matrix with Shift/AltGr layers plus dedicated কার (Kar) and ফলা (Fala) quick-buttons.",
    preview: "osk" as const,
  },
  {
    id: "voice",
    category: "overlays" as const,
    title: "Voice Pill Overlay",
    size: "360 × 112 px • Bottom Center",
    description:
      "5-bar live audio level meter, active STT provider tag, streaming Bangla transcript, and Stop/Retry/Dismiss controls.",
    preview: "voice" as const,
  },
  {
    id: "tools",
    category: "studio" as const,
    title: "Tools — Bijoy Converter & Spell Check",
    size: "Offline Database.db3",
    description:
      "Bidirectional Unicode ↔ Bijoy 2000 converter alongside an offline Bangla spell checker offering up to 10 correction suggestions.",
    preview: "tools" as const,
  },
  {
    id: "appearance",
    category: "themes" as const,
    title: "13-Theme Appearance Studio",
    size: "Per-Window Overrides + JSON Presets",
    description:
      "Customize ARUN Sunrise Glass, Windows Fluent, Cyberpunk, Minimalist Swiss, opacity, radius, Bangla fonts, and low-performance modes.",
    preview: "appearance" as const,
  },
] as const;

function ScreenPreview({ type }: { type: (typeof GALLERY_ITEMS)[number]["preview"] }) {
  if (type === "dashboard") {
    return (
      <div className="rounded-xl border border-white/10 bg-zinc-950 p-4 text-xs text-zinc-200">
        <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
          <div className="flex items-center gap-2">
            <Image
              src="/images/arun-logo.png"
              alt="Arun"
              width={16}
              height={16}
              className="h-4 w-4 rounded"
            />
            <span className="font-semibold text-white">Dashboard</span>
          </div>
          <span className="rounded bg-orange-500 px-2 py-0.5 text-[10px] font-semibold text-white">
            বাংলা
          </span>
        </div>
        <div className="mt-3 grid grid-cols-2 gap-2.5">
          <div className="rounded-lg border border-white/10 bg-white/5 p-2.5">
            <p className="text-[10px] text-zinc-400">Keyboard Hook</p>
            <p className="mt-1 flex items-center gap-1 font-mono text-[11px] text-emerald-400">
              <CheckCircle2 className="h-3 w-3" aria-hidden="true" /> Active
            </p>
          </div>
          <div className="rounded-lg border border-white/10 bg-white/5 p-2.5">
            <p className="text-[10px] text-zinc-400">Encoding</p>
            <p className="mt-1 font-mono text-[11px] text-sky-400">Unicode</p>
          </div>
        </div>
      </div>
    );
  }

  if (type === "candidate") {
    return (
      <div className="rounded-xl border border-white/10 bg-zinc-950 p-4 text-xs text-zinc-200">
        <div className="flex items-center justify-between border-b border-white/10 pb-2">
          <span className="font-mono text-orange-300">swadhinota</span>
          <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] text-emerald-300">
            UIA Caret
          </span>
        </div>
        <div className="mt-2.5 space-y-1 font-bengali">
          <div className="flex justify-between rounded-lg bg-orange-500/20 px-2.5 py-1 text-white">
            <span>১. স্বাধীনতা</span>
            <span className="font-sans text-[10px] text-orange-300">Dict</span>
          </div>
          <div className="flex justify-between rounded-lg px-2.5 py-1 text-zinc-400">
            <span>২. স্বাধীনতার</span>
            <span className="font-sans text-[10px]">Suffix</span>
          </div>
          <div className="flex justify-between rounded-lg px-2.5 py-1 text-zinc-400">
            <span>৩. স্বাধীনতায়</span>
            <span className="font-sans text-[10px]">Phonetic</span>
          </div>
        </div>
      </div>
    );
  }

  if (type === "topbar") {
    return (
      <div className="flex min-h-[124px] items-center justify-center rounded-xl border border-white/10 bg-zinc-950 p-4">
        <div className="flex w-full items-center justify-between rounded-full border border-white/15 bg-zinc-900 px-3.5 py-2 text-xs text-zinc-200 shadow-lg">
          <div className="flex items-center gap-2">
            <span className="text-zinc-500">⋮⋮</span>
            <span className="rounded-full bg-orange-500 px-2 py-0.5 text-[10px] font-semibold text-white">
              বাংলা
            </span>
            <span className="text-[11px] text-zinc-300">Probhat</span>
          </div>
          <div className="flex items-center gap-2 text-zinc-400">
            <Mic className="h-3.5 w-3.5" aria-hidden="true" />
            <Keyboard className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
            <Layers className="h-3.5 w-3.5" aria-hidden="true" />
          </div>
        </div>
      </div>
    );
  }

  if (type === "osk") {
    return (
      <div className="rounded-xl border border-white/10 bg-zinc-950 p-4 font-bengali text-xs text-zinc-200">
        <div className="mb-2 flex items-center justify-between font-sans text-[10px] text-zinc-400">
          <span>Avro Mouse • কার &amp; ফলা</span>
          <span>Ctrl+Shift+K</span>
        </div>
        <div className="mb-2 flex flex-wrap gap-1">
          {["া", "ি", "ী", "ু", "ূ", "ে", "ো", "্য", "্র", "্", "ং", "।"].map((k) => (
            <span
              key={k}
              className="rounded border border-white/10 bg-white/8 px-2 py-0.5 text-xs text-orange-300"
            >
              {k}
            </span>
          ))}
        </div>
        <div className="grid grid-cols-8 gap-1 text-center">
          {["ক", "খ", "গ", "ঘ", "চ", "ছ", "জ", "ঝ"].map((c) => (
            <span
              key={c}
              className="rounded border border-white/10 bg-white/5 py-1 text-xs"
            >
              {c}
            </span>
          ))}
        </div>
      </div>
    );
  }

  if (type === "voice") {
    return (
      <div className="flex min-h-[124px] flex-col justify-center rounded-xl border border-white/10 bg-zinc-950 p-4 text-xs text-zinc-200">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 font-semibold text-white">
            <span className="h-2 w-2 rounded-full bg-orange-500" />
            Listening (bn-BD)
          </span>
          <span className="font-mono text-[10px] text-sky-300">local-whisper</span>
        </div>
        <p className="mt-2.5 rounded-lg border border-white/10 bg-white/5 px-3 py-2 font-bengali text-sm text-white">
          শুভ সকাল, বাংলাদেশ।
        </p>
      </div>
    );
  }

  if (type === "tools") {
    return (
      <div className="rounded-xl border border-white/10 bg-zinc-950 p-4 text-xs text-zinc-200">
        <div className="flex items-center justify-between text-[10px] text-zinc-400">
          <span className="inline-flex items-center gap-1">
            <Wrench className="h-3 w-3 text-orange-400" aria-hidden="true" />
            Unicode → Bijoy 2000
          </span>
          <span>Offline Spell Check</span>
        </div>
        <div className="mt-2.5 space-y-1.5">
          <div className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1.5 font-bengali text-xs text-white">
            আমি বাংলায় গান গাই
          </div>
          <div className="rounded-lg border border-white/10 bg-black/40 px-2.5 py-1.5 font-mono text-[11px] text-sky-300">
            Avwg evsjvq Mvb MvB
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-white/10 bg-zinc-950 p-4 text-xs text-zinc-200">
      <div className="flex items-center justify-between text-[10px] text-zinc-400">
        <span className="inline-flex items-center gap-1">
          <Palette className="h-3 w-3 text-orange-400" aria-hidden="true" />
          13 Built-In Design Languages
        </span>
        <Sparkles className="h-3 w-3 text-sky-400" aria-hidden="true" />
      </div>
      <div className="mt-3 grid grid-cols-4 gap-1.5">
        {THEMES_SHOWCASE.slice(0, 8).map((t) => (
          <div
            key={t.id}
            style={{ backgroundColor: t.bg }}
            className="rounded-lg border border-white/15 p-1.5"
          >
            <div className="flex gap-1">
              <span
                style={{ backgroundColor: t.accent }}
                className="h-2 w-2 rounded-full"
              />
              <span
                style={{ backgroundColor: t.accent2 }}
                className="h-2 w-2 rounded-full"
              />
            </div>
            <p className="mt-1.5 truncate text-[9px] text-zinc-300">{t.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ScreenshotsGallery({ limit }: { limit?: number }) {
  const [filter, setFilter] = useState<GalleryFilter>("all");

  const items = GALLERY_ITEMS.filter((item) =>
    filter === "all" ? true : item.category === filter,
  ).slice(0, limit ?? GALLERY_ITEMS.length);

  return (
    <div>
      {!limit ? (
        <div className="mb-8 flex flex-wrap items-center justify-center gap-2">
          {(
            [
              { id: "all", label: "All Surfaces (7)" },
              { id: "studio", label: "Settings Studio" },
              { id: "overlays", label: "Floating Overlays" },
              { id: "themes", label: "13-Theme Engine" },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={cn(
                "cursor-pointer rounded-full border px-4 py-1.5 text-xs font-medium transition",
                filter === tab.id
                  ? "border-orange-500/40 bg-orange-500/15 text-foreground"
                  : "border-border bg-surface-elevated text-secondary hover:text-foreground",
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>
      ) : null}

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <GlassCard key={item.id} className="flex flex-col justify-between p-5">
            <div>
              <ScreenPreview type={item.preview} />
              <div className="mt-4 flex items-center justify-between gap-2">
                <h3 className="font-display text-base font-semibold text-foreground">
                  {item.title}
                </h3>
                <BadgePill tone="neutral" className="shrink-0 text-[10px]">
                  {item.size.split("•")[0].trim()}
                </BadgePill>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-secondary">
                {item.description}
              </p>
            </div>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}
