import type { Metadata } from "next";
import { ArrowRightLeft, BookText, Grid, Keyboard, Sparkles } from "lucide-react";
import { DocsShell } from "@/components/docs-shell";
import { BadgePill, GlassCard } from "@/components/ui/glass";
import { FIXED_LAYOUTS } from "@/data/site";

export const metadata: Metadata = {
  title: "Bengali Phonetic & English Typing Guide",
  description:
    "Learn Avro-compatible Bengali phonetic typing, 3 ranking modes, AutoCorrect, 5 fixed layouts, custom .avrolayout XML import, Unicode ↔ Bijoy 2000, and offline Spell Checker.",
};

const PHONETIC_CHEAT_SHEET = [
  { roman: "ami", bangla: "আমি" },
  { roman: "bangla", bangla: "বাংলা" },
  { roman: "banglay", bangla: "বাংলায়" },
  { roman: "arun", bangla: "অরুণ" },
  { roman: "kShoma", bangla: "ক্ষমা" },
  { roman: "swadhinota", bangla: "স্বাধীনতা" },
  { roman: "gyan", bangla: "জ্ঞান" },
  { roman: "dhonnobad", bangla: "ধন্যবাদ" },
] as const;

export default function TypingDocsPage() {
  return (
    <DocsShell
      breadcrumbs={[
        { label: "Documentation", href: "/documentation" },
        { label: "Phonetic & Fixed Typing" },
      ]}
    >
      <div className="space-y-8">
        <div>
          <BadgePill tone="sky">
            <Keyboard className="h-3.5 w-3.5" aria-hidden="true" />
            Core Typing Engine
          </BadgePill>
          <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            Bengali Phonetic &amp; English Typing
          </h1>
          <p className="mt-3 text-base text-secondary">
            Arun supports effortless switching between English pass-through and
            Bengali input via Avro Phonetic or 5 built-in positional layouts.
          </p>
        </div>

        {/* Phonetic Modes & Cheat Sheet */}
        <GlassCard className="p-6">
          <h2 className="flex items-center gap-2 font-display text-xl font-bold text-foreground">
            <Sparkles className="h-5 w-5 text-accent" aria-hidden="true" />
            Avro-Compatible Phonetic Modes
          </h2>
          <p className="mt-2 text-sm text-secondary">
            Configure ranking behavior in{" "}
            <strong>Settings Studio → Phonetic Typing</strong>:
          </p>
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="rounded-xl border border-border bg-surface-muted/60 p-3.5">
              <p className="text-xs font-bold text-foreground">
                Char + Dictionary
              </p>
              <p className="mt-1 text-xs text-secondary">
                Combines phonetic rule output with 159,426-word dictionary
                matches and 749 suffixes.
              </p>
            </div>
            <div className="rounded-xl border border-border bg-surface-muted/60 p-3.5">
              <p className="text-xs font-bold text-foreground">
                Dictionary Focus
              </p>
              <p className="mt-1 text-xs text-secondary">
                Prioritizes verified dictionary spellings and AutoCorrect rules.
              </p>
            </div>
            <div className="rounded-xl border border-border bg-surface-muted/60 p-3.5">
              <p className="text-xs font-bold text-foreground">Only Phonetic</p>
              <p className="mt-1 text-xs text-secondary">
                Direct rule-based transliteration without dictionary overrides.
              </p>
            </div>
          </div>

          <h3 className="mt-6 text-xs font-semibold uppercase tracking-wider text-muted">
            Common Phonetic Examples
          </h3>
          <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            {PHONETIC_CHEAT_SHEET.map((row) => (
              <div
                key={row.roman}
                className="rounded-xl border border-border bg-surface-elevated p-3"
              >
                <p className="font-mono text-xs text-accent">{row.roman}</p>
                <p className="mt-1 font-bengali text-base font-semibold text-foreground">
                  {row.bangla}
                </p>
              </div>
            ))}
          </div>

          <ul className="mt-5 list-inside list-disc space-y-1.5 text-sm text-secondary">
            <li>
              <strong>Classic Preview vs. Live Inline:</strong> Keep{" "}
              <em>Show Candidate Preview Window</em> on for the floating popup,
              or turn it off to insert top candidates inline as you type.
            </li>
            <li>
              <strong>AutoCorrect &amp; Personal Dictionary:</strong> Manage
              custom shortcuts (<code className="font-mono text-xs">autocorrect_custom.dct</code>)
              and personal words (<code className="font-mono text-xs">personal_dict.txt</code>)
              in <strong>Settings Studio → Dictionary</strong>.
            </li>
            <li>
              <strong>Typography Helpers:</strong> Toggle Jo + Nukta (
              <span className="font-bengali">য়</span>), Pipe-to-Dari (
              <code className="font-mono text-xs">|</code> →{" "}
              <span className="font-bengali">।</span>), and Smart Typographic
              Quotes.
            </li>
          </ul>
        </GlassCard>

        {/* Fixed Layouts */}
        <GlassCard className="p-6">
          <h2 className="flex items-center gap-2 font-display text-xl font-bold text-foreground">
            <Grid className="h-5 w-5 text-sky-500" aria-hidden="true" />
            Fixed Keyboard Layouts &amp; Custom{" "}
            <code className="font-mono text-lg">.avrolayout</code>
          </h2>
          <p className="mt-2 text-sm text-secondary">
            Select any of the 5 built-in fixed layouts or import custom Avro v5{" "}
            <code className="font-mono text-xs">.avrolayout</code> XML files in{" "}
            <strong>Settings Studio → Keyboard Layouts</strong>:
          </p>
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {FIXED_LAYOUTS.map((l) => (
              <div
                key={l.id}
                className="rounded-xl border border-border bg-surface-muted/60 p-3.5"
              >
                <p className="text-sm font-semibold text-foreground">{l.name}</p>
                <p className="mt-0.5 text-xs text-secondary">{l.description}</p>
              </div>
            ))}
          </div>
          <p className="mt-4 text-xs text-secondary">
            Advanced toggles: <em>Full Old-Style Typing</em>,{" "}
            <em>Old-Style Reph</em>, <em>Automatic Vowel Formatting</em>,{" "}
            <em>Fix Chandrabindu Position</em>, and{" "}
            <em>Bangla Digits on Numpad</em>.
          </p>
        </GlassCard>

        {/* Bijoy & Spell Checker */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <GlassCard className="p-6">
            <h2 className="flex items-center gap-2 font-display text-lg font-bold text-foreground">
              <ArrowRightLeft className="h-4 w-4 text-accent" aria-hidden="true" />
              Unicode ↔ Bijoy 2000
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-secondary">
              Press{" "}
              <kbd className="rounded border border-border px-1.5 py-0.5 font-mono text-xs">
                Shift+F12
              </kbd>{" "}
              anytime to switch live typing output between Unicode and Bijoy
              ANSI (for legacy fonts like <em>SutonnyMJ</em>). Use{" "}
              <strong>Settings Studio → Tools</strong> to convert existing
              paragraphs bidirectionally.
            </p>
          </GlassCard>

          <GlassCard className="p-6">
            <h2 className="flex items-center gap-2 font-display text-lg font-bold text-foreground">
              <BookText className="h-4 w-4 text-emerald-500" aria-hidden="true" />
              Offline Spell Checker
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-secondary">
              Open <strong>Settings Studio → Tools</strong> to run offline
              spell checking against <code className="font-mono text-xs">Database.db3</code>{" "}
              and your Personal Dictionary, with up to 10 correction suggestions
              per flagged word and one-click replacement.
            </p>
          </GlassCard>
        </div>
      </div>
    </DocsShell>
  );
}
