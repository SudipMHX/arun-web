"use client";

import { ExternalLink, Mail } from "lucide-react";
import { useState } from "react";
import { CopyButton } from "@/components/copy-button";
import { GlassCard } from "@/components/ui/glass";
import { SITE } from "@/data/site";

export function ContactForm() {
  const [topic, setTopic] = useState("Bug Report");
  const [windowsVersion, setWindowsVersion] = useState("Windows 11 (x64)");
  const [targetApp, setTargetApp] = useState("");
  const [message, setMessage] = useState("");

  const formattedReport = [
    `Topic: ${topic}`,
    `Arun Version: v${SITE.version} (GPUI Native Edition)`,
    `OS: ${windowsVersion}`,
    `Target Application: ${targetApp || "N/A"}`,
    "",
    "Details:",
    message || "(Describe steps to reproduce or your feedback here)",
  ].join("\n");

  const mailtoHref = `mailto:${SITE.email}?subject=${encodeURIComponent(
    `[Arun v${SITE.version}] ${topic}`,
  )}&body=${encodeURIComponent(formattedReport)}`;

  return (
    <GlassCard className="p-6 sm:p-8" hoverEffect={false}>
      <h2 className="font-display text-xl font-bold text-foreground">
        Compose Feedback or Diagnostic Report
      </h2>
      <p className="mt-1.5 text-sm text-secondary">
        This static site never collects or transmits form data to third-party
        servers. Your report opens directly in your mail client or copies cleanly
        for GitHub Issues.
      </p>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-topic"
            className="block text-xs font-semibold uppercase tracking-wider text-muted"
          >
            Topic
          </label>
          <select
            id="contact-topic"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/30"
          >
            <option>Bug Report</option>
            <option>Feature Request</option>
            <option>Phonetic / Layout Feedback</option>
            <option>Voice Typing Setup Help</option>
            <option>Security / Privacy Inquiry</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="contact-os"
            className="block text-xs font-semibold uppercase tracking-wider text-muted"
          >
            Windows Edition
          </label>
          <select
            id="contact-os"
            value={windowsVersion}
            onChange={(e) => setWindowsVersion(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/30"
          >
            <option>Windows 11 (x64)</option>
            <option>Windows 10 (x64)</option>
            <option>Portable ZIP Mode</option>
          </select>
        </div>
      </div>

      <div className="mt-4">
        <label
          htmlFor="contact-app"
          className="block text-xs font-semibold uppercase tracking-wider text-muted"
        >
          Target App (Optional — e.g., Word, Chrome, VS Code, Notepad)
        </label>
        <input
          id="contact-app"
          type="text"
          value={targetApp}
          onChange={(e) => setTargetApp(e.target.value)}
          placeholder="e.g., Google Chrome, Microsoft Word, VS Code"
          className="mt-1.5 w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted focus:border-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/30"
        />
      </div>

      <div className="mt-4">
        <label
          htmlFor="contact-message"
          className="block text-xs font-semibold uppercase tracking-wider text-muted"
        >
          Message / Steps to Reproduce
        </label>
        <textarea
          id="contact-message"
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Share feedback, phonetic edge cases, or troubleshooting details..."
          className="mt-1.5 w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted focus:border-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/30"
        />
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <a
          href={mailtoHref}
          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:brightness-110"
        >
          <Mail className="h-4 w-4" aria-hidden="true" />
          Open in Email Client
        </a>
        <CopyButton value={formattedReport} label="Copy Formatted Report" />
        <a
          href={SITE.githubIssues}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-surface-elevated px-4 py-2 text-xs font-medium text-foreground hover:border-border-strong"
        >
          Open GitHub Issues
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </GlassCard>
  );
}
