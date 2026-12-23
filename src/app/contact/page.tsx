import type { Metadata } from "next";
import Link from "next/link";
import { ExternalLink, LifeBuoy, Mail } from "lucide-react";
import { GitHubIcon } from "@/components/ui/icons";
import { ContactForm } from "@/components/contact-form";
import { BadgePill, Breadcrumbs, GlassCard } from "@/components/ui/glass";
import { SITE } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact & Feedback",
  description:
    "Contact Arun developer Mahatab Hossen Sudip, report bugs on GitHub Issues, or format a Windows diagnostic report.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: "Contact" }]} />

      <div className="max-w-3xl">
        <BadgePill tone="amber">Get in Touch</BadgePill>
        <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-foreground">
          Contact &amp; Feedback
        </h1>
        <p className="mt-3 text-base text-secondary">
          Reach out directly to the creator for bug reports, phonetic mapping
          suggestions, accessibility feedback, or partnership inquiries.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-5">
          <GlassCard className="p-6">
            <h2 className="font-display text-lg font-bold text-foreground">
              Developer Contact
            </h2>
            <p className="mt-1 text-sm text-secondary">{SITE.developer}</p>
            <div className="mt-4 space-y-3">
              <a
                href={`mailto:${SITE.email}`}
                className="flex items-center gap-2.5 rounded-xl border border-border bg-surface-muted/60 px-3.5 py-2.5 text-sm font-medium text-foreground hover:border-border-strong"
              >
                <Mail className="h-4 w-4 text-accent" aria-hidden="true" />
                {SITE.email}
              </a>
              <a
                href={SITE.githubProfile}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl border border-border bg-surface-muted/60 px-3.5 py-2.5 text-sm font-medium text-foreground hover:border-border-strong"
              >
                <span className="flex items-center gap-2.5">
                  <GitHubIcon className="h-4 w-4 text-accent" />
                  github.com/SudipMHX
                </span>
                <ExternalLink className="h-3.5 w-3.5 text-muted" aria-hidden="true" />
              </a>
            </div>
          </GlassCard>

          <GlassCard className="p-6">
            <h2 className="font-display text-lg font-bold text-foreground">
              Before Reporting a Bug
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-secondary">
              Check if your question is already answered in our{" "}
              <Link href="/support" className="font-semibold text-accent underline">
                Troubleshooting Guide
              </Link>{" "}
              (such as Windows UIPI elevation or Caret fallback) or search our{" "}
              <Link href="/faq" className="font-semibold text-accent underline">
                FAQ
              </Link>
              .
            </p>
            <Link
              href="/support"
              className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-accent hover:underline"
            >
              <LifeBuoy className="h-3.5 w-3.5" aria-hidden="true" />
              Open Support Center
            </Link>
          </GlassCard>
        </div>

        <div className="lg:col-span-7">
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
