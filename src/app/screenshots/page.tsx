import type { Metadata } from "next";
import Link from "next/link";
import { Download } from "lucide-react";
import { DesktopMockup } from "@/components/home/desktop-mockup";
import { ScreenshotsGallery } from "@/components/screenshots-gallery";
import { BadgePill, SectionHeading } from "@/components/ui/glass";

export const metadata: Metadata = {
  title: "Screenshots & Interface Gallery",
  description:
    "Explore interactive previews of Arun's Settings Studio, non-activating Candidate Popup, Floating Top Bar, Avro Mouse On-Screen Keyboard, Voice Pill, and 13-Theme Engine.",
};

export default function ScreenshotsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl text-center">
        <BadgePill tone="sky">5 Native GPUI Windows</BadgePill>
        <h1 className="mt-5 font-display text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl">
          Interface &amp; Surface Gallery
        </h1>
        <p className="mt-4 text-base leading-relaxed text-secondary sm:text-lg">
          Every Arun surface is rendered natively on Windows via Direct3D 11
          and DirectWrite, with non-activating{" "}
          <code className="font-mono text-sm">WS_EX_NOACTIVATE</code> floating
          overlays that never steal focus from your active editor.
        </p>
      </div>

      <div className="mt-12">
        <DesktopMockup />
      </div>

      <section className="mt-20">
        <SectionHeading
          eyebrow="Filter by Surface"
          title="Inspect every window & tool"
          description="Browse Settings Studio views, floating overlays, and the 13-theme Appearance Studio."
        />
        <div className="mt-10">
          <ScreenshotsGallery />
        </div>
      </section>

      <div className="mt-16 text-center">
        <Link
          href="/download"
          className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-orange-500 to-amber-500 px-6 py-3 text-sm font-semibold text-white shadow-md shadow-orange-500/20 hover:brightness-110"
        >
          <Download className="h-4 w-4" aria-hidden="true" />
          Download Arun v0.1.0 for Windows
        </Link>
      </div>
    </div>
  );
}
