"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowLeft, ArrowRight, BookOpen, FileQuestion, LifeBuoy } from "lucide-react";
import type { ReactNode } from "react";
import { Breadcrumbs, type BreadcrumbItem } from "@/components/ui/glass";
import { DOC_PAGES } from "@/data/site";
import { cn } from "@/lib/utils";

export function DocsShell({
  breadcrumbs,
  children,
}: {
  breadcrumbs: BreadcrumbItem[];
  children: ReactNode;
}) {
  const pathname = usePathname();
  const currentIdx = DOC_PAGES.findIndex((p) => p.slug === pathname);
  const prevPage = currentIdx > 0 ? DOC_PAGES[currentIdx - 1] : null;
  const nextPage =
    currentIdx >= 0 && currentIdx < DOC_PAGES.length - 1
      ? DOC_PAGES[currentIdx + 1]
      : null;

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <Breadcrumbs items={breadcrumbs} />

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        {/* Sidebar */}
        <aside
          aria-label="Documentation navigation"
          className="lg:col-span-3"
        >
          <div className="glass-panel sticky top-24 rounded-2xl p-4">
            <div className="flex items-center gap-2 border-b border-border pb-3 text-xs font-semibold uppercase tracking-wider text-muted">
              <BookOpen className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
              Documentation
            </div>
            <nav className="mt-3 space-y-1">
              {DOC_PAGES.map((doc) => {
                const active = pathname === doc.slug;
                return (
                  <Link
                    key={doc.slug}
                    href={doc.slug}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "block rounded-xl px-3 py-2 text-sm transition-colors",
                      active
                        ? "bg-orange-500/15 font-semibold text-foreground ring-1 ring-orange-500/30"
                        : "text-secondary hover:bg-surface-muted hover:text-foreground",
                    )}
                  >
                    {doc.shortTitle}
                  </Link>
                );
              })}
            </nav>

            <div className="mt-5 border-t border-border pt-4 space-y-1">
              <Link
                href="/faq"
                className="flex items-center gap-2 rounded-xl px-3 py-1.5 text-xs font-medium text-secondary hover:bg-surface-muted hover:text-foreground"
              >
                <FileQuestion className="h-3.5 w-3.5" aria-hidden="true" />
                Frequently Asked Questions
              </Link>
              <Link
                href="/support"
                className="flex items-center gap-2 rounded-xl px-3 py-1.5 text-xs font-medium text-secondary hover:bg-surface-muted hover:text-foreground"
              >
                <LifeBuoy className="h-3.5 w-3.5" aria-hidden="true" />
                Support &amp; Troubleshooting
              </Link>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <article className="min-w-0 lg:col-span-9">
          {children}

          {/* Prev / Next Footer */}
          <div className="mt-12 grid grid-cols-1 gap-4 border-t border-border pt-8 sm:grid-cols-2">
            {prevPage ? (
              <Link
                href={prevPage.slug}
                className="glass-panel flex items-center gap-3 rounded-2xl p-4 transition hover:border-border-strong"
              >
                <ArrowLeft className="h-4 w-4 shrink-0 text-muted" aria-hidden="true" />
                <div>
                  <span className="block text-[11px] uppercase tracking-wider text-muted">
                    Previous
                  </span>
                  <span className="font-display text-sm font-semibold text-foreground">
                    {prevPage.title}
                  </span>
                </div>
              </Link>
            ) : (
              <div />
            )}
            {nextPage ? (
              <Link
                href={nextPage.slug}
                className="glass-panel flex items-center justify-between gap-3 rounded-2xl p-4 text-right transition hover:border-border-strong"
              >
                <div className="flex-1">
                  <span className="block text-[11px] uppercase tracking-wider text-muted">
                    Next
                  </span>
                  <span className="font-display text-sm font-semibold text-foreground">
                    {nextPage.title}
                  </span>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
              </Link>
            ) : null}
          </div>
        </article>
      </div>
    </div>
  );
}
