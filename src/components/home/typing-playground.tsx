"use client";

import { ArrowRightLeft, Check, Keyboard, Sparkles } from "lucide-react";
import { useMemo, useState } from "react";
import { BadgePill, GlassCard, SectionHeading } from "@/components/ui/glass";
import { cn } from "@/lib/utils";

const PHONETIC_EXAMPLES: Record<
  string,
  { bangla: string; bijoy: string; candidates: string[]; note: string }
> = {
  "ami banglay gan gai": {
    bangla: "আমি বাংলায় গান গাই",
    bijoy: "Avwg evsjvq Mvb MvB",
    candidates: ["আমি বাংলায় গান গাই"],
    note: "Full phrase transliteration with Jo+Nukta (য়) support",
  },
  bangladesh: {
    bangla: "বাংলাদেশ",
    bijoy: "evsjv‡`k",
    candidates: ["বাংলাদেশ", "বাংলাদেশের", "বাঙলাদেশ"],
    note: "Matched in 159,426-word Database.db3 + 749 suffixes",
  },
  arun: {
    bangla: "অরুণ",
    bijoy: "AiæY",
    candidates: ["অরুণ", "অরুন", "আরুণ"],
    note: "Dawn / Rising Sun — ranked #1",
  },
  swadhinota: {
    bangla: "স্বাধীনতা",
    bijoy: "¯^vaxbZv",
    candidates: ["স্বাধীনতা", "স্বাধীনতার", "স্বাধীনতায়"],
    note: "Conjunct স্ব + আকার handled automatically",
  },
  kShoma: {
    bangla: "ক্ষমা",
    bijoy: "¶gv",
    candidates: ["ক্ষমা", "ক্ষমার", "ক্ষমাশীল"],
    note: "Avro kSh → ক্ষ conjunct rule",
  },
  "amar sonar bangla": {
    bangla: "আমার সোনার বাংলা",
    bijoy: "Avgvi †mvbvi evsjv",
    candidates: ["আমার সোনার বাংলা"],
    note: "Multi-word live composition & next-word prediction",
  },
};

const WORD_MAP: Record<string, string> = {
  ami: "আমি",
  tumi: "তুমি",
  amra: "আমরা",
  bangla: "বাংলা",
  banglay: "বাংলায়",
  bangladesh: "বাংলাদেশ",
  gan: "গান",
  gai: "গাই",
  arun: "অরুণ",
  amar: "আমার",
  sonar: "সোনার",
  desh: "দেশ",
  bhasha: "ভাষা",
  kShoma: "ক্ষমা",
  swadhinota: "স্বাধীনতা",
  valo: "ভালো",
  bhalo: "ভালো",
  achi: "আছি",
  dhonnobad: "ধন্যবাদ",
  shuvo: "শুভ",
  sokal: "সকাল",
  windows: "উইন্ডোজ",
  typing: "টাইপিং",
};

function quickTransliterate(input: string): string {
  const exact = PHONETIC_EXAMPLES[input.trim()];
  if (exact) return exact.bangla;
  return input
    .split(/(\s+)/)
    .map((token) => {
      const clean = token.trim();
      if (!clean) return token;
      return WORD_MAP[clean] ?? WORD_MAP[clean.toLowerCase()] ?? token;
    })
    .join("");
}

export function TypingPlayground() {
  const [input, setInput] = useState("ami banglay gan gai");
  const [mode, setMode] = useState<"bangla" | "english">("bangla");
  const [encoding, setEncoding] = useState<"unicode" | "bijoy">("unicode");

  const output = useMemo(() => {
    if (mode === "english") return input;
    const preset = PHONETIC_EXAMPLES[input.trim()];
    if (preset) {
      return encoding === "unicode" ? preset.bangla : preset.bijoy;
    }
    return quickTransliterate(input);
  }, [input, mode, encoding]);

  const activePreset = PHONETIC_EXAMPLES[input.trim()];

  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Live Phonetic & English Demo"
        title="Type naturally in Romanized script. Get crisp Bangla."
        description="Switch effortlessly between Bangla and English with F12, or toggle live Unicode and Bijoy 2000 ANSI output with Shift+F12."
      />

      <GlassCard className="mx-auto mt-12 max-w-5xl p-6 sm:p-8" hoverEffect={false}>
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setMode("bangla")}
              className={cn(
                "cursor-pointer rounded-xl px-3.5 py-1.5 text-xs font-semibold transition",
                mode === "bangla"
                  ? "bg-orange-500 text-white shadow-sm"
                  : "border border-border bg-surface-elevated text-secondary hover:text-foreground",
              )}
            >
              <span className="font-bengali">বাংলা</span> Phonetic
            </button>
            <button
              type="button"
              onClick={() => setMode("english")}
              className={cn(
                "cursor-pointer rounded-xl px-3.5 py-1.5 text-xs font-semibold transition",
                mode === "english"
                  ? "bg-sky-500 text-white shadow-sm"
                  : "border border-border bg-surface-elevated text-secondary hover:text-foreground",
              )}
            >
              English Pass-Through
            </button>
            <span className="hidden items-center gap-1 text-xs text-muted sm:inline-flex">
              <Keyboard className="h-3.5 w-3.5" aria-hidden="true" />
              Hotkey: <kbd className="rounded border border-border px-1.5 py-0.5 font-mono text-[10px]">F12</kbd>
            </span>
          </div>

          <button
            type="button"
            onClick={() =>
              setEncoding(encoding === "unicode" ? "bijoy" : "unicode")
            }
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-border bg-surface-elevated px-3 py-1.5 font-mono text-xs text-foreground transition hover:border-border-strong"
          >
            <ArrowRightLeft className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
            {encoding === "unicode" ? "Output: Unicode" : "Output: Bijoy 2000 ANSI"}
          </button>
        </div>

        {/* Preset Chips */}
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="text-xs font-medium text-muted">Try presets:</span>
          {Object.keys(PHONETIC_EXAMPLES).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => {
                setInput(key);
                setMode("bangla");
              }}
              className={cn(
                "cursor-pointer rounded-lg border px-2.5 py-1 font-mono text-xs transition",
                input.trim() === key
                  ? "border-orange-500/40 bg-orange-500/15 text-foreground"
                  : "border-border bg-surface-muted text-secondary hover:text-foreground",
              )}
            >
              {key}
            </button>
          ))}
        </div>

        {/* Input / Output Split */}
        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-border bg-surface-muted/60 p-4">
            <label
              htmlFor="arun-phonetic-input"
              className="block text-xs font-semibold uppercase tracking-wider text-muted"
            >
              Romanized Input
            </label>
            <input
              id="arun-phonetic-input"
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type e.g. ami banglay gan gai"
              className="mt-2 w-full rounded-xl border border-border bg-background px-3.5 py-2.5 font-mono text-sm text-foreground focus:border-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/30"
            />
            <p className="mt-3 text-xs text-secondary">
              {activePreset
                ? activePreset.note
                : "Interactive web preview — the Windows app runs the full Rust Avro parser + 159,426-word SQLite dictionary."}
            </p>
          </div>

          <div className="rounded-2xl border border-border bg-surface-elevated p-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-muted">
                Live Output ({mode === "english" ? "English" : encoding === "unicode" ? "Bangla Unicode" : "Bijoy ANSI"})
              </span>
              <BadgePill tone="emerald">
                <Check className="h-3 w-3" aria-hidden="true" />
                0.68 ms p50
              </BadgePill>
            </div>
            <div
              className={cn(
                "mt-2 min-h-[46px] rounded-xl border border-border bg-background px-3.5 py-2.5 text-lg font-medium text-foreground",
                mode === "bangla" && encoding === "unicode"
                  ? "font-bengali text-xl"
                  : "font-mono text-sm",
              )}
            >
              {output || "—"}
            </div>
            {activePreset && mode === "bangla" && encoding === "unicode" ? (
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1 text-xs text-muted">
                  <Sparkles className="h-3 w-3 text-accent" aria-hidden="true" />
                  Candidates:
                </span>
                {activePreset.candidates.map((cand, idx) => (
                  <span
                    key={cand}
                    className={cn(
                      "rounded-lg border px-2.5 py-0.5 font-bengali text-xs",
                      idx === 0
                        ? "border-orange-500/35 bg-orange-500/15 text-foreground"
                        : "border-border bg-surface-muted text-secondary",
                    )}
                  >
                    {idx + 1}. {cand}
                  </span>
                ))}
              </div>
            ) : null}
          </div>
        </div>
      </GlassCard>
    </section>
  );
}
