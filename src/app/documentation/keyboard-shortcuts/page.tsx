import type { Metadata } from "next";
import { Keyboard, MousePointer, SlidersHorizontal } from "lucide-react";
import { DocsShell } from "@/components/docs-shell";
import { BadgePill, GlassCard } from "@/components/ui/glass";
import { SHORTCUT_GROUPS } from "@/data/site";

export const metadata: Metadata = {
  title: "Keyboard Shortcuts Reference",
  description:
    "Complete shortcut reference for Arun: global hotkeys (F12, Shift+F12, Ctrl+Shift+V, Ctrl+Shift+K), Candidate Popup, Next-Word Prediction, Avro Mouse OSK, and System Tray.",
};

export default function KeyboardShortcutsDocsPage() {
  return (
    <DocsShell
      breadcrumbs={[
        { label: "Documentation", href: "/documentation" },
        { label: "Keyboard Shortcuts" },
      ]}
    >
      <div className="space-y-8">
        <div>
          <BadgePill tone="amber">
            <Keyboard className="h-3.5 w-3.5" aria-hidden="true" />
            Reference
          </BadgePill>
          <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            Keyboard Shortcuts &amp; Controls
          </h1>
          <p className="mt-3 text-base text-secondary">
            Every global hotkey can be customized in{" "}
            <strong>Settings Studio → Shortcuts</strong> with Win32 conflict
            validation and one-click <em>Restore Defaults</em>.
          </p>
        </div>

        {SHORTCUT_GROUPS.map((group) => (
          <GlassCard key={group.category} className="overflow-hidden p-6">
            <h2 className="font-display text-xl font-bold text-foreground">
              {group.category}
            </h2>
            <div className="mt-4 divide-y divide-border">
              {group.items.map((item) => (
                <div
                  key={item.action}
                  className="flex flex-col justify-between gap-3 py-3.5 sm:flex-row sm:items-center"
                >
                  <div>
                    <p className="text-sm font-semibold text-foreground">
                      {item.action}
                    </p>
                    <p className="mt-0.5 text-xs text-secondary">{item.note}</p>
                  </div>
                  <div className="flex shrink-0 flex-wrap items-center gap-1.5">
                    {item.keys.map((k, idx) => (
                      <span key={k} className="inline-flex items-center gap-1">
                        {idx > 0 ? (
                          <span className="text-xs text-muted">+</span>
                        ) : null}
                        <kbd className="rounded-lg border border-border bg-surface-elevated px-2.5 py-1 font-mono text-xs font-semibold text-foreground shadow-xs">
                          {k}
                        </kbd>
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>
        ))}

        {/* OSK & Tray */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <GlassCard className="p-6">
            <h2 className="flex items-center gap-2 font-display text-lg font-bold text-foreground">
              <MousePointer className="h-4 w-4 text-accent" aria-hidden="true" />
              On-Screen Keyboard (Avro Mouse)
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-secondary">
              Toggle with{" "}
              <kbd className="rounded border border-border px-1.5 py-0.5 font-mono text-xs">
                Ctrl+Shift+K
              </kbd>
              . Uses <code className="font-mono text-xs">WS_EX_NOACTIVATE</code>{" "}
              so clicking keys injects directly into your active window.
              Includes one-click <strong>কার (Kar)</strong> buttons (
              <span className="font-bengali">া ি ী ু ূ ৃ ে ৈ ো ৌ</span>) and{" "}
              <strong>ফলা (Fala)</strong> buttons (
              <span className="font-bengali">্য ্র ্ব ্ম ্ল র্ ্ ং ঃ ঁ ৎ ৳ ।</span>
              ).
            </p>
          </GlassCard>

          <GlassCard className="p-6">
            <h2 className="flex items-center gap-2 font-display text-lg font-bold text-foreground">
              <SlidersHorizontal className="h-4 w-4 text-sky-500" aria-hidden="true" />
              Floating Top Bar &amp; System Tray
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-secondary">
              Drag the Top Bar anywhere on screen or snap it to{" "}
              <strong>Top Left</strong>, <strong>Top Center</strong>,{" "}
              <strong>Top Right</strong>, or <strong>Bottom Center</strong>.
              Right-click the System Tray icon to see live{" "}
              <span className="font-bengali">● বাংলা Active</span> /{" "}
              <em>● English Active</em> status, toggle overlays, or{" "}
              <strong>Exit</strong> cleanly.
            </p>
          </GlassCard>
        </div>
      </div>
    </DocsShell>
  );
}
