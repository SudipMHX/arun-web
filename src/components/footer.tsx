import Image from "next/image";
import Link from "next/link";
import { Mail, ShieldCheck } from "lucide-react";
import { GitHubIcon } from "@/components/ui/icons";
import { SITE } from "@/data/site";

export function Footer() {
  const columns = [
    {
      title: "Product",
      links: [
        { label: "Features", href: "/features" },
        { label: "Screenshots", href: "/screenshots" },
        { label: "Download for Windows", href: "/download" },
        { label: "Changelog", href: "/changelog" },
        { label: "Roadmap", href: "/roadmap" },
      ],
    },
    {
      title: "Documentation",
      links: [
        { label: "Documentation Hub", href: "/documentation" },
        { label: "Installation Guide", href: "/documentation/installation" },
        { label: "Getting Started", href: "/documentation/getting-started" },
        { label: "Phonetic & Fixed Typing", href: "/documentation/typing" },
        { label: "Voice Typing Guide", href: "/documentation/voice-typing" },
        { label: "Keyboard Shortcuts", href: "/documentation/keyboard-shortcuts" },
      ],
    },
    {
      title: "Community & Support",
      links: [
        { label: "FAQ", href: "/faq" },
        { label: "Support Center", href: "/support" },
        { label: "Community Hub", href: "/community" },
        { label: "Contribute", href: "/contribute" },
        { label: "Contact", href: "/contact" },
        { label: "About Arun", href: "/about" },
      ],
    },
    {
      title: "Legal",
      links: [
        { label: "Privacy Policy", href: "/privacy" },
        { label: "Terms of Use", href: "/terms" },
        { label: "Open-Source License (MPL-2.0)", href: "/license" },
      ],
    },
  ] as const;

  return (
    <footer className="mt-24 border-t border-border bg-surface-muted/40">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-6">
          <div className="lg:col-span-2">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <Image
                src="/images/arun-logo.png"
                alt="Arun logo"
                width={34}
                height={34}
                className="h-8.5 w-8.5 rounded-lg object-contain"
              />
              <span className="font-display text-lg font-bold text-foreground">
                Arun{" "}
                <span className="font-bengali font-semibold text-accent">
                  অরুণ
                </span>
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-secondary">
              {SITE.tagline} Native Rust & GPUI Bengali typing suite for Windows
              10 and Windows 11. Zero telemetry, zero keystroke logging,
              open-source under {SITE.license}.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <a
                href={SITE.githubRepo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-surface-elevated px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-border-strong"
              >
                <GitHubIcon className="h-3.5 w-3.5" />
                GitHub
              </a>
              <a
                href={`mailto:${SITE.email}`}
                className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-surface-elevated px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-border-strong"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                {SITE.email}
              </a>
            </div>
            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-600 dark:text-emerald-400">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              <span>100% Local Privacy Architecture</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-4">
            {columns.map((col) => (
              <div key={col.title}>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-foreground">
                  {col.title}
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {col.links.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className="text-sm text-secondary transition-colors hover:text-foreground"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-border pt-8 text-xs text-muted sm:flex-row sm:items-center">
          <p>
            &copy; 2026 {SITE.developer}. Released under the{" "}
            <Link href="/license" className="underline underline-offset-4 hover:text-foreground">
              MPL-2.0 License
            </Link>
            .
          </p>
          <p>
            Engineered with{" "}
            <span className="font-medium text-secondary">{SITE.aiAgent}</span>{" "}
            &bull; Built for Windows 10 / 11 (x64)
          </p>
        </div>
      </div>
    </footer>
  );
}
