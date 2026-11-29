"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";

import { cn } from "@/lib/utils";

/** A shell command with an accessible copy button. */
export function CopyCommand({ command, className }: { command: string; className?: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(command);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className={cn("flex items-start rounded-[var(--radius-card)] border border-line bg-ground", className)}>
      {/* Focusable so long commands can be scrolled with the keyboard. */}
      <pre
        role="region"
        aria-label="Command"
        tabIndex={0}
        className="min-w-0 flex-1 overflow-x-auto rounded-[var(--radius-card)] p-4 pr-3 text-[0.8125rem] leading-relaxed text-ink"
      >
        <code>{command}</code>
      </pre>
      <button
        type="button"
        onClick={copy}
        className="m-2.5 ml-0 inline-flex size-9 shrink-0 items-center justify-center rounded-lg border border-line text-ink-2 hover:text-ink"
      >
        {copied ? <Check className="size-4 text-lav-bright" aria-hidden="true" /> : <Copy className="size-4" aria-hidden="true" />}
        <span className="sr-only">{copied ? "Copied" : "Copy command"}</span>
      </button>
      <span className="sr-only" aria-live="polite">
        {copied ? "Command copied to clipboard" : ""}
      </span>
    </div>
  );
}
