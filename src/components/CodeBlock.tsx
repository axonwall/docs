'use client';

import React, { useState } from 'react';
import { Check, Copy } from 'lucide-react';

interface CodeBlockProps {
  title?: string;
  language?: string;
  code: string;
}

// Minimal placeholder for the shared component story. The site
// (axonwall.com) owns the full CodeBlock; this one keeps the same props
// (title, language, code) and copy button so MDX content is portable.
export function CodeBlock({ title, language = 'bash', code }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code.trim());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="my-5 overflow-hidden rounded-lg border border-zinc-800 bg-zinc-900 font-mono text-xs sm:text-sm">
      <div className="flex items-center justify-between border-b border-zinc-800 px-4 py-2 text-zinc-400">
        <span className="min-w-0 truncate font-medium text-zinc-200">
          {title || language}
        </span>
        <button
          onClick={handleCopy}
          className="flex shrink-0 cursor-pointer items-center gap-1.5 rounded px-2 py-1 text-xs text-zinc-400 hover:bg-zinc-800 hover:text-zinc-100"
          title="Copy code"
          type="button"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-emerald-400" />
              <span className="text-emerald-400">Copied</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>
      <div className="overflow-x-auto p-4 leading-relaxed text-zinc-100">
        <pre>{code.trim()}</pre>
      </div>
    </div>
  );
}
