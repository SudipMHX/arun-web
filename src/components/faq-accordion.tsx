"use client";

import { ChevronDown, Search } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useMemo, useState } from "react";
import { FAQ_ITEMS } from "@/data/site";
import { cn } from "@/lib/utils";

const CATEGORIES = [
  "All",
  "General & Installation",
  "Typing & Layouts",
  "Voice Typing",
  "Privacy & Security",
  "Troubleshooting",
  "Licensing & Open Source",
] as const;

export function FaqAccordion({ initialQuery = "" }: { initialQuery?: string }) {
  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>("All");
  const [openQuestion, setOpenQuestion] = useState<string | null>(
    FAQ_ITEMS[0].question,
  );
  const reduce = useReducedMotion();

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return FAQ_ITEMS.filter((item) => {
      const matchCat = category === "All" || item.category === category;
      if (!matchCat) return false;
      if (!q) return true;
      return (
        item.question.toLowerCase().includes(q) ||
        item.answer.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
      );
    });
  }, [query, category]);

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
          placeholder="Search questions (e.g., SmartScreen, Bijoy, Whisper, UIPI, MPL-2.0)..."
          aria-label="Search frequently asked questions"
          className="glass-panel w-full rounded-2xl py-3.5 pr-4 pl-11 text-sm text-foreground placeholder:text-muted focus:border-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/30"
        />
      </div>

      <div className="flex flex-wrap gap-2">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategory(cat)}
            className={cn(
              "cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-medium transition",
              category === cat
                ? "border-orange-500/40 bg-orange-500/15 text-foreground"
                : "border-border bg-surface-elevated text-secondary hover:text-foreground",
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="space-y-3">
        {filtered.length === 0 ? (
          <div className="glass-panel rounded-2xl py-12 text-center text-sm text-secondary">
            No matching questions found. Try clearing filters or visit{" "}
            <a href="/support" className="font-semibold text-accent underline">
              Support Center
            </a>
            .
          </div>
        ) : (
          filtered.map((item) => {
            const isOpen = openQuestion === item.question;
            return (
              <div
                key={item.question}
                className="glass-panel overflow-hidden rounded-2xl transition-colors hover:border-border-strong"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() =>
                    setOpenQuestion(isOpen ? null : item.question)
                  }
                  className="flex w-full cursor-pointer items-center justify-between gap-4 p-5 text-left"
                >
                  <div>
                    <span className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-accent">
                      {item.category}
                    </span>
                    <h3 className="font-display text-base font-semibold text-foreground">
                      {item.question}
                    </h3>
                  </div>
                  <ChevronDown
                    className={cn(
                      "h-4 w-4 shrink-0 text-muted transition-transform duration-200",
                      isOpen && "rotate-180 text-foreground",
                    )}
                    aria-hidden="true"
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen ? (
                    <motion.div
                      initial={reduce ? { opacity: 1 } : { height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                      transition={{ duration: reduce ? 0 : 0.2 }}
                      className="overflow-hidden"
                    >
                      <div className="border-t border-border px-5 pt-4 pb-5 text-sm leading-relaxed text-secondary">
                        {item.answer}
                      </div>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
