"use client";

import { useRouter } from "next/navigation";
import {
  BookOpen,
  Command,
  FileQuestion,
  Keyboard,
  LifeBuoy,
  Search,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useMemo, useRef, useState } from "react";
import { DOC_PAGES, FAQ_ITEMS, SHORTCUT_GROUPS } from "@/data/site";

interface SearchResult {
  id: string;
  title: string;
  subtitle: string;
  href: string;
  group: "Documentation" | "FAQ" | "Shortcuts";
}

export function SearchCommand({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        onOpenChange(!open);
      } else if (e.key === "Escape" && open) {
        onOpenChange(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onOpenChange]);

  useEffect(() => {
    if (open) {
      const id = setTimeout(() => inputRef.current?.focus(), 30);
      return () => clearTimeout(id);
    }
  }, [open]);

  const allItems = useMemo<SearchResult[]>(() => {
    const docs: SearchResult[] = DOC_PAGES.map((doc) => ({
      id: `doc-${doc.slug}`,
      title: doc.title,
      subtitle: `${doc.description} ${doc.keywords.join(" ")}`,
      href: doc.slug,
      group: "Documentation",
    }));

    const faqs: SearchResult[] = FAQ_ITEMS.map((faq, idx) => ({
      id: `faq-${idx}`,
      title: faq.question,
      subtitle: faq.answer,
      href: `/faq?q=${encodeURIComponent(faq.question.slice(0, 32))}`,
      group: "FAQ",
    }));

    const shortcuts: SearchResult[] = SHORTCUT_GROUPS.flatMap((grp) =>
      grp.items.map((item) => ({
        id: `sc-${grp.category}-${item.action}`,
        title: `${item.keys.join(" + ")} — ${item.action}`,
        subtitle: `${grp.category}: ${item.note}`,
        href: "/documentation/keyboard-shortcuts",
        group: "Shortcuts",
      })),
    );

    return [...docs, ...faqs, ...shortcuts];
  }, []);

  const filtered = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) {
      return allItems.slice(0, 9);
    }
    return allItems
      .filter(
        (item) =>
          item.title.toLowerCase().includes(trimmed) ||
          item.subtitle.toLowerCase().includes(trimmed) ||
          item.group.toLowerCase().includes(trimmed),
      )
      .slice(0, 12);
  }, [allItems, query]);

  const handleSelect = (href: string) => {
    onOpenChange(false);
    setQuery("");
    router.push(href);
  };

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Search Arun documentation and FAQ"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/60 px-4 pt-20 backdrop-blur-sm"
          onClick={() => onOpenChange(false)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -8 }}
            transition={{ duration: 0.18 }}
            onClick={(e) => e.stopPropagation()}
            className="glass-panel w-full max-w-2xl overflow-hidden rounded-2xl"
          >
            <div className="flex items-center gap-3 border-b border-border px-4 py-3.5">
              <Search className="h-4 w-4 shrink-0 text-muted" aria-hidden="true" />
              <input
                ref={inputRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search docs, phonetic guide, voice typing, shortcuts, FAQ..."
                aria-label="Search documentation and FAQ"
                className="w-full rounded bg-transparent text-sm text-foreground placeholder:text-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/30"
              />
              <button
                type="button"
                onClick={() => onOpenChange(false)}
                aria-label="Close search"
                className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg border border-border text-muted hover:text-foreground"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>

            <div className="max-h-[62vh] overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <div className="py-12 text-center text-sm text-muted">
                  No results found for &ldquo;{query}&rdquo;. Try{" "}
                  <button
                    type="button"
                    onClick={() => handleSelect("/support")}
                    className="cursor-pointer font-medium text-accent underline underline-offset-4"
                  >
                    Support & Troubleshooting
                  </button>
                  .
                </div>
              ) : (
                <ul className="space-y-1">
                  {filtered.map((item) => {
                    const Icon =
                      item.group === "Documentation"
                        ? BookOpen
                        : item.group === "FAQ"
                          ? FileQuestion
                          : Keyboard;
                    return (
                      <li key={item.id}>
                        <button
                          type="button"
                          onClick={() => handleSelect(item.href)}
                          className="flex w-full cursor-pointer items-start gap-3 rounded-xl px-3 py-2.5 text-left transition-colors hover:bg-surface-muted focus-visible:bg-surface-muted focus-visible:outline-none"
                        >
                          <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-border bg-surface-elevated text-accent">
                            <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="flex items-center justify-between gap-2">
                              <span className="truncate text-sm font-medium text-foreground">
                                {item.title}
                              </span>
                              <span className="shrink-0 rounded-md border border-border px-1.5 py-0.5 text-[10px] font-medium uppercase tracking-wider text-muted">
                                {item.group}
                              </span>
                            </span>
                            <span className="mt-0.5 block line-clamp-1 text-xs text-secondary">
                              {item.subtitle}
                            </span>
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            <div className="flex items-center justify-between border-t border-border bg-surface-muted/60 px-4 py-2 text-xs text-muted">
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center gap-1">
                  <Command className="h-3 w-3" aria-hidden="true" />K to toggle
                </span>
                <span>ESC to close</span>
              </div>
              <button
                type="button"
                onClick={() => handleSelect("/support")}
                className="inline-flex cursor-pointer items-center gap-1 text-secondary hover:text-foreground"
              >
                <LifeBuoy className="h-3 w-3" aria-hidden="true" />
                Troubleshooting
              </button>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
