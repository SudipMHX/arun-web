import type { Metadata } from "next";
import { ExternalLink, Scale } from "lucide-react";
import { BadgePill, Breadcrumbs, GlassCard } from "@/components/ui/glass";
import { FIXED_LAYOUTS, SITE } from "@/data/site";

export const metadata: Metadata = {
  title: "Open-Source License (MPL-2.0)",
  description:
    "Open-source licensing and attributions for Arun (অরুণ): MPL-2.0 source code, OmicronLab Avro Keyboard dictionary and layout resources, SIL OFL fonts, and optional voice engines.",
};

export default function LicensePage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: "Open-Source License" }]} />

      <BadgePill tone="amber">
        <Scale className="h-3.5 w-3.5" aria-hidden="true" />
        Mozilla Public License 2.0
      </BadgePill>
      <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-foreground">
        Open-Source License &amp; Attributions
      </h1>
      <p className="mt-3 text-base text-secondary">
        Verified licensing details matching <code className="font-mono text-xs">LICENSE.txt</code>,{" "}
        <code className="font-mono text-xs">assets/dictionaries/LICENSE.txt</code>,
        and <code className="font-mono text-xs">assets/layouts/LICENSE.txt</code>{" "}
        in the Arun repository.
      </p>

      <div className="mt-8 space-y-6">
        <GlassCard className="p-6 sm:p-8" hoverEffect={false}>
          <h2 className="font-display text-xl font-bold text-foreground">
            1. Arun Application Source Code — MPL-2.0
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-secondary">
            Copyright &copy; 2026 {SITE.developer}. Arun&apos;s Rust workspace
            crates, GPUI desktop UI, and Windows packaging scripts are licensed
            under the <strong>Mozilla Public License Version 2.0 (MPL-2.0)</strong>.
          </p>
          <a
            href="https://www.mozilla.org/en-US/MPL/2.0/"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-accent hover:underline"
          >
            Read full MPL-2.0 text on mozilla.org
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </GlassCard>

        <GlassCard className="p-6 sm:p-8" hoverEffect={false}>
          <h2 className="font-display text-xl font-bold text-foreground">
            2. Bundled Bangla Dictionaries &amp; Layouts — MPL-2.0
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-secondary">
            The bundled Bengali word database (<code className="font-mono text-xs">Database.db3</code>),
            AutoCorrect rules (<code className="font-mono text-xs">autodict.dct</code>),
            and built-in <code className="font-mono text-xs">.avrolayout</code>{" "}
            keyboard maps are licensed under <strong>MPL-2.0</strong>, adapted
            from OmicronLab Avro Keyboard resources with attribution to their
            authors:
          </p>
          <ul className="mt-4 space-y-1.5 text-sm text-secondary">
            {FIXED_LAYOUTS.map((l) => (
              <li key={l.id}>
                <strong className="text-foreground">{l.name}</strong> —{" "}
                {l.author}
              </li>
            ))}
          </ul>
        </GlassCard>

        <GlassCard className="p-6 sm:p-8" hoverEffect={false}>
          <h2 className="font-display text-xl font-bold text-foreground">
            3. Fonts &amp; Optional Third-Party Voice Backends
          </h2>
          <ul className="mt-3 space-y-2.5 text-sm text-secondary">
            <li>
              <strong className="text-foreground">Open Bengali Fonts:</strong>{" "}
              <em>Kalpurush</em> and <em>Noto Sans Bengali</em> /{" "}
              <em>Hind Siliguri</em> are distributed under the{" "}
              <strong>SIL Open Font License (OFL 1.0 / 1.1)</strong> where
              applicable. (GPL-licensed fonts are intentionally excluded from
              bundling.)
            </li>
            <li>
              <strong className="text-foreground">
                Optional User-Provided Voice Binaries:
              </strong>{" "}
              <code className="font-mono text-xs">whisper.cpp</code> is
              licensed under <strong>MIT</strong>;{" "}
              <code className="font-mono text-xs">Sherpa-ONNX</code> is
              licensed under <strong>Apache-2.0</strong>.
            </li>
          </ul>
        </GlassCard>
      </div>
    </div>
  );
}
