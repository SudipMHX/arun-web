"use client";

import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";
import { useMemo, useState } from "react";
import { BadgePill, GlassCard } from "@/components/ui/glass";
import { DOC_PAGES } from "@/data/site";

export function DocsSearch() {
  const [query, setQuery] = useState("");

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return DOC_PAGES;
    return DOC_PAGES.filter(
      (doc) =>
        doc.title.toLowerCase().includes(q) ||
        doc.description.toLowerCase().includes(q) ||
        doc.keywords.some((k) => k.toLowerCase().includes(q)),
    );
  }, [query]);

  return (
    <div className="space-y-6">
      <div className="relative">
        <Search
          className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-muted"
          aria-hidden="true"
        />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search documentation topics (e.g., portable, phonetic, bijoy, whisper, f12)..."
          aria-label="Search documentation topics"
          className="glass-panel w-full rounded-2xl py-3.5 pr-4 pl-11 text-sm text-foreground placeholder:text-muted focus:border-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/30"
        />
      </div>

      {results.length === 0 ? (
        <GlassCard className="p-8 text-center text-sm text-secondary">
          No documentation pages matched &ldquo;{query}&rdquo;. Try checking the{" "}
          <Link href="/faq" className="font-semibold text-accent underline">
            FAQ
          </Link>{" "}
          or{" "}
          <Link href="/support" className="font-semibold text-accent underline">
            Support Center
          </Link>
          .
        </GlassCard>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {results.map((doc) => (
            <Link key={doc.slug} href={doc.slug} className="group block">
              <GlassCard className="flex h-full flex-col justify-between p-5">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <BadgePill tone="neutral">{doc.category}</BadgePill>
                    <ArrowRight
                      className="h-4 w-4 text-muted transition-transform group-hover:translate-x-0.5 group-hover:text-accent"
                      aria-hidden="true"
                    />
                  </div>
                  <h2 className="mt-3 font-display text-lg font-bold text-foreground">
                    {doc.title}
                  </h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-secondary">
                    {doc.description}
                  </p>
                </div>
              </GlassCard>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
