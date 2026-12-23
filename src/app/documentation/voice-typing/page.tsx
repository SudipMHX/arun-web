import type { Metadata } from "next";
import { Lock, Mic, Radio, ShieldCheck, Volume2 } from "lucide-react";
import { DocsShell } from "@/components/docs-shell";
import { BadgePill, GlassCard } from "@/components/ui/glass";

export const metadata: Metadata = {
  title: "Voice Typing Guide",
  description:
    "Configure Local Whisper, Sherpa-ONNX, or BYOK Cloud Whisper in Arun, adjust VAD timeouts, and use spoken Bangla punctuation commands.",
};

export default function VoiceTypingDocsPage() {
  return (
    <DocsShell
      breadcrumbs={[
        { label: "Documentation", href: "/documentation" },
        { label: "Voice Typing Guide" },
      ]}
    >
      <div className="space-y-8">
        <div>
          <BadgePill tone="emerald">
            <Mic className="h-3.5 w-3.5" aria-hidden="true" />
            Native Speech Pipeline
          </BadgePill>
          <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            Voice Typing Guide
          </h1>
          <p className="mt-3 text-base text-secondary">
            Arun captures 16 kHz mono audio natively via{" "}
            <code className="font-mono text-xs">cpal</code> with adaptive Voice
            Activity Detection (VAD) and supports three native STT providers.
          </p>
        </div>

        {/* Capture Modes */}
        <GlassCard className="p-6">
          <h2 className="flex items-center gap-2 font-display text-xl font-bold text-foreground">
            <Radio className="h-5 w-5 text-accent" aria-hidden="true" />
            Activation Modes (
            <kbd className="rounded border border-border px-2 py-0.5 font-mono text-sm">
              Ctrl+Shift+V
            </kbd>
            )
          </h2>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-border bg-surface-muted/60 p-4">
              <p className="text-sm font-semibold text-foreground">
                Push-to-Talk (Default)
              </p>
              <p className="mt-1 text-xs leading-relaxed text-secondary">
                Hold <code className="font-mono">Ctrl+Shift+V</code> while
                speaking. Releasing the keys stops recording and transcribes the
                utterance immediately.
              </p>
            </div>
            <div className="rounded-xl border border-border bg-surface-muted/60 p-4">
              <p className="text-sm font-semibold text-foreground">
                Toggle Mode
              </p>
              <p className="mt-1 text-xs leading-relaxed text-secondary">
                Tap <code className="font-mono">Ctrl+Shift+V</code> once to
                start listening; tap again (or click <strong>Stop</strong> on
                the Voice Pill) to finish.
              </p>
            </div>
          </div>
          <p className="mt-4 text-xs text-secondary">
            Supported languages: <code className="font-mono">bn-BD</code>{" "}
            (Bengali) and <code className="font-mono">en-US</code> (English).
            VAD defaults: Silence Timeout (500–10,000 ms) and Max Utterance
            (3,000–120,000 ms).
          </p>
        </GlassCard>

        {/* Providers */}
        <div className="space-y-4">
          <h2 className="font-display text-xl font-bold text-foreground">
            Speech-to-Text Providers
          </h2>

          <GlassCard className="p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-display text-lg font-bold text-foreground">
                1. Local Whisper (<code className="font-mono text-sm">local-whisper</code>)
              </h3>
              <BadgePill tone="emerald">Default &bull; 100% Offline</BadgePill>
            </div>
            <p className="mt-2 text-sm text-secondary">
              Runs <code className="font-mono text-xs">whisper.cpp</code> offline
              on your machine. Place both required files in{" "}
              <code className="font-mono text-xs">%LOCALAPPDATA%\arun\models\whisper\</code>:
            </p>
            <ul className="mt-3 list-inside list-disc space-y-1 text-xs text-secondary">
              <li>
                Executable: <code className="font-mono">whisper-cli.exe</code>{" "}
                (or <code className="font-mono">main.exe</code> in{" "}
                <code className="font-mono">whisper\bin\</code>)
              </li>
              <li>
                Model: any <code className="font-mono">ggml-*.bin</code> model
                (e.g., <code className="font-mono">ggml-base.bin</code> or{" "}
                <code className="font-mono">ggml-small.bin</code>)
              </li>
            </ul>
          </GlassCard>

          <GlassCard className="p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-display text-lg font-bold text-foreground">
                2. Sherpa-ONNX (<code className="font-mono text-sm">sherpa-onnx</code>)
              </h3>
              <BadgePill tone="sky">100% Offline</BadgePill>
            </div>
            <p className="mt-2 text-sm text-secondary">
              Place files in{" "}
              <code className="font-mono text-xs">%LOCALAPPDATA%\arun\models\sherpa-onnx\</code>{" "}
              (or a direct subfolder):
            </p>
            <ul className="mt-3 list-inside list-disc space-y-1 text-xs text-secondary">
              <li>
                Executable: <code className="font-mono">sherpa-onnx-offline.exe</code>
              </li>
              <li>
                Model bundle: <code className="font-mono">tokens.txt</code> plus
                Whisper ONNX (<code className="font-mono">*encoder*.onnx</code> +{" "}
                <code className="font-mono">*decoder*.onnx</code>), Transducer
                ONNX, or NeMo CTC / Paraformer <code className="font-mono">.onnx</code>.
              </li>
            </ul>
          </GlassCard>

          <GlassCard className="p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-display text-lg font-bold text-foreground">
                3. Cloud Whisper API BYOK (<code className="font-mono text-sm">cloud-whisper</code>)
              </h3>
              <BadgePill tone="amber">RAM-Only API Key</BadgePill>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-secondary">
              Connect an OpenAI-compatible{" "}
              <code className="font-mono text-xs">/audio/transcriptions</code>{" "}
              endpoint. Remote URLs must use{" "}
              <code className="font-mono text-xs">https://</code> (plain{" "}
              <code className="font-mono text-xs">http://</code> is allowed only
              for <code className="font-mono text-xs">localhost</code>,{" "}
              <code className="font-mono text-xs">127.0.0.1</code>, or{" "}
              <code className="font-mono text-xs">[::1]</code>). Your API key
              stays strictly in RAM and is never saved to{" "}
              <code className="font-mono text-xs">config.json</code>.
            </p>
          </GlassCard>
        </div>

        {/* Spoken Punctuation */}
        <GlassCard className="p-6">
          <h2 className="flex items-center gap-2 font-display text-xl font-bold text-foreground">
            <Volume2 className="h-5 w-5 text-accent" aria-hidden="true" />
            Spoken Bangla Punctuation Commands
          </h2>
          <p className="mt-2 text-sm text-secondary">
            When <strong>Spoken Punctuation</strong> is enabled, these spoken
            phrases convert cleanly to punctuation without stray leading spaces:
          </p>
          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              { speak: "দাঁড়ি / দাঁড়ি", out: "।", label: "Dari" },
              { speak: "কমা", out: ",", label: "Comma" },
              { speak: "প্রশ্নবোধক", out: "?", label: "Question mark" },
              { speak: "নতুন লাইন", out: "\\n", label: "New line" },
            ].map((cmd) => (
              <div
                key={cmd.label}
                className="rounded-xl border border-border bg-surface-muted/60 p-3 text-center"
              >
                <p className="font-bengali text-sm font-semibold text-foreground">
                  {cmd.speak}
                </p>
                <p className="mt-1 font-mono text-sm font-bold text-accent">
                  {cmd.out}
                </p>
                <p className="text-[11px] text-muted">{cmd.label}</p>
              </div>
            ))}
          </div>
        </GlassCard>

        <div className="flex items-start gap-3 rounded-2xl border border-emerald-500/25 bg-emerald-500/10 p-4 text-xs text-secondary">
          <ShieldCheck
            className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500"
            aria-hidden="true"
          />
          <div>
            <strong className="text-foreground">
              <Lock className="mr-1 inline h-3.5 w-3.5" aria-hidden="true" />
              Password-Field Guard:
            </strong>{" "}
            Arun intentionally blocks voice text injection whenever focus is
            inside a password input (<code className="font-mono">ES_PASSWORD</code>{" "}
            or UIA <code className="font-mono">IsPassword</code>).
          </div>
        </div>
      </div>
    </DocsShell>
  );
}
