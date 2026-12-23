import type { Metadata } from "next";
import Link from "next/link";
import { FileText } from "lucide-react";
import { BadgePill, Breadcrumbs, GlassCard } from "@/components/ui/glass";
import { SITE } from "@/data/site";

export const metadata: Metadata = {
  title: "Terms of Use",
  description:
    "Terms of Use for the Arun (অরুণ) desktop application and website under the Mozilla Public License 2.0 (MPL-2.0).",
};

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: "Terms of Use" }]} />

      <BadgePill tone="neutral">
        <FileText className="h-3.5 w-3.5" aria-hidden="true" />
        Legal
      </BadgePill>
      <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-foreground">
        Terms of Use
      </h1>
      <p className="mt-2 text-sm text-muted">
        Effective Date: {SITE.releaseDate} &bull; {SITE.displayName}
      </p>

      <div className="mt-8 space-y-6">
        <GlassCard className="p-6 sm:p-8" hoverEffect={false}>
          <h2 className="font-display text-xl font-bold text-foreground">
            1. Open-Source Grant
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-secondary">
            Arun is free, open-source software distributed under the{" "}
            <Link href="/license" className="font-semibold text-accent underline">
              Mozilla Public License 2.0 (MPL-2.0)
            </Link>
            . Your rights to use, modify, and redistribute the software are
            governed by the MPL-2.0 license text included in the repository.
          </p>
        </GlassCard>

        <GlassCard className="p-6 sm:p-8" hoverEffect={false}>
          <h2 className="font-display text-xl font-bold text-foreground">
            2. Disclaimer of Warranty
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-secondary">
            As stated in Section 6 of the MPL-2.0, the software and website are
            provided on an &ldquo;as is&rdquo; basis, without warranties or
            conditions of any kind, either express or implied. You are
            responsible for verifying checksums and testing compatibility with
            your Windows environment.
          </p>
        </GlassCard>

        <GlassCard className="p-6 sm:p-8" hoverEffect={false}>
          <h2 className="font-display text-xl font-bold text-foreground">
            3. Third-Party Services, Models &amp; Fonts
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-secondary">
            Optional third-party components, such as user-provided{" "}
            <code className="font-mono text-xs">whisper.cpp</code> (MIT),{" "}
            <code className="font-mono text-xs">Sherpa-ONNX</code> (Apache-2.0),
            BYOK Cloud Whisper API endpoints, custom{" "}
            <code className="font-mono text-xs">.avrolayout</code> files, and
            installed Bengali fonts, remain subject to their own respective
            licenses and terms.
          </p>
        </GlassCard>

        <GlassCard className="p-6 sm:p-8" hoverEffect={false}>
          <h2 className="font-display text-xl font-bold text-foreground">
            4. Contact
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-secondary">
            Questions regarding these terms may be directed to{" "}
            <a
              href={`mailto:${SITE.email}`}
              className="font-semibold text-accent underline"
            >
              {SITE.email}
            </a>
            .
          </p>
        </GlassCard>
      </div>
    </div>
  );
}
