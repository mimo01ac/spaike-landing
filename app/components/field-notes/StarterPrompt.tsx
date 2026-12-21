"use client";

import { useRef, useState } from "react";
import { trackEvent } from "../track";

interface Props {
  summary: string;
  note?: React.ReactNode;
  prompt: string;
  name?: string;
}

export default function StarterPrompt({ summary, note, prompt, name }: Props) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const codeRef = useRef<HTMLElement>(null);

  async function copy() {
    try {
      await navigator.clipboard.writeText(prompt);
      setCopied(true);
      trackEvent("starter_prompt_copy", { name: name ?? summary });
      setTimeout(() => setCopied(false), 1600);
    } catch {
      if (codeRef.current) {
        const range = document.createRange();
        range.selectNode(codeRef.current);
        window.getSelection()?.removeAllRanges();
        window.getSelection()?.addRange(range);
        document.execCommand("copy");
        setCopied(true);
        trackEvent("starter_prompt_copy", { name: name ?? summary });
        setTimeout(() => setCopied(false), 1600);
      }
    }
  }

  return (
    <details
      open={open}
      onToggle={(e) => setOpen((e.currentTarget as HTMLDetailsElement).open)}
      className="my-8 bg-papir"
    >
      <summary className="flex items-baseline justify-between gap-4 px-5 py-4 cursor-pointer select-none list-none [&::-webkit-details-marker]:hidden font-sans text-[16px] font-semibold text-ink hover:bg-ink/[0.04]">
        <span className="underline decoration-ink/40 underline-offset-4">{summary}</span>
        <span aria-hidden="true" className="shrink-0 font-sans text-[20px] leading-none font-normal text-ink">
          {open ? "−" : "+"}
        </span>
      </summary>
      <div className="px-5 pb-5">
        {note && <p className="font-sans text-[15px] leading-[1.55] text-ink-soft mb-4 max-w-[36rem]">{note}</p>}
        <div className="bg-ink text-white">
          <div className="flex justify-end px-3 pt-3">
            <button
              type="button"
              onClick={copy}
              className="bg-amber text-ink hover:bg-white px-3 py-1.5 font-sans text-[14px] font-semibold cursor-pointer transition-colors"
            >
              {copied ? "Copied" : "Copy"}
            </button>
          </div>
          {/* Mono er bevidst her: det er tekst, der skal kopieres ordret. */}
          <code
            ref={codeRef}
            className="block px-5 pt-2 pb-5 font-mono text-[13px] leading-[1.6] text-white whitespace-pre-wrap break-words"
          >
            {prompt}
          </code>
        </div>
      </div>
    </details>
  );
}
