"use client";

import React, { useState } from "react";

interface EmbedCodeCopyBoxProps {
  snippet: string;
}

export function EmbedCodeCopyBox({ snippet }: EmbedCodeCopyBoxProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(snippet);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 space-y-3">
      <div className="flex items-center justify-between gap-2">
        <span className="text-sm font-semibold text-slate-900">
          HTML Embed Snippet
        </span>
        <button
          type="button"
          onClick={handleCopy}
          className="min-h-[32px] px-3 py-1 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold transition"
        >
          {copied ? "Copied" : "Copy Snippet"}
        </button>
      </div>
      <pre className="overflow-x-auto rounded-lg border border-slate-200 bg-white p-3 text-xs font-mono text-slate-800">
        <code>{snippet}</code>
      </pre>
    </div>
  );
}
