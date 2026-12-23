import type { Metadata } from "next";
import Link from "next/link";
import { FileQuestion } from "lucide-react";
import { FaqAccordion } from "@/components/faq-accordion";
import { BadgePill, Breadcrumbs } from "@/components/ui/glass";

export const metadata: Metadata = {
  title: "Frequently Asked Questions (FAQ)",
  description:
    "Searchable FAQ covering Arun installation, Avro phonetic typing, Bijoy 2000, offline Whisper voice typing, privacy, UIPI elevated apps, and MPL-2.0 licensing.",
};

export default function FaqPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: "FAQ" }]} />

      <div className="mb-10">
        <BadgePill tone="amber">
          <FileQuestion className="h-3.5 w-3.5" aria-hidden="true" />
          Knowledge Base
        </BadgePill>
        <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-foreground">
          Frequently Asked Questions
        </h1>
        <p className="mt-3 text-base text-secondary">
          Instant answers for installation, Bengali typing, voice recognition,
          security, and troubleshooting. Still stuck? Visit{" "}
          <Link href="/support" className="font-semibold text-accent underline">
            Support Center
          </Link>
          .
        </p>
      </div>

      <FaqAccordion />
    </div>
  );
}
