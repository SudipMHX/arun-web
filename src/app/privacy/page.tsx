import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { BadgePill, Breadcrumbs, GlassCard } from "@/components/ui/glass";
import { SITE } from "@/data/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Arun (অরুণ) privacy policy: zero telemetry, zero keystroke logging, local SQLite prediction storage, password-field suppression, and RAM-only BYOK voice API keys.",
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: "Privacy Policy" }]} />

      <BadgePill tone="emerald">
        <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
        Privacy Architecture
      </BadgePill>
      <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-foreground">
        Privacy Policy
      </h1>
      <p className="mt-2 text-sm text-muted">
        Last updated: {SITE.releaseDate} &bull; Applies to Arun v{SITE.version}{" "}
        and this official website
      </p>

      <div className="mt-8 space-y-6">
        <GlassCard className="p-6 sm:p-8" hoverEffect={false}>
          <h2 className="font-display text-xl font-bold text-foreground">
            1. Zero Telemetry &amp; Zero Keystroke Logging
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-secondary">
            Arun does not collect analytics, usage telemetry, crash uploads, or
            keystroke logs. Every phonetic transliteration, fixed-layout keymap,
            spell check, and Bijoy conversion runs locally on your Windows
            device.
          </p>
        </GlassCard>

        <GlassCard className="p-6 sm:p-8" hoverEffect={false}>
          <h2 className="font-display text-xl font-bold text-foreground">
            2. Local Next-Word Prediction Storage
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-secondary">
            When Next-Word Prediction learning is enabled, word frequencies and
            N-grams are stored strictly locally on your machine in SQLite (
            <code className="font-mono text-xs">
              %APPDATA%\app.arun.keyboard\learning.db
            </code>{" "}
            or <code className="font-mono text-xs">.\data\learning.db</code> in
            Portable mode). You can pause learning, clear learned history, or
            exclude specific applications (such as password managers) at any
            time.
          </p>
        </GlassCard>

        <GlassCard className="p-6 sm:p-8" hoverEffect={false}>
          <h2 className="font-display text-xl font-bold text-foreground">
            3. Automatic Password-Field Suppression
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-secondary">
            Arun inspects Windows password indicators (
            <code className="font-mono text-xs">ES_PASSWORD</code> and UI
            Automation <code className="font-mono text-xs">CurrentIsPassword</code>
            ) and suppresses local prediction learning, candidate memory,
            On-Screen Keyboard injection, and Voice Typing injection inside
            password fields.
          </p>
        </GlassCard>

        <GlassCard className="p-6 sm:p-8" hoverEffect={false}>
          <h2 className="font-display text-xl font-bold text-foreground">
            4. Voice Typing &amp; Optional Cloud Endpoints
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-secondary">
            Microphone audio is captured strictly on demand when you activate
            Voice Typing (<kbd className="rounded border border-border px-1 font-mono text-xs">Ctrl+Shift+V</kbd>).
            With <strong>Local Whisper</strong> and <strong>Sherpa-ONNX</strong>,
            audio never leaves your device. If you opt into{" "}
            <strong>Cloud Whisper (BYOK)</strong>, audio is sent only to the
            HTTPS (or local loopback) endpoint you configure; your API key is
            kept strictly in RAM and never written to disk or logs.
          </p>
        </GlassCard>

        <GlassCard className="p-6 sm:p-8" hoverEffect={false}>
          <h2 className="font-display text-xl font-bold text-foreground">
            5. Website &amp; Contact
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-secondary">
            This website stores only your Dark/Light theme preference locally in
            your browser. If you email{" "}
            <a
              href={`mailto:${SITE.email}`}
              className="font-semibold text-accent underline"
            >
              {SITE.email}
            </a>{" "}
            or open an issue on GitHub, your message is governed by your email
            provider or GitHub&apos;s privacy practices. See also{" "}
            <Link href="/terms" className="text-accent underline">
              Terms of Use
            </Link>{" "}
            and{" "}
            <Link href="/license" className="text-accent underline">
              Open-Source License
            </Link>
            .
          </p>
        </GlassCard>
      </div>
    </div>
  );
}
