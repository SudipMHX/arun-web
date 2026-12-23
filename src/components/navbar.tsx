"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ChevronDown,
  Download,
  ExternalLink,
  Menu,
  Search,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { SearchCommand } from "@/components/search-command";
import { ThemeToggle } from "@/components/theme-toggle";
import { NAV_GROUPS, SITE } from "@/data/site";
import { cn } from "@/lib/utils";

type DropdownKey = "product" | "resources" | "community" | null;

export function Navbar() {
  const pathname = usePathname();
  const [openDropdown, setOpenDropdown] = useState<DropdownKey>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      setOpenDropdown(null);
      setMobileOpen(false);
    });
    return () => cancelAnimationFrame(id);
  }, [pathname]);

  const dropdownItems: Record<
    Exclude<DropdownKey, null>,
    readonly { label: string; href: string; description: string; external?: boolean }[]
  > = {
    product: NAV_GROUPS.product,
    resources: NAV_GROUPS.resources,
    community: [
      ...NAV_GROUPS.community,
      {
        label: "GitHub Repository",
        href: SITE.githubRepo,
        description: "Inspect Rust & GPUI source code on GitHub.",
        external: true,
      },
      {
        label: "GitHub Discussions",
        href: SITE.githubDiscussions,
        description: "Share typing feedback, layouts, and ideas.",
        external: true,
      },
    ],
  };

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-border bg-background/75 backdrop-blur-xl supports-[backdrop-filter]:bg-background/65">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="flex items-center gap-2.5 rounded-xl py-1 pr-2 transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <Image
              src="/images/arun-logo.png"
              alt="Arun logo"
              width={32}
              height={32}
              className="h-8 w-8 rounded-lg object-contain"
              priority
            />
            <div className="flex items-baseline gap-1.5">
              <span className="font-display text-base font-bold tracking-tight text-foreground">
                Arun
              </span>
              <span className="font-bengali text-sm font-semibold text-accent">
                অরুণ
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Main navigation" className="hidden items-center gap-1 lg:flex">
            <Link
              href="/"
              className={cn(
                "rounded-xl px-3 py-2 text-sm font-medium transition-colors hover:bg-surface-muted hover:text-foreground",
                pathname === "/" ? "text-foreground" : "text-secondary",
              )}
            >
              Home
            </Link>

            {(["product", "resources", "community"] as const).map((key) => {
              const label =
                key === "product"
                  ? "Product"
                  : key === "resources"
                    ? "Resources"
                    : "Community";
              const isOpen = openDropdown === key;
              return (
                <div
                  key={key}
                  className="relative"
                  onMouseEnter={() => setOpenDropdown(key)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenDropdown(isOpen ? null : key)}
                    className={cn(
                      "inline-flex cursor-pointer items-center gap-1 rounded-xl px-3 py-2 text-sm font-medium transition-colors hover:bg-surface-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
                      isOpen ? "bg-surface-muted text-foreground" : "text-secondary",
                    )}
                  >
                    {label}
                    <ChevronDown
                      className={cn(
                        "h-3.5 w-3.5 transition-transform duration-150",
                        isOpen && "rotate-180",
                      )}
                      aria-hidden="true"
                    />
                  </button>

                  <AnimatePresence>
                    {isOpen ? (
                      <motion.div
                        initial={{ opacity: 0, y: 6, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 6, scale: 0.98 }}
                        transition={{ duration: 0.15 }}
                        className="absolute top-full left-0 z-50 w-80 pt-2"
                      >
                        <div className="glass-panel rounded-2xl p-2">
                          <ul className="space-y-1">
                            {dropdownItems[key].map((item) =>
                              item.external ? (
                                <li key={item.href}>
                                  <a
                                    href={item.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-start justify-between gap-2 rounded-xl px-3 py-2.5 transition-colors hover:bg-surface-muted"
                                  >
                                    <div>
                                      <p className="text-sm font-medium text-foreground">
                                        {item.label}
                                      </p>
                                      <p className="mt-0.5 text-xs text-secondary">
                                        {item.description}
                                      </p>
                                    </div>
                                    <ExternalLink
                                      className="mt-1 h-3.5 w-3.5 shrink-0 text-muted"
                                      aria-hidden="true"
                                    />
                                  </a>
                                </li>
                              ) : (
                                <li key={item.href}>
                                  <Link
                                    href={item.href}
                                    className={cn(
                                      "block rounded-xl px-3 py-2.5 transition-colors hover:bg-surface-muted",
                                      pathname === item.href && "bg-surface-muted",
                                    )}
                                  >
                                    <p className="text-sm font-medium text-foreground">
                                      {item.label}
                                    </p>
                                    <p className="mt-0.5 text-xs text-secondary">
                                      {item.description}
                                    </p>
                                  </Link>
                                </li>
                              ),
                            )}
                          </ul>
                        </div>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </div>
              );
            })}

            <Link
              href="/about"
              className={cn(
                "rounded-xl px-3 py-2 text-sm font-medium transition-colors hover:bg-surface-muted hover:text-foreground",
                pathname === "/about" ? "text-foreground" : "text-secondary",
              )}
            >
              About
            </Link>
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search documentation and FAQ"
              className="hidden cursor-pointer items-center gap-2 rounded-xl border border-border bg-surface-elevated px-3 py-1.5 text-xs text-secondary transition-colors hover:border-border-strong hover:text-foreground sm:inline-flex"
            >
              <Search className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Search</span>
              <kbd className="rounded border border-border px-1.5 py-0.5 font-mono text-[10px] text-muted">
                Ctrl+K
              </kbd>
            </button>

            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Open search"
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-border bg-surface-elevated text-secondary sm:hidden"
            >
              <Search className="h-4 w-4" aria-hidden="true" />
            </button>

            <ThemeToggle />

            <Link
              href="/download"
              className="hidden items-center gap-1.5 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 px-3.5 py-2 text-xs font-semibold text-white shadow-sm shadow-orange-500/20 transition-all hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400 sm:inline-flex"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Download</span>
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-border bg-surface-elevated text-foreground lg:hidden"
            >
              {mobileOpen ? (
                <X className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Menu className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileOpen ? (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="overflow-hidden border-t border-border bg-background/95 backdrop-blur-xl lg:hidden"
            >
              <div className="mx-auto max-w-7xl space-y-5 px-4 py-5">
                <div className="flex flex-wrap gap-2">
                  <Link
                    href="/"
                    className="rounded-xl border border-border bg-surface-elevated px-3 py-1.5 text-sm font-medium text-foreground"
                  >
                    Home
                  </Link>
                  <Link
                    href="/about"
                    className="rounded-xl border border-border bg-surface-elevated px-3 py-1.5 text-sm font-medium text-foreground"
                  >
                    About
                  </Link>
                  <Link
                    href="/download"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 px-3.5 py-1.5 text-sm font-semibold text-white"
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    Download v{SITE.version}
                  </Link>
                </div>

                {(
                  [
                    { title: "Product", items: NAV_GROUPS.product },
                    { title: "Resources", items: NAV_GROUPS.resources },
                    { title: "Community", items: NAV_GROUPS.community },
                  ] as const
                ).map((group) => (
                  <div key={group.title}>
                    <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted">
                      {group.title}
                    </p>
                    <div className="grid grid-cols-2 gap-2">
                      {group.items.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          className="rounded-xl border border-border bg-surface px-3 py-2 text-sm font-medium text-foreground hover:bg-surface-muted"
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </header>

      <SearchCommand open={searchOpen} onOpenChange={setSearchOpen} />
    </>
  );
}
