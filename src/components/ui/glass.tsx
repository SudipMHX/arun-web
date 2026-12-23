"use client";

import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { motion, useMotionValue, useReducedMotion } from "motion/react";
import { type MouseEvent, type ReactNode, useState } from "react";
import { cn } from "@/lib/utils";

export function BadgePill({
  children,
  tone = "neutral",
  className,
}: {
  children: ReactNode;
  tone?: "neutral" | "amber" | "sky" | "emerald" | "violet";
  className?: string;
}) {
  const tones = {
    neutral:
      "border-border bg-surface-elevated text-secondary",
    amber:
      "border-orange-500/25 bg-orange-500/10 text-orange-600 dark:text-orange-400",
    sky: "border-sky-500/25 bg-sky-500/10 text-sky-600 dark:text-sky-400",
    emerald:
      "border-emerald-500/25 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
    violet:
      "border-violet-500/25 bg-violet-500/10 text-violet-600 dark:text-violet-400",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium tracking-wide",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}

export function GlassCard({
  children,
  id,
  className,
  spotlightColor = "rgba(249, 115, 22, 0.24)",
  hoverEffect = true,
}: {
  children: ReactNode;
  id?: string;
  className?: string;
  spotlightColor?: string;
  hoverEffect?: boolean;
}) {
  const reduce = useReducedMotion();
  const [hovered, setHovered] = useState(false);
  const x = useMotionValue(-220);
  const y = useMotionValue(-220);
  const SPOT = 260;

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!hoverEffect || reduce) return;
    const rect = e.currentTarget.getBoundingClientRect();
    x.set(e.clientX - rect.left - SPOT / 2);
    y.set(e.clientY - rect.top - SPOT / 2);
  };

  return (
    <div
      id={id}
      onMouseMove={onMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={cn(
        "glass-panel relative isolate overflow-hidden rounded-2xl transition-colors duration-200 hover:border-border-strong",
        className,
      )}
    >
      {hoverEffect && !reduce ? (
        <motion.span
          aria-hidden
          style={{
            x,
            y,
            width: SPOT,
            height: SPOT,
            background: `radial-gradient(circle closest-side, ${spotlightColor}, transparent)`,
          }}
          className={cn(
            "pointer-events-none absolute top-0 left-0 -z-10 rounded-full transition-opacity duration-300",
            hovered ? "opacity-100" : "opacity-0",
          )}
        />
      ) : null}
      {children}
    </div>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  className,
}: {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "max-w-3xl",
        align === "center" ? "mx-auto text-center" : "text-left",
        className,
      )}
    >
      {eyebrow ? (
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-accent">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-base leading-relaxed text-secondary sm:text-lg">
          {description}
        </p>
      ) : null}
    </div>
  );
}

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <ol className="flex flex-wrap items-center gap-1.5 text-sm text-muted">
        <li>
          <Link
            href="/"
            className="transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded"
          >
            Home
          </Link>
        </li>
        {items.map((item) => (
          <li key={item.label} className="flex items-center gap-1.5">
            <ChevronRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
            {item.href ? (
              <Link
                href={item.href}
                className="transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded"
              >
                {item.label}
              </Link>
            ) : (
              <span className="font-medium text-foreground" aria-current="page">
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
